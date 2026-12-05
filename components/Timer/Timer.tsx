import { useState } from 'react';
import PlayIcon from '@/assets/icons/colorless/Play icon.svg?react';
import PauseIcon from '@/assets/icons/colorless/Pause icon.svg?react';
import ExitIconStatic from '@/assets/icons/Exit icon.svg?react';
import { SquareButton } from '@/components/Button/Button';
import { Panel } from '@/components/Panel/Panel';
import { formatTime, useTimer } from '@/features/timer/useTimer';
import { pauseTimer, resumeTimer, resetTimer } from '@/features/timer/storage';
import { useConfirmClose } from '@/features/timer/useConfirmClose';
import { TimerState } from '@/features/timer/types';
import { openPage } from '@/lib/navigation';
import { buttonColors } from '../Button/ButtonColors';
import { cn } from '@/lib/cn';

async function handleResume(isPopup: boolean) {
  if (isPopup && (await openPage())) return;
  resumeTimer();
}

async function handleReset(isPopup: boolean) {
  if (isPopup && (await openPage())) return;
  resetTimer();
}

export function Timer() {
  const [isTab, setIsTab] = useState(false);
  const { state, timeLeft } = useTimer();

  useEffect(() => {
    browser.tabs.getCurrent().then((tab) => setIsTab(tab !== undefined));
  }, []);
  useConfirmClose(state, isTab === true); // If we are a webpage, prepare for tab closing

  const color = state.type === 'study' ? 'brown' : 'green';
  const colorTint = state.status === 'running' ? '2' : '1';
  return (
    <>
      <div>
        <p className="text-3xl text-center">
          {state.type === 'study' ? 'FOCUS' : 'BREAK'}
        </p>
        <Panel
          className={cn(
            'm-auto flex items-center justify-center',
            `bg-${color}${colorTint}`,
          )}
          width="400px"
        >
          <p className="font-bold text-6xl text-cream1 mr-4">
            {formatTime(timeLeft)}
          </p>
          {state.status === 'running' ? (
            <SquareButton className={buttonColors.orange} onClick={pauseTimer}>
              <PauseIcon />
            </SquareButton>
          ) : (
            <SquareButton
              className={buttonColors.orange}
              onClick={() => handleResume(isTab === false)}
            >
              <PlayIcon />
            </SquareButton>
          )}
          <SquareButton
            className={buttonColors.orange}
            onClick={() => handleReset(isTab === false)}
          >
            <ExitIconStatic />
          </SquareButton>
        </Panel>
      </div>
      <pre>{JSON.stringify({ state, timeLeft }, null, 2)}</pre>
      <p>{isTab === false ? 'POPUP' : 'WEBPAGE'}</p>
    </>
  );
}

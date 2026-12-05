import { formatTime2, useTimer } from '@/features/timer/useTimer';
import { RectangularButton, SquareButton } from '../Button/Button';
import { Timer } from './Timer';
import { openPage } from '@/lib/navigation';
import { TimerSession } from '@/features/timer/types';
import {
  DEFAULT_SESSION,
  removeSession,
  sessionPresets,
  startTimer,
} from '@/features/timer/storage';
import { Panel } from '../Panel/Panel';
import PlayIcon from '@/assets/icons/Play icon.svg?react';
import ExitIcon from '@/assets/icons/Exit icon.svg?react';
import { useTimerSession } from '@/features/timer/useTimerSession';
import { buttonColors } from '../Button/ButtonColors';

export function TimerSessionPage() {
  const { state } = useTimer();
  const sessions = useTimerSession();

  return (
    <>
      {state.status === 'idle' ? (
        <>
          <ul className="mb-4">
            {sessions.map((session, index) => (
              <Panel className="flex items-center justify-between mb-2 bg-cream2">
                <div className="flex gap-2 items-center">
                  <SquareButton
                    className={buttonColors.orange}
                    onClick={() => {
                      openPage();
                      startTimer(
                        session.studyTime,
                        session.breakTime,
                        session.numRepeats,
                      );
                    }}
                  >
                    <PlayIcon />
                  </SquareButton>
                  <div>
                    <p className="text-3xl font-bold">
                      {formatTime2(
                        (session.studyTime + session.breakTime) *
                          session.numRepeats,
                      )}
                    </p>
                    <p>
                      {formatTime2(session.studyTime)} study |{' '}
                      {formatTime2(session.breakTime)} break |{' '}
                      {session.numRepeats}x
                    </p>
                  </div>
                </div>
                <SquareButton
                  className={buttonColors.orange}
                  onClick={() => removeSession(index)}
                >
                  <ExitIcon />
                </SquareButton>
              </Panel>
            ))}
          </ul>
          <RectangularButton
            className={buttonColors.cream}
            width={300}
            onClick={() => openPage()}
          >
            <p>Create new session</p>
          </RectangularButton>
        </>
      ) : (
        <Timer />
      )}
    </>
  );
}

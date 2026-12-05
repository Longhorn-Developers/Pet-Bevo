import { useState } from 'react';
import reactLogo from '@/assets/react.svg';
import PlayIconStatic from '@/assets/icons/Play icon.svg?react';
import ExitIconStatic from '@/assets/icons/Exit icon.svg?react';
import PlayIcon from '@/assets/icons/colorless/Play icon.svg?react';
import RoomIcon from '@/assets/icons/colorless/Room icon.svg?react';
import { RectangularButton, SquareButton } from '@/components/Button/Button';
import { buttonColors } from '@/components/Button/ButtonColors';
import { TimerSessionPage } from '@/components/Timer/TimerSessionPage';

function App() {
  return (
    <>
      <div className="flex justify-around">
        <div className="flex">
          <img src={reactLogo} alt="logo" />
          <p className="text-3xl">Pet Bevo</p>
        </div>
        <div className="flex items-center gap-2">
          <SquareButton className={buttonColors.green}>
            <PlayIconStatic />
          </SquareButton>
          <SquareButton className={buttonColors.yellow}>
            <ExitIconStatic />
          </SquareButton>
          <SquareButton className={buttonColors.orange}>
            <RoomIcon />
          </SquareButton>
        </div>
      </div>
      <hr className="mt-4 mb-4" />
      <TimerSessionPage />
    </>
  );
}

export default App;

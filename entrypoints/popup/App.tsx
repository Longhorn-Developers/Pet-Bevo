import { useState } from 'react';
import reactLogo from '@/assets/react.svg';
import PlayIconStatic from '@/assets/icons/Play icon.svg?react';
import ExitIconStatic from '@/assets/icons/Exit icon.svg?react';
import PlayIcon from '@/assets/icons/colorless/Play icon.svg?react';
import RoomIcon from '@/assets/icons/colorless/Room icon.svg?react';
import { RectangularButton, SquareButton } from '@/components/Button/Button';

function App() {
  return (
    <>
      <div className="flex justify-around">
        <div className="flex">
          <img src={reactLogo} alt="logo" />
          <p className="text-3xl">Pet Bevo</p>
        </div>
        <div className="flex items-center gap-2">
          <SquareButton className="bg-green2 hover:not-active:bg-green1">
            <PlayIconStatic />
          </SquareButton>
          <RectangularButton className="bg-orange2 hover:not-active:bg-orange1">
            <p>Timer</p>
          </RectangularButton>
          <SquareButton className="bg-yellow2 hover:not-active:bg-yellow1">
            <ExitIconStatic />
          </SquareButton>
          <SquareButton
            className="bg-brown2 hover:not-active:bg-brown1"
            size={110}
          >
            <RoomIcon className="size-18" />
          </SquareButton>
        </div>
      </div>
      <hr className="mt-4 mb-4" />
      <TimerSessionPage />
    </>
  );
}

export default App;

import { formatTime } from '@/features/timer/useTimer';
import { Panel } from '../Panel/Panel';
import { RectangularButton } from '../Button/Button';
import PlayIcon from '@/assets/icons/Play icon.svg?react';
import {
  addSession,
  sessionExists,
  startTimer,
} from '@/features/timer/storage';
import { useTimerSession } from '@/features/timer/useTimerSession';

export function TimerCreation() {
  const [studyTime, setStudyTime] = useState(25);
  const [breakTime, setBreakTime] = useState(5);
  const [numRepeats, setNumRepeats] = useState(4);
  const sessions = useTimerSession();

  return (
    <>
      <div className="flex gap-4 justify-center">
        <div>
          <p className="text-2xl text-center">STUDY</p>
          <Panel className="border-3" color="brown1">
            <input
              type="number"
              className="w-30"
              value={studyTime}
              min={0}
              step={5}
              onChange={(e) => setStudyTime(e.target.valueAsNumber)}
            />
          </Panel>
        </div>
        <div>
          <p className="text-2xl text-center">BREAK</p>
          <Panel className="border-3" color="green1">
            <input
              type="number"
              className="w-30"
              value={breakTime}
              min={0}
              step={5}
              onChange={(e) => setBreakTime(e.target.valueAsNumber)}
            />
          </Panel>
        </div>
        <div>
          <p className="text-2xl text-center">REPEAT</p>
          <Panel className="border-3" color="yellow1">
            <input
              type="number"
              className="w-30"
              value={numRepeats}
              min={1}
              onChange={(e) => setNumRepeats(e.target.valueAsNumber)}
            />
          </Panel>
        </div>
      </div>
      <p className="text-2xl text-center mt-4">SESSION TIME</p>
      <Panel
        color="green2"
        className="w-100 m-auto mb-4 flex items-center justify-center"
      >
        <h1>{formatTime((studyTime + breakTime) * numRepeats)}</h1>
      </Panel>
      <div className="flex justify-around">
        <RectangularButton
          color="orange"
          onClick={() => addSession(studyTime, breakTime, numRepeats)}
        >
          <p>
            {sessionExists(studyTime, breakTime, numRepeats, sessions)
              ? 'Saved'
              : 'Save'}
          </p>
        </RectangularButton>
        <RectangularButton
          color="orange"
          onClick={() => startTimer(studyTime, breakTime, numRepeats)}
        >
          <PlayIcon />
        </RectangularButton>
      </div>
    </>
  );
}

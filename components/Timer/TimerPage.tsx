import { formatTime, useTimer } from '@/features/timer/useTimer';
import { TimerCreation } from './TimerCreation';
import { Timer } from './Timer';

export function TimerPage() {
  const { state, timeLeft } = useTimer(); // Reactively get the status

  // Change tab title to timer when the timer is on
  useEffect(() => {
    const waitingToStart =
      state.status === 'paused' &&
      (state.type === 'study'
        ? state.data === state.studyDuration
        : state.data === state.breakDuration);

    let title = '';

    if (state.status === 'running') {
      title = `${formatTime(timeLeft)} `;
    } else if (state.status === 'paused') {
      if (waitingToStart) {
        title = state.type === 'study' ? 'Start Study Session' : 'Start Break';
      } else {
        title = `PAUSED - ${formatTime(timeLeft)}${title}`;
      }
    }

    if (title === '') document.title = 'Pet Bevo';
    else document.title = title + ' - Pet Bevo';
  }, [state, timeLeft]);

  return <>{state.status === 'idle' ? <TimerCreation /> : <Timer />}</>;
}

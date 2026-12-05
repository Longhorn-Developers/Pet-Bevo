import { useState } from 'react';
import { DEFAULT_FALLBACK, resetTimer, timer } from './storage';
import { TimerState } from './types';

const TIMER_INTERVAL = 200; // How often to update the timer in ms

// t in mins
export function formatTime(t: number) {
  return `${Math.floor(t / 60)
    .toString()
    .padStart(2, '0')}:${Math.floor(t % 60)
    .toString()
    .padStart(2, '0')}`;
}

// t in mins
export function formatTime2(t: number) {
  const hours = Math.floor(t / 60);
  const minutes = Math.floor(t % 60);

  let out = '';

  if (hours > 0) {
    out = hours + 'h';
    if (minutes > 0) out += ` ${minutes}m`;
  } else out = minutes + 'm';

  return out;
}

export function useTimer() {
  const [state, setState] = useState<TimerState>(DEFAULT_FALLBACK);
  const [now, setNow] = useState(() => Date.now()); // Reactively update the timer

  // Get timer from storage to initialize state
  useEffect(() => {
    // Initial retrieval of the timer state
    timer.getValue().then((v) => setState(v));

    // Listen to storage changes of the timer state
    return timer.watch((v) => setState(v));
  }, []);

  // Update timer
  useEffect(() => {
    if (state.status !== 'running') return;
    setNow(Date.now());

    const id = setInterval(() => {
      const newNow = Date.now();

      if (state.status == 'running' && state.data <= newNow) {
        resetTimer();
      }

      setNow(newNow);
    }, TIMER_INTERVAL);
    return () => clearInterval(id);
  }, [state]);

  const timeLeft = (() => {
    switch (state.status) {
      case 'running':
        return Math.floor((state.data - now) / 1000);
      case 'paused':
        return Math.floor(state.data / 1000);
      default:
        return 0; // done
    }
  })();

  return { state, timeLeft };
}

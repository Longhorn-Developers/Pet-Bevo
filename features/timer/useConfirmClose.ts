import { pauseTimer } from './storage';
import { TimerState } from './types';

export function useConfirmClose(state: TimerState, enabled: boolean) {
  useEffect(() => {
    if (!enabled || state.status !== 'running') return; // Only prompt confirmation if running

    const listener = async (e: BeforeUnloadEvent) => {
      const t = Date.now();
      e.preventDefault();
      e.returnValue = true; // required by some browsers (Chrome historically)
      await pauseTimer();
    };

    window.addEventListener('beforeunload', listener);
    return () => window.removeEventListener('beforeunload', listener);
  }, [state.status, enabled]);
}

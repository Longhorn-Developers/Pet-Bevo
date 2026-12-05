import { DEFAULT_SESSION, sessionPresets } from './storage';
import { TimerSession } from './types';

export function useTimerSession() {
  const [sessions, setSessions] = useState<TimerSession[]>([DEFAULT_SESSION]);

  useEffect(() => {
    sessionPresets.getValue().then((v) => setSessions(v));
    return sessionPresets.watch((v) => setSessions(v));
  }, []);

  return sessions;
}

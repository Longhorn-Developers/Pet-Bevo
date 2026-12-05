import { blockedList, DEFAULT_BLOCKED } from './storage';

export function useBlocker() {
  const [blocked, setBlocked] = useState(DEFAULT_BLOCKED);

  useEffect(() => {
    blockedList.getValue().then((v) => setBlocked(v));
    return blockedList.watch((v) => setBlocked(v));
  }, []);

  return blocked;
}

export const DEFAULT_BLOCKED: String[] = ['youtube.com', 'instagram.com'];

export const blockedList = storage.defineItem<String[]>('local:blocked', {
  fallback: DEFAULT_BLOCKED,
});

export async function addBlocked(hostname: string) {
  const list = await blockedList.getValue();
  if (list.indexOf(hostname) != -1) return;
  list.push(hostname);
  blockedList.setValue(list);
}

export async function removeBlocked(index: number) {
  const list = await blockedList.getValue();
  list.splice(index, 1);
  blockedList.setValue(list);
}

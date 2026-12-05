import { blockedList } from '@/features/blocker/storage';
import { timer } from '@/features/timer/storage';
import { openPage } from '@/lib/navigation';

export default defineBackground(() => {
  const check = async (tabId: number, url?: string) => {
    if ((await timer.getValue()).status !== 'running') return;
    if (await isBlocked(url))
      browser.tabs.update(tabId, { url: '/blocked.html' });
  };

  // Changed site
  browser.tabs.onUpdated.addListener((tabId, changeInfo) => {
    if (changeInfo.url) check(tabId, changeInfo.url);
  });

  // Switched tab
  browser.tabs.onActivated.addListener(async ({ tabId }) => {
    const tab = await browser.tabs.get(tabId);
    check(tabId, tab.url);
  });
});

async function isBlocked(url?: string) {
  if (!url) return false;

  try {
    const { hostname, protocol } = new URL(url);
    if (protocol !== 'http:' && protocol !== 'https:') return false; // Not a website

    const blockedSites = await blockedList.getValue();
    console.log(blockedSites);
    return blockedSites.some(
      (h) => hostname === h || hostname.endsWith('.' + h),
    );
  } catch {
    return false;
  }
}

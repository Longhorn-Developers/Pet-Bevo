import { browser, PublicPath } from 'wxt/browser';

// Returns true if we created a new tab, false if we just activated the tab
export async function openPage(
  url: PublicPath = '/dashboard.html',
): Promise<boolean> {
  const [tab] = await browser.tabs.query({
    url: browser.runtime.getURL(url),
  });

  if (tab?.id !== undefined) {
    await browser.tabs.update(tab.id, { active: true });
    return false;
  }

  await browser.tabs.create({ url: browser.runtime.getURL(url) });
  return true;
}

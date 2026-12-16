// Chrome extension entry point: the new-tab page.
//
// Differences from the website:
// - The Latin/Cyrillic/Greek serif fonts are bundled, so a new tab looks right
//   offline. Fonts for other scripts still load on demand from Google Fonts.
// - The culture filter is kept in chrome.storage.sync, so it follows the user
//   to their other computers.
// - The address bar is left alone: rewriting it would show the extension's
//   internal URL instead of the new-tab page.
import '@fontsource-variable/source-serif-4/opsz.css';
import '@fontsource-variable/source-serif-4/opsz-italic.css';
import '@fontsource-variable/noto-serif/wght.css';
import '@fontsource-variable/noto-serif/wght-italic.css';
import { FILTER_KEY, localFilterStorage, startApp } from './app';

const sync = typeof chrome !== 'undefined' ? chrome.storage?.sync : undefined;

void startApp(
  sync
    ? {
        async loadFilter() {
          try {
            const value = (await sync.get(FILTER_KEY))[FILTER_KEY];
            return typeof value === 'string' ? value : null;
          } catch {
            return null;
          }
        },
        saveFilter(cultureId) {
          const write = cultureId ? sync.set({ [FILTER_KEY]: cultureId }) : sync.remove(FILTER_KEY);
          write.catch(() => {});
        },
      }
    : // Opened outside the extension (e.g. the Vite dev server).
      localFilterStorage,
);

// Website entry point.
import { localFilterStorage, startApp } from './app';

void startApp({
  ...localFilterStorage,
  initialWisdomId: () => new URLSearchParams(location.search).get('w'),
  onShow: (wisdom) => {
    // Keep the address bar pointing at the wisdom on screen, so it can be shared.
    const url = new URL(location.href);
    url.searchParams.set('w', wisdom.id);
    history.replaceState(null, '', url);
  },
});

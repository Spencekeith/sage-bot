import './styles.css';
import { cultures, getCulture, wisdoms } from './core/data';
import { Picker } from './core/picker';
import type { Wisdom } from './core/types';
import { initControls, setLearnOpen } from './ui/controls';
import { renderWisdom } from './ui/render';

export const FILTER_KEY = 'sage:culture';

/** What differs between the website and the browser extension. */
export interface Platform {
  /** The saved culture filter, or null for all cultures. */
  loadFilter(): Promise<string | null>;
  saveFilter(cultureId: string | null): void;
  /** Id of a wisdom to show first (e.g. from a shared link), if any. */
  initialWisdomId?(): string | null;
  /** Called each time a wisdom is shown. */
  onShow?(wisdom: Wisdom): void;
}

export async function startApp(platform: Platform): Promise<void> {
  const saved = await platform.loadFilter();
  const picker = new Picker(wisdoms);
  picker.setFilter(saved && cultures.some((c) => c.id === saved) ? saved : null);

  function display(wisdom: Wisdom): void {
    platform.onShow?.(wisdom);
    setLearnOpen(false);
    void renderWisdom(wisdom, getCulture(wisdom.culture));
  }

  initControls(cultures, picker.getFilter(), {
    onNext: () => display(picker.next()),
    onCultureChange: (cultureId) => {
      picker.setFilter(cultureId);
      platform.saveFilter(cultureId);
      display(picker.next());
    },
  });

  const linked = platform.initialWisdomId?.();
  const initial = linked ? picker.byId(linked) : undefined;
  display(initial ? picker.show(initial) : picker.next());
}

/** Filter storage backed by localStorage; failures just mean the filter won't persist. */
export const localFilterStorage: Pick<Platform, 'loadFilter' | 'saveFilter'> = {
  async loadFilter() {
    try {
      return localStorage.getItem(FILTER_KEY);
    } catch {
      return null;
    }
  },
  saveFilter(cultureId) {
    try {
      if (cultureId) localStorage.setItem(FILTER_KEY, cultureId);
      else localStorage.removeItem(FILTER_KEY);
    } catch {
      // Storage unavailable (private mode etc.).
    }
  },
};

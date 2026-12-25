const HOME_ENTRY_LOADER_SEEN_KEY = 'home-entry-loader-seen-v1';

/** Tells whether this is the browser's first visit, and records it. Without storage every visit is a first one. */
export function claimFirstVisit(): boolean {
  try {
    if (globalThis.localStorage.getItem(HOME_ENTRY_LOADER_SEEN_KEY) === '1') {
      return false;
    }

    globalThis.localStorage.setItem(HOME_ENTRY_LOADER_SEEN_KEY, '1');
  } catch {
    // Storage can be blocked or full; the welcome screen works without it.
  }

  return true;
}

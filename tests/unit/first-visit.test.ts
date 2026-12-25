import { afterEach, expect, test, vi } from 'vitest';
import { claimFirstVisit } from '../../app/home/first-visit';

afterEach(() => vi.unstubAllGlobals());

function stubStorage(overrides: Partial<Storage> = {}) {
  const values = new Map<string, string>();

  vi.stubGlobal('localStorage', {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
    ...overrides
  });
}

test('only the first call is a first visit', () => {
  stubStorage();

  expect(claimFirstVisit()).toBe(true);
  expect(claimFirstVisit()).toBe(false);
});

test('full storage counts as a first visit', () => {
  stubStorage({
    setItem: () => {
      throw new DOMException('full', 'QuotaExceededError');
    }
  });

  expect(claimFirstVisit()).toBe(true);
});

test('blocked storage counts as a first visit', () => {
  vi.stubGlobal('localStorage', {
    getItem: () => {
      throw new DOMException('blocked', 'SecurityError');
    }
  });

  expect(claimFirstVisit()).toBe(true);
});

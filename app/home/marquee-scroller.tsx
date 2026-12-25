'use client';

import type { ComponentPropsWithoutRef } from 'react';

/**
 * Stops the movement for good once the visitor scrolls the cards: both together would run past the
 * last card and leave an empty row. The distance moved so far becomes scroll distance, so nothing jumps.
 */
function takeOverMovement(scroller: HTMLDivElement) {
  const track = scroller.firstElementChild as HTMLElement;
  const [animation] = track.getAnimations();

  if (!animation) {
    return;
  }

  const moved = -new DOMMatrix(getComputedStyle(track).transform).m41;
  animation.cancel();
  // The second copy of the cards starts at half the width and looks the same as the first.
  scroller.scrollLeft = (scroller.scrollLeft + moved) % (track.offsetWidth / 2);
}

/** The cards may have been scrolled before this code was loaded. */
function checkEarlyScroll(scroller: HTMLDivElement | null) {
  if (scroller && scroller.scrollLeft > 0) {
    takeOverMovement(scroller);
  }
}

export default function MarqueeScroller(props: Readonly<ComponentPropsWithoutRef<'div'>>) {
  return <div ref={checkEarlyScroll} onScroll={(event) => takeOverMovement(event.currentTarget)} {...props} />;
}

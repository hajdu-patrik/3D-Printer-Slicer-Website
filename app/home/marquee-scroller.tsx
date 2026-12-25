'use client';

import type { ComponentPropsWithoutRef, UIEvent } from 'react';

/**
 * Stops the movement for good once the visitor scrolls the cards: both together would run past the
 * last card and leave an empty row. The distance moved so far becomes scroll distance, so nothing jumps.
 */
function takeOverMovement({ currentTarget: scroller }: UIEvent<HTMLDivElement>) {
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

export default function MarqueeScroller(props: Readonly<ComponentPropsWithoutRef<'div'>>) {
  return <div onScroll={takeOverMovement} {...props} />;
}

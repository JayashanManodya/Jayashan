import { RefObject, useCallback, useLayoutEffect, useRef } from 'react';

const NAV_SPACE = 92; // the menu and the space around it
const CARD_GAP = 28;
const MIN_NAME_SPACE = 20; // the least a covered card needs to show its name
const FULL_NAME_SPACE = 34; // below this, covered names get a little smaller
const MAX_NAME_SPACE = 64;

/**
 * Makes the children of `stackRef` stack while scrolling: every card sticks a little lower
 * than the one before, so all the earlier titles stay in view. Returns a function that scrolls to a card
 * when other cards cover it.
 */
export function useCardStack(stackRef: RefObject<HTMLElement>) {
  const tops = useRef<number[]>([]);

  useLayoutEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    const cards = Array.from(stack.children) as HTMLElement[];
    const last = cards.length - 1;
    const tallest = () => Math.max(...cards.map((card) => card.offsetHeight));
    let active = true;
    let frame = 0;
    let nameCentre = 0; // from the top of a card to the middle of its name

    // Keeps the name of a covered card in the middle of the part that still shows
    const placeNames = () => {
      frame = 0;
      const cardTops = cards.map((card) => card.getBoundingClientRect().top);
      cards.forEach((card, i) => {
        const visible = i < last ? cardTops[i + 1] - cardTops[i] : Infinity;
        const shift = Math.max(0, Math.min(nameCentre - MIN_NAME_SPACE / 2, nameCentre - visible / 2));
        const scale = Math.max(0.75, Math.min(1, visible / FULL_NAME_SPACE));
        card.style.setProperty('--name-shift', `${-shift}px`);
        card.style.setProperty('--name-scale', `${scale}`);
      });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(placeNames);
    };

    const lay = () => {
      if (!active) return;
      const viewport = window.innerHeight;
      cards.forEach((card) => {
        card.style.minHeight = '';
        card.style.margin = '0';
      });
      const height = tallest();

      // The last card may end below the window: scrolling on brings it up, with all the names above it.
      // Every other card must fit, except for the empty space at its bottom.
      const room = viewport - NAV_SPACE - height + parseFloat(getComputedStyle(cards[0]).paddingBottom);
      // If the window is too low for all the names, the oldest cards share one position.
      const visible = Math.max(1, Math.min(last, Math.floor(room / MIN_NAME_SPACE) + 1));
      const step = Math.max(0, Math.min(MAX_NAME_SPACE, room / Math.max(1, visible - 1)));
      // A softer glow when the names are close together, so it does not cover them
      stack.style.setProperty('--edge-glow', `${Math.min(24, step * 0.25)}px`);
      const offset = (i: number) => Math.max(0, i - (last - visible)) * step;

      // A card taller than the window scrolls to its end before the next one covers it.
      const base = Math.min(NAV_SPACE, viewport - height - 18);
      tops.current = cards.map((card, i) => {
        const top = base + offset(i);
        const previousMargin = i ? offset(last) - offset(i - 1) : 0;
        card.style.minHeight = `${height}px`;
        card.style.top = `${top}px`;
        card.style.marginBottom = `${offset(last) - offset(i)}px`;
        card.style.marginTop = `${i ? CARD_GAP - previousMargin : 0}px`;
        return top;
      });

      const title = cards[0].firstElementChild as HTMLElement;
      const style = getComputedStyle(title);
      nameCentre = parseFloat(style.paddingTop) + (title.offsetHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) - 2) / 2;
      placeNames();
    };

    lay();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', lay);
    window.addEventListener('load', lay);
    document.fonts?.ready.then(lay);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', lay);
      window.removeEventListener('load', lay);
    };
  }, [stackRef]);

  return useCallback(
    (index: number) => {
      const stack = stackRef.current;
      if (!stack) return;
      const card = stack.children[index] as HTMLElement;
      const next = stack.children[index + 1];
      const uncovered = next ? next.getBoundingClientRect().top - card.getBoundingClientRect().top : Infinity;
      if (uncovered > card.offsetHeight * 0.6) return;
      const stackTop = stack.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: stackTop + index * (card.offsetHeight + CARD_GAP) - tops.current[index] });
    },
    [stackRef],
  );
}

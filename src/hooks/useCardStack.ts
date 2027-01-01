import { RefObject, useCallback, useLayoutEffect, useRef } from 'react';

const NAV_SPACE = 92; // the menu and the space around it
const CARD_GAP = 28;
const MIN_NAME_SPACE = 50; // keeps a name and the space above it in view
const MAX_NAME_SPACE = 64;

/**
 * Makes the children of `stackRef` stack while scrolling: every card sticks a little lower
 * than the one before, so the earlier titles stay in view. Returns a function that scrolls to a card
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

    const lay = () => {
      if (!active) return;
      const viewport = window.innerHeight;
      cards.forEach((card) => {
        card.style.minHeight = '';
        card.style.margin = '0';
      });
      const height = tallest();

      // Names need at least MIN_NAME_SPACE each. If the window is too short for all of them, the oldest cards share one position.
      const room = viewport - NAV_SPACE - height - 14;
      const visible = Math.max(1, Math.min(last, Math.floor(room / MIN_NAME_SPACE)));
      const step = Math.max(0, Math.min(MAX_NAME_SPACE, room / visible));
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
    };

    lay();
    window.addEventListener('resize', lay);
    window.addEventListener('load', lay);
    document.fonts?.ready.then(lay);
    return () => {
      active = false;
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

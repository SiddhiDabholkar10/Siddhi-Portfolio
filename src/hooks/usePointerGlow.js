import { useEffect } from 'react';

/**
 * Tells the card under the mouse where the pointer is, so the `.glow` style can
 * light that spot. One listener covers every card on the page.
 */
const usePointerGlow = () => {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) {
      return;
    }

    let frame = null;

    const onPointerMove = e => {
      const card = e.target.closest && e.target.closest('.glow');
      if (!card) {
        return;
      }

      const { clientX, clientY } = e;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { left, top } = card.getBoundingClientRect();
        card.style.setProperty('--glow-x', `${clientX - left}px`);
        card.style.setProperty('--glow-y', `${clientY - top}px`);
      });
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', onPointerMove);
    };
  }, []);
};

export default usePointerGlow;

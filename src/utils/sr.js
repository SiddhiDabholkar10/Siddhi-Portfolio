import ScrollReveal from 'scrollreveal';

const isSSR = typeof window === 'undefined';
const sr = isSSR ? null : ScrollReveal();

// ScrollReveal only measures the page on load and on resize. Images loading or a
// job tab opening also move the sections, and then some would never appear.
// Tell it to measure again whenever the page height changes.
if (!isSSR && 'ResizeObserver' in window) {
  let height = 0;
  let frame = null;

  new ResizeObserver(() => {
    const newHeight = document.documentElement.scrollHeight;
    if (newHeight === height) {
      return;
    }
    height = newHeight;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
  }).observe(document.documentElement);
}

export default sr;

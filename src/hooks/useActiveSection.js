import { useState, useEffect } from 'react';

// A section without an id (More Projects) belongs to the named one before it
const getSectionId = section => {
  let el = section;
  while (el && !el.id) {
    el = el.previousElementSibling;
  }
  return el ? el.id : null;
};

/**
 * Returns the id of the section in the middle of the screen, or null in the hero.
 */
const useActiveSection = isHome => {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    if (!isHome || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        const current = entries.find(entry => entry.isIntersecting);
        if (current) {
          setActiveId(getSectionId(current.target));
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );

    document.querySelectorAll('main > section').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [isHome]);

  return activeId;
};

export default useActiveSection;

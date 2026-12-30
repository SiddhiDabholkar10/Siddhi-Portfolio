import { useState, useEffect } from 'react';

// A section without an id (More Projects) belongs to the named one before it
const getSectionId = (sections, section) => {
  const named = sections.slice(0, sections.indexOf(section) + 1).filter(({ id }) => id);
  return named.length ? named[named.length - 1].id : null;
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

    const sections = Array.from(document.querySelectorAll('main section'));

    const observer = new IntersectionObserver(
      entries => {
        const current = entries.find(entry => entry.isIntersecting);
        if (current) {
          setActiveId(getSectionId(sections, current.target));
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );

    sections.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [isHome]);

  return activeId;
};

export default useActiveSection;

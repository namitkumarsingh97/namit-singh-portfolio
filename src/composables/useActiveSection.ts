import { useEffect, useMemo, useState } from "react";

export const useActiveSection = (selectors: string[]) => {
  const [activeSection, setActiveSection] = useState("#hero");

  const normalizedSelectors = useMemo(() => Array.from(new Set(selectors)), [selectors]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.4 },
    );

    normalizedSelectors.forEach((selector) => {
      const node = document.querySelector(selector);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [normalizedSelectors]);

  return { activeSection };
};

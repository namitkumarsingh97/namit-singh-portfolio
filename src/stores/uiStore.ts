import { useEffect, useState } from "react";

export const useUiStore = () => {
  const [navElevated, setNavElevated] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavElevated(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { navElevated };
};

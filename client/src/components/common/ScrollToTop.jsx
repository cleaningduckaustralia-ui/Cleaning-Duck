import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// New pages open at the top. Links such as /bond-cleaning-prices#estimate open at that section,
// which may take a moment to appear while the page loads.
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    let tries = 0;
    const timer = setInterval(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      target?.scrollIntoView();
      tries += 1;
      if (target || tries > 60) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, [pathname, hash, key]);

  return null;
};

export default ScrollToTop;

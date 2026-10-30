import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop Component
 * 
 * Automatically resets the scroll position to the top of the viewport
 * whenever route navigation occurs (pathname or search parameters change).
 * Disables smooth scrolling animations so the new page renders instantly at the top.
 */
export default function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    // Prevent the browser from automatically trying to restore old scroll positions
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useLayoutEffect(() => {
    // If returning from profile or case study with saved scroll position, restore it
    const restoreAboutY = sessionStorage.getItem('about_scroll_pos');
    if (pathname === '/about' && restoreAboutY !== null) {
      sessionStorage.removeItem('about_scroll_pos');
      const targetY = parseInt(restoreAboutY, 10);
      if (!isNaN(targetY)) {
        window.scrollTo({
          top: targetY,
          left: 0,
          behavior: 'instant',
        });
        document.documentElement.scrollTop = targetY;
        document.body.scrollTop = targetY;
        return;
      }
    }

    const restorePortfolioY = sessionStorage.getItem('portfolio_scroll_pos');
    if (pathname === '/portfolio' && restorePortfolioY !== null) {
      sessionStorage.removeItem('portfolio_scroll_pos');
      const targetY = parseInt(restorePortfolioY, 10);
      if (!isNaN(targetY)) {
        window.scrollTo({
          top: targetY,
          left: 0,
          behavior: 'instant',
        });
        document.documentElement.scrollTop = targetY;
        document.body.scrollTop = targetY;
        return;
      }
    }

    const restoreBlogY = sessionStorage.getItem('blog_scroll_pos');
    if (pathname === '/blog' && restoreBlogY !== null) {
      sessionStorage.removeItem('blog_scroll_pos');
      const targetY = parseInt(restoreBlogY, 10);
      if (!isNaN(targetY)) {
        window.scrollTo({
          top: targetY,
          left: 0,
          behavior: 'instant',
        });
        document.documentElement.scrollTop = targetY;
        document.body.scrollTop = targetY;
        return;
      }
    }

    // If a hash anchor is present (e.g. #section-id), scroll to that element
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView();
        return;
      }
    }

    // Temporarily disable global smooth scrolling to ensure an immediate instant jump
    const originalScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    const rafId = requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = originalScrollBehavior;
    });

    return () => cancelAnimationFrame(rafId);
  }, [pathname, search, hash]);

  return null;
}

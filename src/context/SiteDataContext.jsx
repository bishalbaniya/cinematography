import { useState, useEffect, useCallback } from 'react';
import { siteData as fallbackSiteData } from '../data/siteData';
import { fetchAllSiteData } from '../services/wpApi';
import { SiteDataContext } from './SiteContextInstance';

const CACHE_KEY = 'gyan-cineart-site-data-v1';

// Remember the last successful CMS response so a refresh paints real image URLs
// immediately instead of flashing the bundled fallbacks.
function readCachedSiteData() {
  if (typeof window === 'undefined') return null;
  try {
    const cached = JSON.parse(window.localStorage.getItem(CACHE_KEY) || 'null');
    return cached?.hero?.image && cached?.brand?.name ? cached : null;
  } catch {
    return null;
  }
}

function cacheSiteData(data) {
  if (!data?.hero?.image) return;
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // Cache is an optimization only; ignore quota or private-mode failures.
  }
}

export function SiteDataProvider({ children }) {
  const [siteData, setSiteData] = useState(() => readCachedSiteData() || fallbackSiteData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLive, setIsLive] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const { data, isLive: liveStatus } = await fetchAllSiteData(fallbackSiteData);
      setSiteData(data);
      cacheSiteData(data);
      setIsLive(liveStatus);
      setError(null);
    } catch (err) {
      console.warn('[SiteDataProvider] Refresh error:', err);
    }
  }, []);

  useEffect(() => {
    let ignore = false;

    async function init() {
      try {
        const { data, isLive: liveStatus } = await fetchAllSiteData(fallbackSiteData);
        if (!ignore) {
          setSiteData(data);
          cacheSiteData(data);
          setIsLive(liveStatus);
          setError(null);
          setLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          console.warn('[SiteDataProvider] Using fallback data:', err);
          setError(err);
          setIsLive(false);
          setLoading(false);
        }
      }
    }

    init();

    const handleFocus = () => {
      refresh();
    };

    window.addEventListener('focus', handleFocus);
    return () => {
      ignore = true;
      window.removeEventListener('focus', handleFocus);
    };
  }, [refresh]);

  return (
    <SiteDataContext.Provider value={{ siteData, loading, error, isLive, refresh }}>
      {children}
    </SiteDataContext.Provider>
  );
}


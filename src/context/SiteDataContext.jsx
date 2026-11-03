import { useState, useEffect, useCallback } from 'react';
import { siteData as fallbackSiteData } from '../data/siteData';
import { fetchAllSiteData } from '../services/wpApi';
import { SiteDataContext } from './SiteContextInstance';

export function SiteDataProvider({ children }) {
  const [siteData, setSiteData] = useState(fallbackSiteData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLive, setIsLive] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const { data, isLive: liveStatus } = await fetchAllSiteData(fallbackSiteData);
      setSiteData(data);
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


import { createContext } from 'react';
import { siteData as fallbackSiteData } from '../data/siteData';

export const SiteDataContext = createContext({
  siteData: fallbackSiteData,
  loading: false,
  error: null,
  isLive: false,
  refresh: () => Promise.resolve(),
});

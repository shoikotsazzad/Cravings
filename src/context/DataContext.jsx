import { createContext, useContext, useState, useEffect } from 'react';
import { client } from '../sanity/lib/client';
import {
  SITE_SETTINGS_QUERY,
  MENU_CATEGORIES_QUERY,
  MENU_ITEMS_QUERY,
  HAPPENINGS_QUERY,
} from '../sanity/lib/queries';
import {
  SITE,
  MENU_CATEGORIES,
  MENU_ITEMS,
  HAPPENINGS,
} from '../constants/data';

const DataContext = createContext(null);

// Map Sanity siteSettings shape → our SITE shape
function mapSite(s) {
  return {
    name:         s.restaurantName ?? SITE.name,
    tagline:      s.tagline        ?? SITE.tagline,
    est:          s.est            ?? SITE.est,
    address:      s.address        ?? SITE.address,
    country:      s.country        ?? SITE.country,
    phone:        s.phone          ?? SITE.phone,
    email:        s.email          ?? SITE.email,
    hours:        s.hoursShort     ?? SITE.hours,
    hoursDetail:  s.hoursDetail    ?? SITE.hoursDetail,
    rating:       s.rating         ?? SITE.rating,
    reviewCount:  s.reviewCount    ?? SITE.reviewCount,
    facebook:     s.facebook       ?? SITE.facebook,
    instagram:    s.instagram      ?? SITE.instagram,
  };
}

export function DataProvider({ children }) {
  const [site,            setSite]            = useState(SITE);
  const [menuCategories,  setMenuCategories]  = useState(MENU_CATEGORIES);
  const [menuItems,       setMenuItems]       = useState(MENU_ITEMS);
  const [happenings,      setHappenings]      = useState(HAPPENINGS);
  const [loading,         setLoading]         = useState(false);
  const [isLive,          setIsLive]          = useState(false);

  useEffect(() => {
    // Skip fetch if no project ID set (dev without Sanity)
    if (!import.meta.env.VITE_SANITY_PROJECT_ID) return;

    setLoading(true);

    Promise.all([
      client.fetch(SITE_SETTINGS_QUERY),
      client.fetch(MENU_CATEGORIES_QUERY),
      client.fetch(MENU_ITEMS_QUERY),
      client.fetch(HAPPENINGS_QUERY),
    ])
      .then(([siteData, cats, items, events]) => {
        if (siteData) setSite(mapSite(siteData));

        if (cats?.length) {
          setMenuCategories([{ id: 'all', label: 'All' }, ...cats]);
        }

        if (items?.length)  setMenuItems(items);
        if (events?.length) setHappenings(events);

        setIsLive(true);
      })
      .catch((err) => {
        console.warn('[Sanity] Failed to fetch live data, using static fallback.', err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <DataContext.Provider value={{
      site, menuCategories, menuItems, happenings, loading, isLive,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside <DataProvider>');
  return ctx;
}

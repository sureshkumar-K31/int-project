import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'lpu-nav-favourites';

export function useFavourites() {
  const [favourites, setFavourites] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
  }, [favourites]);

  const toggleFavourite = useCallback((serviceId: string) => {
    setFavourites(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  }, []);

  const isFavourite = useCallback(
    (serviceId: string) => favourites.includes(serviceId),
    [favourites]
  );

  return { favourites, toggleFavourite, isFavourite };
}

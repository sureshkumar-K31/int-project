import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'lpu-nav-recent';
const MAX_RECENT = 8;

export function useRecentlyViewed() {
  const [recentIds, setRecentIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recentIds));
  }, [recentIds]);

  const addRecent = useCallback((serviceId: string) => {
    setRecentIds(prev => {
      const filtered = prev.filter(id => id !== serviceId);
      return [serviceId, ...filtered].slice(0, MAX_RECENT);
    });
  }, []);

  const clearRecent = useCallback(() => {
    setRecentIds([]);
  }, []);

  return { recentIds, addRecent, clearRecent };
}

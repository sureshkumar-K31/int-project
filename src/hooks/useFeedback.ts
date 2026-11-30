import { useState, useCallback } from 'react';
import type { FeedbackEntry } from '../types';

const STORAGE_KEY = 'lpu-nav-feedback';

export function useFeedback() {
  const [feedbackMap, setFeedbackMap] = useState<Record<string, FeedbackEntry>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  const submitFeedback = useCallback((entry: FeedbackEntry) => {
    setFeedbackMap(prev => {
      const updated = { ...prev, [entry.serviceId]: entry };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const getFeedback = useCallback(
    (serviceId: string) => feedbackMap[serviceId] || null,
    [feedbackMap]
  );

  return { submitFeedback, getFeedback };
}

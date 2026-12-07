import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { resumeData as fallbackData } from '../data/resumeData';

const DRAFT_STORAGE_KEY = 'ks_portfolio_admin_draft_v1';

const PortfolioDataContext = createContext(null);

function mergePortfolioData(base, incoming) {
  if (!incoming || typeof incoming !== 'object') return base;
  return {
    ...base,
    ...incoming,
    profile: {
      ...base.profile,
      ...(incoming.profile || {}),
    },
  };
}

export function PortfolioDataProvider({ children }) {
  const [data, setData] = useState(fallbackData);
  const [publishedData, setPublishedData] = useState(fallbackData);
  const [hasLocalDraft, setHasLocalDraft] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState(null);

  const loadLiveData = useCallback(async () => {
    let latestPublished = fallbackData;
    try {
      const response = await fetch(`./portfolio-data.json?t=${Date.now()}`, {
        cache: 'no-store',
      });
      if (response.ok) {
        const json = await response.json();
        latestPublished = mergePortfolioData(fallbackData, json);
        setLastSyncedAt(new Date().toISOString());
      }
    } catch {
      // Fallback to bundled resumeData when offline or file unavailable
    }

    setPublishedData(latestPublished);

    try {
      const rawDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (rawDraft) {
        const parsedDraft = JSON.parse(rawDraft);
        setData(mergePortfolioData(latestPublished, parsedDraft));
        setHasLocalDraft(true);
        return;
      }
    } catch {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    }

    setData(latestPublished);
    setHasLocalDraft(false);
  }, []);

  useEffect(() => {
    loadLiveData();
  }, [loadLiveData]);

  const saveLocalDraft = useCallback((nextData) => {
    setData(nextData);
    setHasLocalDraft(true);
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(nextData));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const clearLocalDraft = useCallback(() => {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
    setHasLocalDraft(false);
    setData(publishedData);
  }, [publishedData]);

  const markPublished = useCallback((nextData) => {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
    setPublishedData(nextData);
    setData(nextData);
    setHasLocalDraft(false);
    setLastSyncedAt(new Date().toISOString());
  }, []);

  return (
    <PortfolioDataContext.Provider
      value={{
        data,
        publishedData,
        hasLocalDraft,
        lastSyncedAt,
        saveLocalDraft,
        clearLocalDraft,
        markPublished,
        reloadLiveData: loadLiveData,
      }}
    >
      {children}
    </PortfolioDataContext.Provider>
  );
}

export function usePortfolioData() {
  const ctx = useContext(PortfolioDataContext);
  if (!ctx) {
    return {
      data: fallbackData,
      publishedData: fallbackData,
      hasLocalDraft: false,
      lastSyncedAt: null,
      saveLocalDraft: () => {},
      clearLocalDraft: () => {},
      markPublished: () => {},
      reloadLiveData: async () => {},
    };
  }
  return ctx;
}

import { useState, useCallback, useEffect } from 'react';
import type { AppData, TradingSession, Insight, MacroInsight } from '../types';
import { SEED_DATA } from '../data/seedData';

const STORAGE_KEY = 'trading_journal_data';

function loadFromStorage(): AppData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load from localStorage:', e);
  }
  // First time: use seed data
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
  return SEED_DATA;
}

function saveToStorage(data: AppData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

export function useDataStore() {
  const [data, setData] = useState<AppData>(loadFromStorage);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Always configured since we use localStorage
  const isConfigured = true;

  // Save to localStorage whenever data changes
  useEffect(() => {
    saveToStorage(data);
  }, [data]);

  // Load data (reload from storage)
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const loaded = loadFromStorage();
      setData(loaded);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, []);

  // Save a session
  const saveSession = useCallback(async (session: TradingSession) => {
    try {
      setLoading(true);
      setError(null);
      setData(prev => {
        const sessions = prev.sessions.filter(s => s.id !== session.id);
        sessions.push(session);
        sessions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        return { ...prev, sessions };
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save session');
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete a session
  const deleteSession = useCallback(async (sessionId: string) => {
    try {
      setLoading(true);
      setError(null);
      setData(prev => ({
        ...prev,
        sessions: prev.sessions.filter(s => s.id !== sessionId),
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete session');
    } finally {
      setLoading(false);
    }
  }, []);

  // Add or update insight
  const saveInsight = useCallback(async (insight: Insight) => {
    try {
      setLoading(true);
      setError(null);
      setData(prev => {
        const insights = prev.insights.filter(i => i.id !== insight.id);
        insights.push(insight);
        insights.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        return { ...prev, insights };
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save insight');
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete insight
  const deleteInsight = useCallback(async (insightId: string) => {
    try {
      setLoading(true);
      setError(null);
      setData(prev => ({
        ...prev,
        insights: prev.insights.filter(i => i.id !== insightId),
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete insight');
    } finally {
      setLoading(false);
    }
  }, []);

  // Save macro insight
  const saveMacroInsight = useCallback(async (macro: MacroInsight) => {
    try {
      setLoading(true);
      setError(null);
      setData(prev => {
        const macros = prev.macro.filter(m => m.id !== macro.id);
        macros.push(macro);
        macros.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        return { ...prev, macro: macros };
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save macro insight');
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete macro insight
  const deleteMacroInsight = useCallback(async (macroId: string) => {
    try {
      setLoading(true);
      setError(null);
      setData(prev => ({
        ...prev,
        macro: prev.macro.filter(m => m.id !== macroId),
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete macro insight');
    } finally {
      setLoading(false);
    }
  }, []);

  // Export all data as JSON
  const exportData = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trading-journal-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [data]);

  // Import data from JSON
  const importData = useCallback(async (file: File) => {
    try {
      setLoading(true);
      setError(null);
      const text = await file.text();
      const imported = JSON.parse(text) as AppData;
      if (!imported.config || !imported.sessions || !imported.insights || !imported.macro) {
        throw new Error('Invalid data format');
      }
      setData(imported);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to import data');
    } finally {
      setLoading(false);
    }
  }, []);

  // Reset to seed data
  const resetData = useCallback(() => {
    setData(SEED_DATA);
  }, []);

  return {
    data,
    loading,
    error,
    isConfigured,
    loadData,
    saveSession,
    deleteSession,
    saveInsight,
    deleteInsight,
    saveMacroInsight,
    deleteMacroInsight,
    exportData,
    importData,
    resetData,
  };
}

import { useState, useCallback, useEffect } from 'react';
import { githubAPI } from '../utils/github';
import type { AppData, TradingSession, Insight, MacroInsight, Config } from '../types';

const CACHE_KEY = 'trading_journal_cache';

const EMPTY_DATA: AppData = {
  config: { rules: [], sizing: [], patterns: [] },
  sessions: [],
  insights: [],
  macro: [],
};

function loadCache(): AppData | null {
  try {
    const stored = localStorage.getItem(CACHE_KEY);
    return stored ? (JSON.parse(stored) as AppData) : null;
  } catch {
    return null;
  }
}

function saveCache(data: AppData): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // Cache is best-effort; ignore quota/serialization errors.
  }
}

export function useDataStore() {
  const [data, setData] = useState<AppData>(() => loadCache() ?? EMPTY_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isConfigured, setIsConfigured] = useState(() => !!githubAPI.getConfig());

  const configure = useCallback((token: string, owner: string, repo: string, branch: string) => {
    githubAPI.setConfig(token, owner, repo, branch);
    setIsConfigured(true);
  }, []);

  const disconnect = useCallback(() => {
    githubAPI.clearConfig();
    setIsConfigured(false);
  }, []);

  // Pull the latest state from GitHub — the source of truth whenever configured.
  const loadData = useCallback(async () => {
    if (!githubAPI.getConfig()) return;
    try {
      setLoading(true);
      setError(null);

      const configData = await githubAPI.readJSON<Config>('data/config.json');

      const sessionFiles = await githubAPI.listFiles('data/sessions');
      const sessions: TradingSession[] = [];
      for (const file of sessionFiles) {
        if (file.endsWith('.json')) {
          const session = await githubAPI.readJSON<TradingSession>(`data/sessions/${file}`);
          if (session) sessions.push(session);
        }
      }

      const insights = (await githubAPI.readJSON<Insight[]>('data/insights.json')) || [];
      const macro = (await githubAPI.readJSON<MacroInsight[]>('data/macro.json')) || [];

      const fresh: AppData = {
        config: configData || EMPTY_DATA.config,
        sessions: sessions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
        insights: insights.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
        macro: macro.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
      };
      setData(fresh);
      saveCache(fresh);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data from GitHub');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isConfigured) loadData();
  }, [isConfigured, loadData]);

  const saveSession = useCallback(async (session: TradingSession) => {
    try {
      setLoading(true);
      setError(null);
      await githubAPI.writeJSON(`data/sessions/${session.id}.json`, session, `Log session ${session.id}: ${session.title}`);
      setData(prev => {
        const sessions = prev.sessions.filter(s => s.id !== session.id);
        sessions.push(session);
        sessions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        const next = { ...prev, sessions };
        saveCache(next);
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save session');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteSession = useCallback(async (sessionId: string) => {
    try {
      setLoading(true);
      setError(null);
      await githubAPI.deleteFile(`data/sessions/${sessionId}.json`, `Delete session ${sessionId}`);
      setData(prev => {
        const next = { ...prev, sessions: prev.sessions.filter(s => s.id !== sessionId) };
        saveCache(next);
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete session');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const saveInsight = useCallback(async (insight: Insight) => {
    try {
      setLoading(true);
      setError(null);
      const insights = data.insights.filter(i => i.id !== insight.id);
      insights.push(insight);
      insights.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      await githubAPI.writeJSON('data/insights.json', insights, `Update insights: ${insight.id}`);
      setData(prev => {
        const next = { ...prev, insights };
        saveCache(next);
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save insight');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [data.insights]);

  const deleteInsight = useCallback(async (insightId: string) => {
    try {
      setLoading(true);
      setError(null);
      const insights = data.insights.filter(i => i.id !== insightId);
      await githubAPI.writeJSON('data/insights.json', insights, `Delete insight ${insightId}`);
      setData(prev => {
        const next = { ...prev, insights };
        saveCache(next);
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete insight');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [data.insights]);

  const saveMacroInsight = useCallback(async (macro: MacroInsight) => {
    try {
      setLoading(true);
      setError(null);
      const macros = data.macro.filter(m => m.id !== macro.id);
      macros.push(macro);
      macros.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      await githubAPI.writeJSON('data/macro.json', macros, `Update macro insights: ${macro.id}`);
      setData(prev => {
        const next = { ...prev, macro: macros };
        saveCache(next);
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save macro insight');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [data.macro]);

  const deleteMacroInsight = useCallback(async (macroId: string) => {
    try {
      setLoading(true);
      setError(null);
      const macros = data.macro.filter(m => m.id !== macroId);
      await githubAPI.writeJSON('data/macro.json', macros, `Delete macro insight ${macroId}`);
      setData(prev => {
        const next = { ...prev, macro: macros };
        saveCache(next);
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete macro insight');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [data.macro]);

  // Export the current in-memory snapshot as a local backup file.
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

  return {
    data,
    loading,
    error,
    isConfigured,
    configure,
    disconnect,
    loadData,
    saveSession,
    deleteSession,
    saveInsight,
    deleteInsight,
    saveMacroInsight,
    deleteMacroInsight,
    exportData,
  };
}

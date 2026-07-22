import { useState, useCallback, useEffect } from 'react';
import { githubAPI } from '../utils/github';
import type { AppData, TradingSession, Insight, MacroInsight, Config } from '../types';

const DEFAULT_CONFIG: Config = {
  rules: [],
  sizing: [],
  patterns: [],
};

const DEFAULT_DATA: AppData = {
  config: DEFAULT_CONFIG,
  sessions: [],
  insights: [],
  macro: [],
};

export function useDataStore() {
  const [data, setData] = useState<AppData>(DEFAULT_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isConfigured, setIsConfigured] = useState(false);

  // Check if GitHub is configured
  useEffect(() => {
    const config = githubAPI.getConfig();
    setIsConfigured(!!config);
  }, []);

  // Load all data from GitHub
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const config = githubAPI.getConfig();
      if (!config) {
        setError('GitHub not configured');
        return;
      }

      // Load config
      const configData = await githubAPI.readJSON<Config>('data/config.json');
      
      // Load all sessions
      const sessionFiles = await githubAPI.listFiles('data/sessions');
      const sessions: TradingSession[] = [];
      
      for (const file of sessionFiles) {
        if (file.endsWith('.json')) {
          const session = await githubAPI.readJSON<TradingSession>(`data/sessions/${file}`);
          if (session) sessions.push(session);
        }
      }

      // Load insights
      const insightsData = await githubAPI.readJSON<Insight[]>('data/insights.json');
      const insights = insightsData || [];

      // Load macro
      const macroData = await githubAPI.readJSON<MacroInsight[]>('data/macro.json');
      const macro = macroData || [];

      setData({
        config: configData || DEFAULT_CONFIG,
        sessions: sessions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
        insights,
        macro,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save a session
  const saveSession = useCallback(async (session: TradingSession) => {
    try {
      setLoading(true);
      setError(null);

      const path = `data/sessions/${session.id}.json`;
      await githubAPI.writeJSON<TradingSession>(path, session, `Update session ${session.id}`);

      // Reload data
      await loadData();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save session';
      setError(message);
      console.error('Error saving session:', err);
    } finally {
      setLoading(false);
    }
  }, [loadData]);

  // Delete a session
  const deleteSession = useCallback(async (sessionId: string) => {
    try {
      setLoading(true);
      setError(null);

      const path = `data/sessions/${sessionId}.json`;
      await githubAPI.deleteFile(path, `Delete session ${sessionId}`);

      // Reload data
      await loadData();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete session';
      setError(message);
      console.error('Error deleting session:', err);
    } finally {
      setLoading(false);
    }
  }, [loadData]);

  // Add or update insight
  const saveInsight = useCallback(async (insight: Insight) => {
    try {
      setLoading(true);
      setError(null);

      const insights = data.insights.filter(i => i.id !== insight.id);
      insights.push(insight);

      await githubAPI.writeJSON<Insight[]>('data/insights.json', insights, 'Update insights');
      
      setData(prev => ({
        ...prev,
        insights: insights.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
      }));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save insight';
      setError(message);
      console.error('Error saving insight:', err);
    } finally {
      setLoading(false);
    }
  }, [data.insights]);

  // Delete insight
  const deleteInsight = useCallback(async (insightId: string) => {
    try {
      setLoading(true);
      setError(null);

      const insights = data.insights.filter(i => i.id !== insightId);
      await githubAPI.writeJSON<Insight[]>('data/insights.json', insights, 'Delete insight');
      
      setData(prev => ({
        ...prev,
        insights,
      }));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete insight';
      setError(message);
      console.error('Error deleting insight:', err);
    } finally {
      setLoading(false);
    }
  }, [data.insights]);

  // Save macro insight
  const saveMacroInsight = useCallback(async (macro: MacroInsight) => {
    try {
      setLoading(true);
      setError(null);

      const macros = data.macro.filter(m => m.id !== macro.id);
      macros.push(macro);

      await githubAPI.writeJSON<MacroInsight[]>('data/macro.json', macros, 'Update macro insights');
      
      setData(prev => ({
        ...prev,
        macro: macros.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
      }));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save macro insight';
      setError(message);
      console.error('Error saving macro insight:', err);
    } finally {
      setLoading(false);
    }
  }, [data.macro]);

  // Delete macro insight
  const deleteMacroInsight = useCallback(async (macroId: string) => {
    try {
      setLoading(true);
      setError(null);

      const macros = data.macro.filter(m => m.id !== macroId);
      await githubAPI.writeJSON<MacroInsight[]>('data/macro.json', macros, 'Delete macro insight');
      
      setData(prev => ({
        ...prev,
        macro: macros,
      }));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete macro insight';
      setError(message);
      console.error('Error deleting macro insight:', err);
    } finally {
      setLoading(false);
    }
  }, [data.macro]);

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
  };
}

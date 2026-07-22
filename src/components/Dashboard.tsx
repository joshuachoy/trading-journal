import { useMemo } from 'react';
import { useDataStore } from '../hooks/useDataStore';
import type { PatternFrequency } from '../types';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { data, loading } = useDataStore();

  const stats = useMemo(() => {
    if (!data.sessions.length) return null;

    const totalPnL = data.sessions.reduce((sum, s) => sum + s.pnl, 0);
    const winCount = data.sessions.filter(s => s.pnl > 0).length;
    const lossCount = data.sessions.filter(s => s.pnl < 0).length;
    const winRate = data.sessions.length > 0 ? (winCount / data.sessions.length * 100).toFixed(1) : 0;
    
    // Calculate streak
    let currentStreak = 0;
    let maxStreak = 0;
    for (const session of [...data.sessions].reverse()) {
      if (session.pnl > 0) {
        currentStreak++;
        maxStreak = Math.max(maxStreak, currentStreak);
      } else if (session.pnl < 0) {
        currentStreak = 0;
      }
    }

    // Calculate daily P&L
    const dailyPnL: { [key: string]: number } = {};
    data.sessions.forEach(s => {
      dailyPnL[s.date] = (dailyPnL[s.date] || 0) + s.pnl;
    });

    // Calculate pattern frequencies
    const patternCount: { [key: string]: number } = {};
    data.sessions.forEach(s => {
      s.failureModes.forEach(mode => {
        patternCount[mode] = (patternCount[mode] || 0) + 1;
      });
    });

    const patterns: PatternFrequency[] = Object.entries(patternCount)
      .map(([pattern, frequency]) => ({
        pattern,
        frequency,
        percentage: (frequency / data.sessions.length * 100),
      }))
      .sort((a, b) => b.frequency - a.frequency)
      .slice(0, 5);

    return {
      totalPnL,
      winCount,
      lossCount,
      winRate,
      maxStreak,
      sessionCount: data.sessions.length,
      patterns,
      recentSessions: data.sessions.slice(0, 5),
    };
  }, [data.sessions]);

  if (loading) {
    return (
      <div className="p-8">
        <p className="text-trading-green">Loading...</p>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold text-trading-green mb-8">Dashboard</h1>
        <div className="bg-trading-dark border border-trading-gray rounded-lg p-8 text-center">
          <p className="text-gray-400 mb-4">No sessions yet. Start by creating your first entry.</p>
          <button
            onClick={() => onNavigate('new-entry')}
            className="bg-trading-green text-trading-darker font-bold py-2 px-6 rounded hover:bg-opacity-80 transition"
          >
            New Entry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-trading-green mb-2">Dashboard</h1>
        <p className="text-gray-400">{stats.sessionCount} sessions tracked</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-2">Total P&L</p>
          <p className={`text-3xl font-bold ${stats.totalPnL >= 0 ? 'text-trading-green' : 'text-trading-red'}`}>
            ${stats.totalPnL.toLocaleString()}
          </p>
        </div>

        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-2">Win Rate</p>
          <p className="text-3xl font-bold text-trading-green">{stats.winRate}%</p>
          <p className="text-xs text-gray-400 mt-2">{stats.winCount}W / {stats.lossCount}L</p>
        </div>

        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-2">Max Streak</p>
          <p className="text-3xl font-bold text-trading-gold">{stats.maxStreak}</p>
        </div>
      </div>

      {/* Top Patterns */}
      <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
        <h2 className="text-xl font-bold text-trading-green mb-4">Top Failure Patterns</h2>
        <div className="space-y-3">
          {stats.patterns.length > 0 ? (
            stats.patterns.map((p, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-gray-300">{p.pattern}</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-trading-darker rounded h-2">
                    <div
                      className="bg-trading-red h-2 rounded"
                      style={{ width: `${p.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-trading-green text-sm font-mono">{p.frequency}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm">No patterns recorded yet</p>
          )}
        </div>
      </div>

      {/* Recent Sessions */}
      <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
        <h2 className="text-xl font-bold text-trading-green mb-4">Recent Sessions</h2>
        <div className="space-y-2">
          {stats.recentSessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between p-3 bg-trading-darker rounded hover:bg-opacity-75 transition cursor-pointer">
              <div className="flex-1">
                <p className="text-gray-300 font-mono">{session.id}</p>
                <p className="text-xs text-gray-400">{session.date}</p>
              </div>
              <p className={`text-lg font-bold ${session.pnl >= 0 ? 'text-trading-green' : 'text-trading-red'}`}>
                ${session.pnl.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
        <button
          onClick={() => onNavigate('sessions')}
          className="mt-4 w-full bg-trading-green text-trading-darker font-bold py-2 rounded hover:bg-opacity-80 transition"
        >
          View All Sessions
        </button>
      </div>
    </div>
  );
}

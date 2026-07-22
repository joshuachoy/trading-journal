import { useMemo, useState } from 'react';
import { useDataStore } from '../hooks/useDataStore';

type GroupBy = 'week' | 'month';

export function Reflections() {
  const { data, loading } = useDataStore();
  const [groupBy, setGroupBy] = useState<GroupBy>('week');

  const reflections = useMemo(() => {
    if (!data.sessions.length) return null;

    const grouped: { [key: string]: any } = {};

    data.sessions.forEach(session => {
      let key: string;

      if (groupBy === 'week') {
        const date = new Date(session.date);
        const weekStart = new Date(date);
        weekStart.setDate(date.getDate() - date.getDay());
        key = weekStart.toISOString().split('T')[0];
      } else {
        key = session.date.substring(0, 7);
      }

      if (!grouped[key]) {
        grouped[key] = {
          sessions: [],
          totalPnL: 0,
          winCount: 0,
          lossCount: 0,
        };
      }

      grouped[key].sessions.push(session);
      grouped[key].totalPnL += session.pnl;
      if (session.pnl > 0) grouped[key].winCount++;
      if (session.pnl < 0) grouped[key].lossCount++;
    });

    return Object.entries(grouped)
      .sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime())
      .map(([period, data]) => ({
        period,
        ...data,
      }));
  }, [data.sessions, groupBy]);

  if (loading) {
    return <div className="p-8 text-trading-green">Loading reflections...</div>;
  }

  if (!reflections) {
    return <div className="p-8 text-gray-400">No data available</div>;
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-trading-green mb-2">Reflections</h1>
        <p className="text-gray-400">Weekly and monthly summaries</p>
      </div>

      {/* Group By Selector */}
      <div className="flex gap-2">
        {(['week', 'month'] as const).map(option => (
          <button
            key={option}
            onClick={() => setGroupBy(option)}
            className={`px-4 py-2 rounded transition ${
              groupBy === option
                ? 'bg-trading-green text-trading-darker font-bold'
                : 'bg-trading-dark border border-trading-gray text-gray-300 hover:text-trading-green'
            }`}
          >
            {option.charAt(0).toUpperCase() + option.slice(1)}ly
          </button>
        ))}
      </div>

      {/* Reflections List */}
      <div className="space-y-6">
        {reflections.map((reflection) => (
          <div key={reflection.period} className="bg-trading-dark border border-trading-gray rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-trading-green">
                {groupBy === 'week' ? `Week of ${reflection.period}` : reflection.period}
              </h2>
              <div className="text-right">
                <p className={`text-3xl font-bold ${reflection.totalPnL >= 0 ? 'text-trading-green' : 'text-trading-red'}`}>
                  ${reflection.totalPnL.toLocaleString()}
                </p>
                <p className="text-xs text-gray-400">
                  {reflection.winCount}W / {reflection.lossCount}L
                </p>
              </div>
            </div>

            {/* Sessions in this period */}
            <div className="space-y-2">
              <p className="text-sm text-gray-400 font-bold">Sessions</p>
              {reflection.sessions
                .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .map((session: any) => (
                  <div key={session.id} className="flex items-center justify-between p-2 bg-trading-darker rounded">
                    <div>
                      <p className="text-gray-300 font-mono">{session.id}</p>
                      <p className="text-xs text-gray-400">{session.date}</p>
                    </div>
                    <p className={`font-bold ${session.pnl >= 0 ? 'text-trading-green' : 'text-trading-red'}`}>
                      ${session.pnl.toLocaleString()}
                    </p>
                  </div>
                ))}
            </div>

            {/* Key insights from this period */}
            {reflection.sessions.some((s: any) => s.failureModes.length > 0) && (
              <div className="pt-4 border-t border-trading-gray space-y-2">
                <p className="text-sm text-gray-400 font-bold">Recurring Patterns</p>
                <div className="space-y-1">
                  {Array.from(
                    new Set(
                      reflection.sessions.flatMap((s: any) => s.failureModes)
                    )
                  ).map((pattern: unknown) => {
                    const patternStr = pattern as string;
                    const count = reflection.sessions.filter((s: any) =>
                      s.failureModes.includes(patternStr)
                    ).length;
                    return (
                      <div key={patternStr} className="flex items-center justify-between text-sm">
                        <span className="text-gray-300">{patternStr}</span>
                        <span className="text-trading-red font-mono">{count}x</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

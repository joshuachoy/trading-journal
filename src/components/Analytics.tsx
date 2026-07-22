import { useMemo } from 'react';
import { useDataStore } from '../hooks/useDataStore';

export function Analytics() {
  const { data, loading } = useDataStore();

  const analytics = useMemo(() => {
    if (!data.sessions.length) return null;

    // Daily P&L
    const dailyPnL: { [key: string]: number } = {};
    data.sessions.forEach(s => {
      dailyPnL[s.date] = (dailyPnL[s.date] || 0) + s.pnl;
    });

    const sortedDates = Object.keys(dailyPnL).sort();
    let cumulativePnL = 0;
    const cumulativeData = sortedDates.map(date => {
      cumulativePnL += dailyPnL[date];
      return { date, pnl: dailyPnL[date], cumulative: cumulativePnL };
    });

    // Weekly P&L
    const weeklyPnL: { [key: string]: number } = {};
    data.sessions.forEach(s => {
      const date = new Date(s.date);
      const weekStart = new Date(date);
      weekStart.setDate(date.getDate() - date.getDay());
      const weekKey = weekStart.toISOString().split('T')[0];
      weeklyPnL[weekKey] = (weeklyPnL[weekKey] || 0) + s.pnl;
    });

    // Monthly P&L
    const monthlyPnL: { [key: string]: number } = {};
    data.sessions.forEach(s => {
      const monthKey = s.date.substring(0, 7);
      monthlyPnL[monthKey] = (monthlyPnL[monthKey] || 0) + s.pnl;
    });

    // Sharpe ratio (simplified)
    const returns = sortedDates.map(date => dailyPnL[date]);
    const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
    const variance = returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length;
    const stdDev = Math.sqrt(variance);
    const sharpeRatio = stdDev > 0 ? (avgReturn / stdDev * Math.sqrt(252)).toFixed(2) : 0;

    return {
      daily: cumulativeData,
      weekly: Object.entries(weeklyPnL),
      monthly: Object.entries(monthlyPnL),
      sharpeRatio,
      avgDaily: (avgReturn).toFixed(0),
      maxDaily: Math.max(...returns),
      minDaily: Math.min(...returns),
    };
  }, [data.sessions]);

  if (loading) {
    return <div className="p-8 text-trading-green">Loading analytics...</div>;
  }

  if (!analytics) {
    return <div className="p-8 text-gray-400">No data available</div>;
  }

  // Simple ASCII chart
  const renderChart = (data: any[], valueKey: string, maxHeight: number = 10) => {
    if (!data.length) return null;
    
    const values = data.map(d => d[valueKey]);
    const max = Math.max(...values.map(v => Math.abs(v)));
    const min = Math.min(...values.map(v => Math.abs(v)));
    
    return (
      <div className="space-y-1 font-mono text-xs">
        {Array.from({ length: maxHeight }).map((_, i) => {
          const threshold = max - (max - min) * (i / maxHeight);
          return (
            <div key={i} className="flex gap-1">
              {data.map((d, j) => {
                const val = Math.abs(d[valueKey]);
                const isPositive = d[valueKey] >= 0;
                const filled = val >= threshold;
                return (
                  <div
                    key={j}
                    className={`w-1 h-3 ${
                      filled
                        ? isPositive
                          ? 'bg-trading-green'
                          : 'bg-trading-red'
                        : 'bg-trading-dark'
                    }`}
                  ></div>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-trading-green mb-2">Analytics</h1>
        <p className="text-gray-400">Performance metrics and trends</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-2">Avg Daily P&L</p>
          <p className={`text-2xl font-bold ${parseInt(analytics.avgDaily) >= 0 ? 'text-trading-green' : 'text-trading-red'}`}>
            ${analytics.avgDaily}
          </p>
        </div>

        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-2">Max Daily</p>
          <p className="text-2xl font-bold text-trading-green">${analytics.maxDaily.toLocaleString()}</p>
        </div>

        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-2">Min Daily</p>
          <p className="text-2xl font-bold text-trading-red">${analytics.minDaily.toLocaleString()}</p>
        </div>

        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-2">Sharpe Ratio</p>
          <p className="text-2xl font-bold text-trading-gold">{analytics.sharpeRatio}</p>
        </div>
      </div>

      {/* Cumulative P&L Chart */}
      <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
        <h2 className="text-xl font-bold text-trading-green mb-4">Cumulative P&L</h2>
        <div className="overflow-x-auto">
          {renderChart(analytics.daily, 'cumulative')}
        </div>
        <div className="mt-4 text-xs text-gray-400 space-y-1">
          {analytics.daily.slice(-5).map((d: any, i: number) => (
            <div key={i} className="flex justify-between">
              <span>{d.date}</span>
              <span className={d.cumulative >= 0 ? 'text-trading-green' : 'text-trading-red'}>
                ${d.cumulative.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Breakdown */}
      <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
        <h2 className="text-xl font-bold text-trading-green mb-4">Monthly P&L</h2>
        <div className="space-y-2">
          {analytics.monthly.map(([month, pnl]: [string, any]) => (
            <div key={month} className="flex items-center justify-between">
              <span className="text-gray-300">{month}</span>
              <span className={`font-bold ${pnl >= 0 ? 'text-trading-green' : 'text-trading-red'}`}>
                ${(pnl as number).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

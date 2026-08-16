import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Settings } from './components/Settings';
import { Dashboard } from './components/Dashboard';
import { NewEntry } from './components/NewEntry';
import { SessionBrowser } from './components/SessionBrowser';
import { Analytics } from './components/Analytics';
import { Insights } from './components/Insights';
import { MacroInsights } from './components/MacroInsights';
import { Reflections } from './components/Reflections';
import { DataManagement } from './components/DataManagement';
import { useDataStore } from './hooks/useDataStore';

type Page = 'dashboard' | 'new-entry' | 'sessions' | 'analytics' | 'patterns' | 'insights' | 'macro' | 'reflections' | 'data';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const store = useDataStore();

  if (!store.isConfigured) {
    return <Settings configure={store.configure} />;
  }

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'new-entry':
        return <NewEntry onNavigate={handleNavigate} />;
      case 'sessions':
        return <SessionBrowser />;
      case 'analytics':
        return <Analytics />;
      case 'patterns':
        return <PatternRecognition />;
      case 'insights':
        return <Insights />;
      case 'macro':
        return <MacroInsights />;
      case 'reflections':
        return <Reflections />;
      case 'data':
        return (
          <DataManagement
            onExport={store.exportData}
            onReload={store.loadData}
            onDisconnect={store.disconnect}
            sessionCount={store.data.sessions.length}
            loading={store.loading}
            error={store.error}
          />
        );
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex h-screen bg-trading-darker overflow-hidden">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1 overflow-y-auto">
        {store.error && (
          <div className="bg-red-900 bg-opacity-20 border-b border-trading-red px-6 py-3 flex items-center justify-between gap-4">
            <p className="text-trading-red text-sm">GitHub sync error: {store.error}</p>
            <button
              onClick={store.disconnect}
              className="text-xs text-trading-red border border-trading-red border-opacity-50 rounded px-3 py-1 hover:bg-trading-red hover:bg-opacity-10 transition whitespace-nowrap"
            >
              Reconnect
            </button>
          </div>
        )}
        {renderPage()}
      </main>
    </div>
  );
}

// Pattern Recognition component
function PatternRecognition() {
  const { data } = useDataStore();
  const patternCount: { [key: string]: number } = {};
  data.sessions.forEach((s) => {
    s.failureModes.forEach((mode: string) => {
      patternCount[mode] = (patternCount[mode] || 0) + 1;
    });
  });

  const patterns = Object.entries(patternCount)
    .map(([pattern, frequency]) => ({
      pattern,
      frequency,
      percentage: (frequency / data.sessions.length) * 100,
    }))
    .sort((a, b) => b.frequency - a.frequency);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-trading-green mb-8">Pattern Recognition</h1>

      {patterns.length > 0 ? (
        <div className="space-y-6">
          <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
            <h2 className="text-xl font-bold text-trading-green mb-4">Failure Mode Frequency</h2>
            <p className="text-gray-400 text-sm mb-6">Across {data.sessions.length} sessions</p>
            <div className="space-y-4">
              {patterns.map((p, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300 text-sm">{p.pattern}</span>
                    <span className="text-trading-green font-mono text-sm">
                      {p.frequency}/{data.sessions.length} ({p.percentage.toFixed(0)}%)
                    </span>
                  </div>
                  <div className="w-full bg-trading-darker rounded h-3">
                    <div
                      className="bg-trading-red h-3 rounded transition-all"
                      style={{ width: `${p.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Rules Reminder */}
          <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
            <h2 className="text-xl font-bold text-trading-green mb-4">Core Rules</h2>
            <div className="space-y-3">
              {data.config.rules.map((rule: string, i: number) => (
                <div key={i} className="flex gap-3">
                  <span className="text-trading-green font-mono text-sm">{i + 1}.</span>
                  <span className="text-gray-300 text-sm">{rule}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sizing Framework */}
          <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
            <h2 className="text-xl font-bold text-trading-green mb-4">Sizing Framework</h2>
            <div className="space-y-2">
              {data.config.sizing.map((s, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-trading-darker rounded">
                  <span className="text-trading-gold font-mono">{s.conviction}</span>
                  <span className="text-gray-300 text-sm">{s.size}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-trading-dark border border-trading-gray rounded-lg p-8 text-center">
          <p className="text-gray-400">No patterns recorded yet. Add failure modes to your sessions to see patterns here.</p>
        </div>
      )}
    </div>
  );
}

export default App;

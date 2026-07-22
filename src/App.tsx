import { useState, useEffect } from 'react';
import { Settings } from './components/Settings';
import { Dashboard } from './components/Dashboard';
import { Navigation } from './components/Navigation';
import { NewEntry } from './components/NewEntry';
import { SessionBrowser } from './components/SessionBrowser';
import { Analytics } from './components/Analytics';
import { Insights } from './components/Insights';
import { MacroInsights } from './components/MacroInsights';
import { Reflections } from './components/Reflections';
import { useDataStore } from './hooks/useDataStore';
import { githubAPI } from './utils/github';
import './index.css';

type Page = 'dashboard' | 'new-entry' | 'sessions' | 'analytics' | 'patterns' | 'insights' | 'macro' | 'reflections' | 'settings';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const { isConfigured, loadData } = useDataStore();
  const [configured, setConfigured] = useState(isConfigured);

  useEffect(() => {
    if (configured && githubAPI.getConfig()) {
      loadData();
    }
  }, [configured, loadData]);

  if (!configured) {
    return <Settings onConfigured={() => setConfigured(true)} />;
  }

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  return (
    <div className="flex h-screen bg-trading-darker">
      {/* Sidebar Navigation */}
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {currentPage === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
        {currentPage === 'new-entry' && <NewEntry onNavigate={handleNavigate} />}
        {currentPage === 'sessions' && <SessionBrowser />}
        {currentPage === 'analytics' && <Analytics />}
        {currentPage === 'patterns' && <PatternRecognition />}
        {currentPage === 'insights' && <Insights />}
        {currentPage === 'macro' && <MacroInsights />}
        {currentPage === 'reflections' && <Reflections />}
        {currentPage === 'settings' && <Settings onConfigured={() => setConfigured(true)} />}
      </div>
    </div>
  );
}

// Placeholder component for Pattern Recognition
function PatternRecognition() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-trading-green mb-8">Pattern Recognition</h1>
      <p className="text-gray-400">Coming soon...</p>
    </div>
  );
}

export default App;

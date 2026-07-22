import { useState, useMemo } from 'react';
import { useDataStore } from '../hooks/useDataStore';

export function SessionBrowser() {
  const { data, loading } = useDataStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [filterPnL, setFilterPnL] = useState<'all' | 'positive' | 'negative'>('all');

  const filteredSessions = useMemo(() => {
    return data.sessions.filter(session => {
      const matchesSearch = session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           session.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterPnL === 'all' ||
                           (filterPnL === 'positive' && session.pnl > 0) ||
                           (filterPnL === 'negative' && session.pnl < 0);
      return matchesSearch && matchesFilter;
    });
  }, [data.sessions, searchTerm, filterPnL]);

  const selectedSessionData = data.sessions.find(s => s.id === selectedSession);

  if (loading) {
    return <div className="p-8 text-trading-green">Loading sessions...</div>;
  }

  return (
    <div className="flex h-full">
      {/* Session List */}
      <div className="w-96 border-r border-trading-gray overflow-y-auto">
        <div className="p-6 border-b border-trading-gray space-y-4">
          <h1 className="text-2xl font-bold text-trading-green">Sessions</h1>
          
          <input
            type="text"
            placeholder="Search sessions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-trading-dark border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green text-sm"
          />

          <div className="flex gap-2">
            {(['all', 'positive', 'negative'] as const).map(filter => (
              <button
                key={filter}
                onClick={() => setFilterPnL(filter)}
                className={`px-3 py-1 rounded text-sm transition ${
                  filterPnL === filter
                    ? 'bg-trading-green text-trading-darker font-bold'
                    : 'bg-trading-dark border border-trading-gray text-gray-300 hover:text-trading-green'
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 p-4">
          {filteredSessions.length > 0 ? (
            filteredSessions.map(session => (
              <button
                key={session.id}
                onClick={() => setSelectedSession(session.id)}
                className={`w-full text-left p-3 rounded transition ${
                  selectedSession === session.id
                    ? 'bg-trading-green text-trading-darker'
                    : 'bg-trading-dark hover:bg-trading-gray'
                }`}
              >
                <p className="font-bold">{session.id}</p>
                <p className="text-xs opacity-75">{session.date}</p>
                <p className={`text-sm font-mono ${session.pnl >= 0 ? 'text-trading-green' : 'text-trading-red'}`}>
                  ${session.pnl.toLocaleString()}
                </p>
              </button>
            ))
          ) : (
            <p className="text-gray-400 text-sm p-4">No sessions found</p>
          )}
        </div>
      </div>

      {/* Session Detail */}
      <div className="flex-1 overflow-y-auto p-8">
        {selectedSessionData ? (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-trading-green mb-2">{selectedSessionData.id}</h1>
              <p className="text-gray-400">{selectedSessionData.date}</p>
            </div>

            <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
              <h2 className="text-xl font-bold text-trading-green mb-4">Session Summary</h2>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">P&L</p>
                  <p className={`text-2xl font-bold ${selectedSessionData.pnl >= 0 ? 'text-trading-green' : 'text-trading-red'}`}>
                    ${selectedSessionData.pnl.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Conviction</p>
                  <p className="text-2xl font-bold text-trading-gold">{selectedSessionData.conviction}/5</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Title</p>
                  <p className="text-lg text-gray-300">{selectedSessionData.title}</p>
                </div>
              </div>
            </div>

            <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
              <h2 className="text-xl font-bold text-trading-green mb-4">Journal</h2>
              <p className="text-gray-300 whitespace-pre-wrap">{selectedSessionData.journal}</p>
            </div>

            {selectedSessionData.tags.length > 0 && (
              <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
                <h2 className="text-xl font-bold text-trading-green mb-4">Tags</h2>
                <div className="flex flex-wrap gap-2">
                  {selectedSessionData.tags.map(tag => (
                    <span key={tag} className="bg-trading-gray text-trading-green px-3 py-1 rounded text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedSessionData.failureModes.length > 0 && (
              <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
                <h2 className="text-xl font-bold text-trading-green mb-4">Failure Modes</h2>
                <div className="space-y-2">
                  {selectedSessionData.failureModes.map(mode => (
                    <div key={mode} className="flex items-center gap-2">
                      <span className="text-trading-red">●</span>
                      <span className="text-gray-300">{mode}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-400">Select a session to view details</p>
          </div>
        )}
      </div>
    </div>
  );
}

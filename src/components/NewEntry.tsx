import { useState } from 'react';
import { useDataStore } from '../hooks/useDataStore';
import type { TradingSession } from '../types';

interface NewEntryProps {
  onNavigate: (page: string) => void;
}

export function NewEntry({ onNavigate }: NewEntryProps) {
  const { data, saveSession, loading, error } = useDataStore();
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    title: '',
    journal: '',
    pnl: 0,
    tags: '',
    failureModes: [] as string[],
    conviction: 3,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newSession: TradingSession = {
      id: `S${data.sessions.length + 1}`,
      date: formData.date,
      title: formData.title,
      journal: formData.journal,
      pnl: formData.pnl,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      failureModes: formData.failureModes,
      conviction: formData.conviction as any,
    };

    await saveSession(newSession);
    if (!error) {
      onNavigate('sessions');
    }
  };

  const toggleFailureMode = (mode: string) => {
    setFormData(prev => ({
      ...prev,
      failureModes: prev.failureModes.includes(mode)
        ? prev.failureModes.filter(m => m !== mode)
        : [...prev.failureModes, mode],
    }));
  };

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-3xl font-bold text-trading-green mb-8">New Session Entry</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Date */}
        <div>
          <label className="block text-sm text-trading-green mb-2">Date</label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
            className="w-full bg-trading-dark border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
          />
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm text-trading-green mb-2">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Session title"
            className="w-full bg-trading-dark border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
          />
        </div>

        {/* Journal */}
        <div>
          <label className="block text-sm text-trading-green mb-2">Journal Notes</label>
          <textarea
            value={formData.journal}
            onChange={(e) => setFormData(prev => ({ ...prev, journal: e.target.value }))}
            placeholder="Full post-trade analysis..."
            rows={6}
            className="w-full bg-trading-dark border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
          />
        </div>

        {/* P&L */}
        <div>
          <label className="block text-sm text-trading-green mb-2">P&L ($)</label>
          <input
            type="number"
            value={formData.pnl}
            onChange={(e) => setFormData(prev => ({ ...prev, pnl: parseFloat(e.target.value) }))}
            className="w-full bg-trading-dark border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
          />
        </div>

        {/* Conviction */}
        <div>
          <label className="block text-sm text-trading-green mb-2">Conviction Level</label>
          <select
            value={formData.conviction}
            onChange={(e) => setFormData(prev => ({ ...prev, conviction: parseInt(e.target.value) }))}
            className="w-full bg-trading-dark border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
          >
            <option value={1}>1/5 - Low</option>
            <option value={2}>2/5</option>
            <option value={3}>3/5 - Medium</option>
            <option value={4}>4/5</option>
            <option value={5}>5/5 - High</option>
          </select>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm text-trading-green mb-2">Tags (comma-separated)</label>
          <input
            type="text"
            value={formData.tags}
            onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
            placeholder="USDPHP, breakout, flow"
            className="w-full bg-trading-dark border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
          />
        </div>

        {/* Failure Modes */}
        <div>
          <label className="block text-sm text-trading-green mb-3">Failure Modes</label>
          <div className="grid grid-cols-2 gap-2">
            {data.config.patterns.map((pattern) => (
              <label key={pattern} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.failureModes.includes(pattern)}
                  onChange={() => toggleFailureMode(pattern)}
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-300">{pattern}</span>
              </label>
            ))}
          </div>
        </div>

        {error && (
          <div className="bg-red-900 bg-opacity-20 border border-trading-red rounded p-3">
            <p className="text-trading-red text-sm">{error}</p>
          </div>
        )}

        {/* Submit */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-trading-green text-trading-darker font-bold py-2 rounded hover:bg-opacity-80 disabled:opacity-50 transition"
          >
            {loading ? 'Saving...' : 'Save Entry'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="flex-1 bg-trading-gray text-white font-bold py-2 rounded hover:bg-opacity-80 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

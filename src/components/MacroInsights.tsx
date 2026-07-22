import { useState } from 'react';
import { useDataStore } from '../hooks/useDataStore';
import type { MacroInsight } from '../types';

export function MacroInsights() {
  const { data, saveMacroInsight, deleteMacroInsight, loading, error } = useDataStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ date: '', theme: '', content: '', regime: '' });

  const handleAdd = async () => {
    if (!formData.date || !formData.theme || !formData.content) return;

    const newInsight: MacroInsight = {
      id: `m${Date.now()}`,
      date: formData.date,
      theme: formData.theme,
      content: formData.content,
      regime: formData.regime,
    };

    await saveMacroInsight(newInsight);
    setFormData({ date: '', theme: '', content: '', regime: '' });
    setIsAdding(false);
  };

  const handleEdit = async () => {
    if (!editingId || !formData.date || !formData.theme || !formData.content) return;

    const insight: MacroInsight = {
      id: editingId,
      date: formData.date,
      theme: formData.theme,
      content: formData.content,
      regime: formData.regime,
    };

    await saveMacroInsight(insight);
    setEditingId(null);
    setFormData({ date: '', theme: '', content: '', regime: '' });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this macro insight?')) {
      await deleteMacroInsight(id);
    }
  };

  const startEdit = (insight: MacroInsight) => {
    setEditingId(insight.id);
    setFormData({
      date: insight.date,
      theme: insight.theme,
      content: insight.content,
      regime: insight.regime || '',
    });
    setIsAdding(false);
  };

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-trading-green mb-2">Macro Insights</h1>
        <p className="text-gray-400">Market themes and regime observations</p>
      </div>

      {/* Add/Edit Form */}
      {(isAdding || editingId) && (
        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-bold text-trading-green">{editingId ? 'Edit' : 'Add'} Macro Insight</h2>

          <div>
            <label className="block text-sm text-trading-green mb-2">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
              className="w-full bg-trading-darker border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
            />
          </div>

          <div>
            <label className="block text-sm text-trading-green mb-2">Theme</label>
            <input
              type="text"
              value={formData.theme}
              onChange={(e) => setFormData(prev => ({ ...prev, theme: e.target.value }))}
              placeholder="e.g., Fed Policy, EM Flows, Volatility Regime"
              className="w-full bg-trading-darker border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
            />
          </div>

          <div>
            <label className="block text-sm text-trading-green mb-2">Regime</label>
            <input
              type="text"
              value={formData.regime}
              onChange={(e) => setFormData(prev => ({ ...prev, regime: e.target.value }))}
              placeholder="e.g., Risk-On, Risk-Off, Transitional"
              className="w-full bg-trading-darker border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
            />
          </div>

          <div>
            <label className="block text-sm text-trading-green mb-2">Content</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
              placeholder="Macro observation or market theme..."
              rows={4}
              className="w-full bg-trading-darker border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
            />
          </div>

          {error && (
            <div className="bg-red-900 bg-opacity-20 border border-trading-red rounded p-3">
              <p className="text-trading-red text-sm">{error}</p>
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={editingId ? handleEdit : handleAdd}
              disabled={loading}
              className="flex-1 bg-trading-green text-trading-darker font-bold py-2 rounded hover:bg-opacity-80 disabled:opacity-50 transition"
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={() => {
                setIsAdding(false);
                setEditingId(null);
                setFormData({ date: '', theme: '', content: '', regime: '' });
              }}
              className="flex-1 bg-trading-gray text-white font-bold py-2 rounded hover:bg-opacity-80 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Macro Insights List */}
      <div className="space-y-4">
        {data.macro.length > 0 ? (
          data.macro.map(insight => (
            <div key={insight.id} className="bg-trading-dark border border-trading-gray rounded-lg p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-trading-green font-bold text-lg">{insight.theme}</p>
                  <p className="text-gray-400 text-sm">{insight.date}</p>
                  {insight.regime && (
                    <span className="inline-block mt-2 bg-trading-gray text-trading-green px-2 py-1 rounded text-xs">
                      {insight.regime}
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(insight)}
                    className="text-trading-green hover:text-trading-gold transition"
                  >
                    ✎
                  </button>
                  <button
                    onClick={() => handleDelete(insight.id)}
                    className="text-trading-red hover:text-trading-gold transition"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <p className="text-gray-300 whitespace-pre-wrap">{insight.content}</p>
            </div>
          ))
        ) : (
          <div className="bg-trading-dark border border-trading-gray rounded-lg p-6 text-center">
            <p className="text-gray-400 mb-4">No macro insights yet</p>
            <button
              onClick={() => setIsAdding(true)}
              className="bg-trading-green text-trading-darker font-bold py-2 px-6 rounded hover:bg-opacity-80 transition"
            >
              Add First Insight
            </button>
          </div>
        )}
      </div>

      {/* Add Button */}
      {!isAdding && !editingId && data.macro.length > 0 && (
        <button
          onClick={() => setIsAdding(true)}
          className="w-full bg-trading-green text-trading-darker font-bold py-2 rounded hover:bg-opacity-80 transition"
        >
          + Add Macro Insight
        </button>
      )}
    </div>
  );
}

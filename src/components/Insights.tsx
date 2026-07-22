import { useState } from 'react';
import { useDataStore } from '../hooks/useDataStore';
import type { Insight } from '../types';

export function Insights() {
  const { data, saveInsight, deleteInsight, loading, error } = useDataStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ date: '', content: '' });

  const handleAdd = async () => {
    if (!formData.date || !formData.content) return;

    const newInsight: Insight = {
      id: `i${Date.now()}`,
      date: formData.date,
      content: formData.content,
    };

    await saveInsight(newInsight);
    setFormData({ date: '', content: '' });
    setIsAdding(false);
  };

  const handleEdit = async () => {
    if (!editingId || !formData.date || !formData.content) return;

    const insight: Insight = {
      id: editingId,
      date: formData.date,
      content: formData.content,
    };

    await saveInsight(insight);
    setEditingId(null);
    setFormData({ date: '', content: '' });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this insight?')) {
      await deleteInsight(id);
    }
  };

  const startEdit = (insight: Insight) => {
    setEditingId(insight.id);
    setFormData({ date: insight.date, content: insight.content });
    setIsAdding(false);
  };

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-trading-green mb-2">Colleague Insights</h1>
        <p className="text-gray-400">Research notes and trading tips</p>
      </div>

      {/* Add/Edit Form */}
      {(isAdding || editingId) && (
        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-bold text-trading-green">{editingId ? 'Edit' : 'Add'} Insight</h2>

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
            <label className="block text-sm text-trading-green mb-2">Content</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
              placeholder="Insight or research note..."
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
                setFormData({ date: '', content: '' });
              }}
              className="flex-1 bg-trading-gray text-white font-bold py-2 rounded hover:bg-opacity-80 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Insights List */}
      <div className="space-y-4">
        {data.insights.length > 0 ? (
          data.insights.map(insight => (
            <div key={insight.id} className="bg-trading-dark border border-trading-gray rounded-lg p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-gray-400 text-sm">{insight.date}</p>
                  <p className="text-trading-green font-mono text-xs">{insight.id}</p>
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
            <p className="text-gray-400 mb-4">No insights yet</p>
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
      {!isAdding && !editingId && data.insights.length > 0 && (
        <button
          onClick={() => setIsAdding(true)}
          className="w-full bg-trading-green text-trading-darker font-bold py-2 rounded hover:bg-opacity-80 transition"
        >
          + Add Insight
        </button>
      )}
    </div>
  );
}

import { githubAPI } from '../utils/github';

interface DataManagementProps {
  onExport: () => void;
  onReload: () => void;
  onDisconnect: () => void;
  sessionCount: number;
  loading: boolean;
  error: string | null;
}

export function DataManagement({ onExport, onReload, onDisconnect, sessionCount, loading, error }: DataManagementProps) {
  const config = githubAPI.getConfig();

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-3xl font-bold text-trading-green mb-8">Data Management</h1>

      <div className="space-y-6">
        {/* Status */}
        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
          <h2 className="text-xl font-bold text-trading-green mb-4">Status</h2>
          <div className="space-y-2">
            <p className="text-gray-300">
              <span className="text-gray-400">Sessions stored:</span>{' '}
              <span className="font-mono text-trading-green">{sessionCount}</span>
            </p>
            <p className="text-gray-300">
              <span className="text-gray-400">Backend:</span>{' '}
              <span className="font-mono text-trading-green">GitHub ({config ? `${config.owner}/${config.repo}@${config.branch}` : 'not connected'})</span>
            </p>
            <p className="text-xs text-gray-400 mt-3">
              Every save writes a commit directly to the repo above via the GitHub Contents API. A local browser
              cache is kept only for instant loading and offline fallback — GitHub is the source of truth.
            </p>
            {error && <p className="text-trading-red text-sm mt-3">Last sync error: {error}</p>}
          </div>
          <button
            onClick={onReload}
            disabled={loading}
            className="mt-4 bg-trading-gray text-white font-bold py-2 px-6 rounded hover:bg-opacity-80 disabled:opacity-50 transition"
          >
            {loading ? 'Syncing...' : 'Reload from GitHub'}
          </button>
        </div>

        {/* Export */}
        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
          <h2 className="text-xl font-bold text-trading-green mb-4">Export Backup</h2>
          <p className="text-gray-400 text-sm mb-4">
            Download the current journal as a JSON file, as an extra local backup alongside the GitHub history.
          </p>
          <button
            onClick={onExport}
            className="bg-trading-green text-trading-darker font-bold py-2 px-6 rounded hover:bg-opacity-80 transition"
          >
            Export All Data
          </button>
        </div>

        {/* Disconnect */}
        <div className="bg-trading-dark border border-trading-red border-opacity-30 rounded-lg p-6">
          <h2 className="text-xl font-bold text-trading-red mb-4">Disconnect</h2>
          <p className="text-gray-400 text-sm mb-4">
            Clear the stored token and repo config from this browser. Nothing in GitHub is affected.
          </p>
          <button
            onClick={onDisconnect}
            className="bg-trading-red bg-opacity-20 text-trading-red font-bold py-2 px-6 rounded border border-trading-red border-opacity-50 hover:bg-opacity-30 transition"
          >
            Disconnect
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { githubAPI } from '../utils/github';

interface SettingsProps {
  configure: (token: string, owner: string, repo: string, branch: string) => void;
}

export function Settings({ configure }: SettingsProps) {
  const existing = githubAPI.getConfig();
  const [token, setToken] = useState(existing?.token ?? '');
  const [owner, setOwner] = useState(existing?.owner ?? 'joshuachoy');
  const [repo, setRepo] = useState(existing?.repo ?? 'trading-journal');
  const [branch, setBranch] = useState(existing?.branch ?? 'main');
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!token || !owner || !repo || !branch) {
      setError('All fields are required');
      return;
    }
    setError('');
    configure(token, owner, repo, branch);
  };

  return (
    <div className="min-h-screen bg-trading-darker p-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-trading-green mb-2">Connect to GitHub</h1>
        <p className="text-sm text-gray-400 mb-8">
          Your journal reads and writes directly to a GitHub repo — every entry becomes a commit.
        </p>

        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6 space-y-6">
          <div>
            <label className="block text-sm text-trading-green mb-2">GitHub Personal Access Token</label>
            <input
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="ghp_..."
              className="w-full bg-trading-darker border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
            />
            <p className="text-xs text-gray-400 mt-2">
              Create one at{' '}
              <a href="https://github.com/settings/tokens" target="_blank" rel="noopener noreferrer" className="text-trading-green hover:underline">
                github.com/settings/tokens
              </a>{' '}
              with repo scope. Stored only in this browser's local storage.
            </p>
          </div>

          <div>
            <label className="block text-sm text-trading-green mb-2">Repository Owner</label>
            <input
              type="text"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              placeholder="your-username"
              className="w-full bg-trading-darker border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
            />
          </div>

          <div>
            <label className="block text-sm text-trading-green mb-2">Repository Name</label>
            <input
              type="text"
              value={repo}
              onChange={(e) => setRepo(e.target.value)}
              placeholder="trading-journal"
              className="w-full bg-trading-darker border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
            />
          </div>

          <div>
            <label className="block text-sm text-trading-green mb-2">Branch</label>
            <input
              type="text"
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              placeholder="main"
              className="w-full bg-trading-darker border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
            />
          </div>

          {error && (
            <div className="bg-red-900 bg-opacity-20 border border-trading-red rounded p-3">
              <p className="text-trading-red text-sm">{error}</p>
            </div>
          )}

          <button
            onClick={handleSave}
            className="w-full bg-trading-green text-trading-darker font-bold py-2 rounded hover:bg-opacity-80 transition"
          >
            Connect & Save
          </button>
        </div>
      </div>
    </div>
  );
}

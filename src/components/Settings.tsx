import { useState, useEffect } from 'react';
import { githubAPI } from '../utils/github';

interface SettingsProps {
  onConfigured: () => void;
}

export function Settings({ onConfigured }: SettingsProps) {
  const [token, setToken] = useState('');
  const [owner, setOwner] = useState('');
  const [repo, setRepo] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    const config = githubAPI.getConfig();
    if (config) {
      setOwner(config.owner);
      setRepo(config.repo);
      setToken(config.token);
    }
  }, []);

  const handleTestConnection = async () => {
    try {
      setTesting(true);
      setError('');
      setSuccess('');

      githubAPI.setConfig(token, owner, repo);
      
      // Try to read the config file to verify access
      const config = await githubAPI.readJSON('data/config.json');
      
      if (config) {
        setSuccess('✓ Successfully connected to GitHub repo!');
        onConfigured();
      } else {
        setError('Connected but data/config.json not found. Make sure your repo is set up correctly.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect');
    } finally {
      setTesting(false);
    }
  };

  const handleSave = () => {
    if (!token || !owner || !repo) {
      setError('All fields are required');
      return;
    }
    handleTestConnection();
  };

  return (
    <div className="min-h-screen bg-trading-darker p-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-trading-green mb-8">Settings</h1>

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
              Create a token at <a href="https://github.com/settings/tokens" target="_blank" rel="noopener noreferrer" className="text-trading-green hover:underline">github.com/settings/tokens</a> with repo scope
            </p>
          </div>

          <div>
            <label className="block text-sm text-trading-green mb-2">GitHub Username</label>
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
              placeholder="trading-journal-data"
              className="w-full bg-trading-darker border border-trading-gray rounded px-3 py-2 text-white focus:outline-none focus:border-trading-green"
            />
            <p className="text-xs text-gray-400 mt-2">
              Must be a private repo with the data structure initialized
            </p>
          </div>

          {error && (
            <div className="bg-red-900 bg-opacity-20 border border-trading-red rounded p-3">
              <p className="text-trading-red text-sm">{error}</p>
            </div>
          )}

          {success && (
            <div className="bg-green-900 bg-opacity-20 border border-trading-green rounded p-3">
              <p className="text-trading-green text-sm">{success}</p>
            </div>
          )}

          <button
            onClick={handleSave}
            disabled={testing}
            className="w-full bg-trading-green text-trading-darker font-bold py-2 rounded hover:bg-opacity-80 disabled:opacity-50 transition"
          >
            {testing ? 'Testing...' : 'Connect & Save'}
          </button>

          <div className="text-xs text-gray-400 space-y-2 pt-4 border-t border-trading-gray">
            <p><strong>Setup Instructions:</strong></p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Create a private GitHub repo</li>
              <li>Create these folders: data/sessions/</li>
              <li>Add seed files: data/config.json, data/insights.json, data/macro.json</li>
              <li>Create a Personal Access Token with 'repo' scope</li>
              <li>Enter your details above</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

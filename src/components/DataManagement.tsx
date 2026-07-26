import { useRef, useState } from 'react';

interface DataManagementProps {
  onExport: () => void;
  onImport: (file: File) => Promise<void>;
  onReset: () => void;
  sessionCount: number;
}

export function DataManagement({ onExport, onImport, onReset, sessionCount }: DataManagementProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [importSuccess, setImportSuccess] = useState('');

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await onImport(file);
      setImportSuccess('Data imported successfully!');
      setTimeout(() => setImportSuccess(''), 3000);
    }
  };

  const handleReset = () => {
    onReset();
    setShowResetConfirm(false);
  };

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
              <span className="text-gray-400">Storage:</span>{' '}
              <span className="font-mono text-trading-green">Browser Local Storage</span>
            </p>
            <p className="text-xs text-gray-400 mt-3">
              All data is stored locally in your browser. It persists between sessions but is specific to this device and browser.
            </p>
          </div>
        </div>

        {/* Export */}
        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
          <h2 className="text-xl font-bold text-trading-green mb-4">Export Data</h2>
          <p className="text-gray-400 text-sm mb-4">
            Download all your journal data as a JSON file. Use this for backups or to transfer data between devices.
          </p>
          <button
            onClick={onExport}
            className="bg-trading-green text-trading-darker font-bold py-2 px-6 rounded hover:bg-opacity-80 transition"
          >
            Export All Data
          </button>
        </div>

        {/* Import */}
        <div className="bg-trading-dark border border-trading-gray rounded-lg p-6">
          <h2 className="text-xl font-bold text-trading-green mb-4">Import Data</h2>
          <p className="text-gray-400 text-sm mb-4">
            Import a previously exported JSON backup. This will replace all current data.
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-trading-gray text-white font-bold py-2 px-6 rounded hover:bg-opacity-80 transition"
          >
            Import from File
          </button>
          {importSuccess && (
            <p className="text-trading-green text-sm mt-3">{importSuccess}</p>
          )}
        </div>

        {/* Reset */}
        <div className="bg-trading-dark border border-trading-red border-opacity-30 rounded-lg p-6">
          <h2 className="text-xl font-bold text-trading-red mb-4">Reset Data</h2>
          <p className="text-gray-400 text-sm mb-4">
            Reset all data back to the original 30 seed sessions. This cannot be undone.
          </p>
          {!showResetConfirm ? (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="bg-trading-red bg-opacity-20 text-trading-red font-bold py-2 px-6 rounded border border-trading-red border-opacity-50 hover:bg-opacity-30 transition"
            >
              Reset to Defaults
            </button>
          ) : (
            <div className="space-y-3">
              <p className="text-trading-red text-sm font-bold">Are you sure? This will delete all your data.</p>
              <div className="flex gap-3">
                <button
                  onClick={handleReset}
                  className="bg-trading-red text-white font-bold py-2 px-6 rounded hover:bg-opacity-80 transition"
                >
                  Yes, Reset
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="bg-trading-gray text-white font-bold py-2 px-6 rounded hover:bg-opacity-80 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

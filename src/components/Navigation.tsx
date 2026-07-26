

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: any) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'new-entry', label: 'New Entry', icon: '✍️' },
    { id: 'sessions', label: 'Sessions', icon: '📋' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'patterns', label: 'Patterns', icon: '🔍' },
    { id: 'insights', label: 'Insights', icon: '💡' },
    { id: 'macro', label: 'Macro', icon: '🌍' },
    { id: 'reflections', label: 'Reflections', icon: '🤔' },
    { id: 'data', label: 'Data', icon: '💾' },
  ];

  return (
    <nav className="w-64 bg-trading-dark border-r border-trading-gray flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-trading-gray">
        <h1 className="text-2xl font-bold text-trading-green">TJ Pro</h1>
        <p className="text-xs text-gray-400 mt-1">Trading Journal</p>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full text-left px-4 py-3 rounded transition ${
              currentPage === item.id
                ? 'bg-trading-green text-trading-darker font-bold'
                : 'text-gray-300 hover:bg-trading-gray hover:text-trading-green'
            }`}
          >
            <span className="mr-2">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-trading-gray text-xs text-gray-400">
        <p>v2.0.0 — Local Storage</p>
        <p className="mt-2">Data stored in your browser</p>
      </div>
    </nav>
  );
}

import React from 'react';

interface NavigationProps {
  activeView: 'yearly' | 'monthly' | 'weekly' | 'daily' | 'dashboard';
  onViewChange: (view: 'yearly' | 'monthly' | 'weekly' | 'daily' | 'dashboard') => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeView, onViewChange }) => {
  const views = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'yearly', label: 'Yearly', icon: '📅' },
    { id: 'monthly', label: 'Monthly', icon: '📆' },
    { id: 'weekly', label: 'Weekly', icon: '📋' },
    { id: 'daily', label: 'Daily', icon: '✅' }
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex space-x-8">
          {views.map((view) => (
            <button
              key={view.id}
              onClick={() => onViewChange(view.id as any)}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeView === view.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="mr-2">{view.icon}</span>
              {view.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

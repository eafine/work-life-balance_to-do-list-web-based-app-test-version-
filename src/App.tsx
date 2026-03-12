import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import TodoList from './components/TodoList';

function App() {
  const [activeView, setActiveView] = useState<'yearly' | 'monthly' | 'weekly' | 'daily' | 'dashboard'>('dashboard');

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'yearly':
        return <TodoList timeCategory="yearly" />;
      case 'monthly':
        return <TodoList timeCategory="monthly" />;
      case 'weekly':
        return <TodoList timeCategory="weekly" />;
      case 'daily':
        return <TodoList timeCategory="daily" />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Todo App</h1>
          <p className="text-sm text-gray-600">Plan your life across time and categories</p>
        </div>
      </header>

      <Navigation activeView={activeView} onViewChange={setActiveView} />

      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;

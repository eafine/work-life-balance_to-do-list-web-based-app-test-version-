import React from 'react';
import { useTodoStore } from '../stores/todoStore';
import { TaskCategory } from '../types';
import { getCategoryConfig } from '../utils/categoryUtils';

const Dashboard: React.FC = () => {
  const { todos, plans } = useTodoStore();

  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const completionRate = totalTodos > 0 ? (completedTodos / totalTodos) * 100 : 0;

  const categoryStats = Object.values(TaskCategory).map(category => {
    const categoryTodos = todos.filter(todo => todo.taskCategory === category);
    const completed = categoryTodos.filter(todo => todo.completed).length;
    const config = getCategoryConfig(category);
    
    return {
      category,
      name: config.name,
      icon: config.icon,
      color: config.color,
      total: categoryTodos.length,
      completed,
      percentage: categoryTodos.length > 0 ? (completed / categoryTodos.length) * 100 : 0
    };
  }).filter(stat => stat.total > 0);

  const timeCategoryStats = [
    { type: 'yearly', label: 'Yearly', todos: todos.filter(t => t.timeCategory === 'yearly') },
    { type: 'monthly', label: 'Monthly', todos: todos.filter(t => t.timeCategory === 'monthly') },
    { type: 'weekly', label: 'Weekly', todos: todos.filter(t => t.timeCategory === 'weekly') },
    { type: 'daily', label: 'Daily', todos: todos.filter(t => t.timeCategory === 'daily') }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Tasks</h3>
          <p className="text-3xl font-bold text-blue-600">{totalTodos}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Completed</h3>
          <p className="text-3xl font-bold text-green-600">{completedTodos}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Completion Rate</h3>
          <p className="text-3xl font-bold text-purple-600">{completionRate.toFixed(1)}%</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tasks by Category</h3>
        <div className="space-y-3">
          {categoryStats.map((stat) => (
            <div key={stat.category} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{stat.icon}</span>
                <div>
                  <p className="font-medium text-gray-900">{stat.name}</p>
                  <p className="text-sm text-gray-500">{stat.completed}/{stat.total} completed</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all duration-300"
                    style={{ 
                      width: `${stat.percentage}%`,
                      backgroundColor: stat.color
                    }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-600 w-12 text-right">
                  {stat.percentage.toFixed(0)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tasks by Time Period</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {timeCategoryStats.map((stat) => (
            <div key={stat.type} className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-900">{stat.todos.length}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

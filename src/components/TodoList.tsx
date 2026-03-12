import React, { useState } from 'react';
import { TaskCategory } from '../types';
import { useTodoStore } from '../stores/todoStore';
import TodoItem from './TodoItem';
import { getCategoryOptions } from '../utils/categoryUtils';

interface TodoListProps {
  timeCategory?: 'yearly' | 'monthly' | 'weekly' | 'daily';
  taskCategory?: TaskCategory;
  filterCompleted?: 'all' | 'completed' | 'pending';
}

const TodoList: React.FC<TodoListProps> = ({
  timeCategory,
  taskCategory,
  filterCompleted = 'all'
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTodo, setNewTodo] = useState({
    title: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    taskCategory: TaskCategory.OTHER,
    timeCategory: timeCategory || 'daily',
    tags: ''
  });

  const { todos, addTodo } = useTodoStore();

  const filteredTodos = todos.filter(todo => {
    if (timeCategory && todo.timeCategory !== timeCategory) return false;
    if (taskCategory && todo.taskCategory !== taskCategory) return false;
    if (filterCompleted === 'completed' && !todo.completed) return false;
    if (filterCompleted === 'pending' && todo.completed) return false;
    return true;
  });

  const handleAddTodo = () => {
    if (!newTodo.title.trim()) return;

    addTodo({
      ...newTodo,
      completed: false,
      subtasks: [],
      tags: newTodo.tags.split(',').map(tag => tag.trim()).filter(Boolean)
    });

    setNewTodo({
      title: '',
      description: '',
      priority: 'medium',
      taskCategory: TaskCategory.OTHER,
      timeCategory: timeCategory || 'daily',
      tags: ''
    });
    setShowAddForm(false);
  };

  const categoryOptions = getCategoryOptions();

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">
          Tasks ({filteredTodos.length})
        </h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          + Add Task
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Task</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title *
              </label>
              <input
                type="text"
                value={newTodo.title}
                onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter task title..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={newTodo.description}
                onChange={(e) => setNewTodo({ ...newTodo, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Enter task description..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  value={newTodo.taskCategory}
                  onChange={(e) => setNewTodo({ ...newTodo, taskCategory: e.target.value as TaskCategory })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categoryOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.icon} {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Priority
                </label>
                <select
                  value={newTodo.priority}
                  onChange={(e) => setNewTodo({ ...newTodo, priority: e.target.value as 'low' | 'medium' | 'high' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Time Category
                </label>
                <select
                  value={newTodo.timeCategory}
                  onChange={(e) => setNewTodo({ ...newTodo, timeCategory: e.target.value as 'yearly' | 'monthly' | 'weekly' | 'daily' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                value={newTodo.tags}
                onChange={(e) => setNewTodo({ ...newTodo, tags: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="tag1, tag2, tag3..."
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTodo}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Add Task
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {filteredTodos.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-500">No tasks found</p>
            <p className="text-sm text-gray-400 mt-1">Add your first task to get started</p>
          </div>
        ) : (
          filteredTodos.map(todo => (
            <TodoItem key={todo.id} todo={todo} />
          ))
        )}
      </div>
    </div>
  );
};

export default TodoList;

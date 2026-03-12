import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Todo, Plan, TaskCategory } from '../types';

interface TodoStore {
  todos: Todo[];
  plans: Plan[];
  
  // Todo actions
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt'>) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  
  // Plan actions
  addPlan: (plan: Omit<Plan, 'id' | 'categoryBreakdown'>) => void;
  updatePlan: (id: string, updates: Partial<Plan>) => void;
  deletePlan: (id: string) => void;
  
  // Utility actions
  getTodosByCategory: (category: TaskCategory) => Todo[];
  getTodosByTimeCategory: (timeCategory: 'yearly' | 'monthly' | 'weekly' | 'daily') => Todo[];
  getPlanByPeriod: (period: string) => Plan | undefined;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

const calculateCategoryBreakdown = (todos: Todo[]) => {
  const breakdown = {} as Plan['categoryBreakdown'];
  
  Object.values(TaskCategory).forEach(category => {
    const categoryTodos = todos.filter(todo => todo.taskCategory === category);
    const completed = categoryTodos.filter(todo => todo.completed).length;
    
    breakdown[category] = {
      total: categoryTodos.length,
      completed,
      percentage: categoryTodos.length > 0 ? (completed / categoryTodos.length) * 100 : 0
    };
  });
  
  return breakdown;
};

export const useTodoStore = create<TodoStore>()(
  persist(
    (set, get) => ({
      todos: [],
      plans: [],
      
      addTodo: (todoData) => {
        const todo: Todo = {
          ...todoData,
          id: generateId(),
          createdAt: new Date(),
          subtasks: []
        };
        
        set(state => ({ todos: [...state.todos, todo] }));
      },
      
      updateTodo: (id, updates) => {
        set(state => ({
          todos: state.todos.map(todo =>
            todo.id === id ? { ...todo, ...updates } : todo
          )
        }));
      },
      
      deleteTodo: (id) => {
        set(state => ({
          todos: state.todos.filter(todo => todo.id !== id)
        }));
      },
      
      toggleTodo: (id) => {
        set(state => ({
          todos: state.todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          )
        }));
      },
      
      addPlan: (planData) => {
        const plan: Plan = {
          ...planData,
          id: generateId(),
          categoryBreakdown: calculateCategoryBreakdown(planData.todos)
        };
        
        set(state => ({ plans: [...state.plans, plan] }));
      },
      
      updatePlan: (id, updates) => {
        set(state => ({
          plans: state.plans.map(plan => {
            if (plan.id === id) {
              const updatedPlan = { ...plan, ...updates };
              if (updates.todos) {
                updatedPlan.categoryBreakdown = calculateCategoryBreakdown(updates.todos);
              }
              return updatedPlan;
            }
            return plan;
          })
        }));
      },
      
      deletePlan: (id) => {
        set(state => ({
          plans: state.plans.filter(plan => plan.id !== id)
        }));
      },
      
      getTodosByCategory: (category) => {
        return get().todos.filter(todo => todo.taskCategory === category);
      },
      
      getTodosByTimeCategory: (timeCategory) => {
        return get().todos.filter(todo => todo.timeCategory === timeCategory);
      },
      
      getPlanByPeriod: (period) => {
        return get().plans.find(plan => plan.period === period);
      }
    }),
    {
      name: 'todo-storage'
    }
  )
);

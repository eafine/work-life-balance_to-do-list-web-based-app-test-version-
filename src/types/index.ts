export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  dueDate?: Date;
  tags: string[];
  timeCategory: 'yearly' | 'monthly' | 'weekly' | 'daily';
  taskCategory: TaskCategory;
  parentPlanId?: string; // Links to higher-level plans
  subtasks: Todo[];
}

export enum TaskCategory {
  LEARNING = 'learning',
  WORK = 'work',
  PERSONAL = 'personal',
  HEALTH = 'health',
  FINANCE = 'finance',
  RELATIONSHIPS = 'relationships',
  HOBBIES = 'hobbies',
  HOME = 'home',
  SPIRITUAL = 'spiritual',
  CAREER = 'career',
  OTHER = 'other'
}

export interface Plan {
  id: string;
  type: 'yearly' | 'monthly' | 'weekly' | 'daily';
  period: string; // "2024", "2024-03", "2024-W12", "2024-03-15"
  todos: Todo[];
  goals: string[];
  notes: string;
  categoryBreakdown: {
    [key in TaskCategory]: {
      total: number;
      completed: number;
      percentage: number;
    };
  };
}

export interface CategoryConfig {
  name: string;
  color: string;
  icon: string;
  description: string;
  defaultGoals: string[];
}

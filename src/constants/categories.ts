import { CategoryConfig, TaskCategory } from '../types';

export const DEFAULT_CATEGORIES: CategoryConfig[] = [
  {
    name: 'Learning',
    color: '#3B82F6',
    icon: '📚',
    description: 'Educational goals, courses, reading, skill development',
    defaultGoals: ['Complete online course', 'Read 12 books', 'Learn new programming language']
  },
  {
    name: 'Work',
    color: '#10B981',
    icon: '💼',
    description: 'Career-related tasks, projects, professional development',
    defaultGoals: ['Complete major project', 'Get certification', 'Improve productivity']
  },
  {
    name: 'Personal',
    color: '#8B5CF6',
    icon: '👤',
    description: 'Personal growth, self-improvement, reflection',
    defaultGoals: ['Daily meditation', 'Journal regularly', 'Build confidence']
  },
  {
    name: 'Health',
    color: '#EF4444',
    icon: '🏃',
    description: 'Physical fitness, nutrition, mental wellness',
    defaultGoals: ['Exercise 3x per week', 'Sleep 8 hours', 'Healthy meal prep']
  },
  {
    name: 'Finance',
    color: '#F59E0B',
    icon: '💰',
    description: 'Budgeting, savings, investments, financial goals',
    defaultGoals: ['Save 20% income', 'Create emergency fund', 'Reduce debt']
  },
  {
    name: 'Relationships',
    color: '#EC4899',
    icon: '❤️',
    description: 'Family, friends, social connections, networking',
    defaultGoals: ['Weekly family calls', 'Meet new people', 'Maintain friendships']
  },
  {
    name: 'Hobbies',
    color: '#06B6D4',
    icon: '🎨',
    description: 'Creative pursuits, leisure activities, fun projects',
    defaultGoals: ['Practice instrument', 'Create art', 'Learn new craft']
  },
  {
    name: 'Home',
    color: '#84CC16',
    icon: '🏠',
    description: 'Household management, organization, maintenance',
    defaultGoals: ['Declutter monthly', 'Home improvements', 'Garden maintenance']
  },
  {
    name: 'Spiritual',
    color: '#6366F1',
    icon: '🧘',
    description: 'Mindfulness, purpose, values, spiritual practices',
    defaultGoals: ['Daily meditation', 'Volunteer work', 'Practice gratitude']
  },
  {
    name: 'Career',
    color: '#14B8A6',
    icon: '📈',
    description: 'Long-term career planning, advancement, networking',
    defaultGoals: ['Update resume', 'Network monthly', 'Career coaching']
  },
  {
    name: 'Other',
    color: '#6B7280',
    icon: '📌',
    description: 'Miscellaneous tasks that don\'t fit other categories',
    defaultGoals: ['Organize digital files', 'Plan vacation', 'Life admin']
  }
];

export const CATEGORY_MAP: Record<TaskCategory, CategoryConfig> = DEFAULT_CATEGORIES.reduce((acc, category) => {
  const key = category.name.toLowerCase() as TaskCategory;
  acc[key] = category;
  return acc;
}, {} as Record<TaskCategory, CategoryConfig>);

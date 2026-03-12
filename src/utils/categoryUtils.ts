import { TaskCategory } from '../types';
import { CATEGORY_MAP } from '../constants/categories';

export const getCategoryConfig = (category: TaskCategory) => {
  return CATEGORY_MAP[category];
};

export const getCategoryColor = (category: TaskCategory) => {
  return getCategoryConfig(category)?.color || '#6B7280';
};

export const getCategoryIcon = (category: TaskCategory) => {
  return getCategoryConfig(category)?.icon || '📌';
};

export const getCategoryName = (category: TaskCategory) => {
  return getCategoryConfig(category)?.name || 'Other';
};

export const getAllCategories = () => {
  return Object.values(TaskCategory);
};

export const getCategoryOptions = () => {
  return getAllCategories().map(category => ({
    value: category,
    label: getCategoryName(category),
    color: getCategoryColor(category),
    icon: getCategoryIcon(category)
  }));
};

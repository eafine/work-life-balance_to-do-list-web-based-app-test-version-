import { format, startOfWeek, startOfMonth, startOfYear, parseISO } from 'date-fns';

export const getCurrentPeriod = (type: 'yearly' | 'monthly' | 'weekly' | 'daily'): string => {
  const now = new Date();
  
  switch (type) {
    case 'yearly':
      return format(now, 'yyyy');
    case 'monthly':
      return format(now, 'yyyy-MM');
    case 'weekly':
      const weekStart = startOfWeek(now, { weekStartsOn: 1 });
      return format(weekStart, 'yyyy-\'W\'ww');
    case 'daily':
      return format(now, 'yyyy-MM-dd');
    default:
      return format(now, 'yyyy-MM-dd');
  }
};

export const getPeriodStart = (period: string, type: 'yearly' | 'monthly' | 'weekly' | 'daily'): Date => {
  switch (type) {
    case 'yearly':
      return new Date(`${period}-01-01`);
    case 'monthly':
      return parseISO(`${period}-01`);
    case 'weekly':
      // Extract year and week number from format "2024-W12"
      const [year, weekStr] = period.split('-W');
      const week = parseInt(weekStr);
      const yearStart = startOfYear(new Date(`${year}-01-01`));
      const weekStart = startOfWeek(yearStart, { weekStartsOn: 1 });
      return new Date(weekStart.getTime() + (week - 1) * 7 * 24 * 60 * 60 * 1000);
    case 'daily':
      return parseISO(period);
    default:
      return new Date();
  }
};

export const formatPeriodDisplay = (period: string, type: 'yearly' | 'monthly' | 'weekly' | 'daily'): string => {
  const date = getPeriodStart(period, type);
  
  switch (type) {
    case 'yearly':
      return format(date, 'yyyy');
    case 'monthly':
      return format(date, 'MMMM yyyy');
    case 'weekly':
      return `Week ${format(date, 'w')}, ${format(date, 'yyyy')}`;
    case 'daily':
      return format(date, 'MMMM d, yyyy');
    default:
      return period;
  }
};

export const getPreviousPeriod = (period: string, type: 'yearly' | 'monthly' | 'weekly' | 'daily'): string => {
  const date = getPeriodStart(period, type);
  
  switch (type) {
    case 'yearly':
      return format(new Date(date.getFullYear() - 1, 0, 1), 'yyyy');
    case 'monthly':
      return format(new Date(date.getFullYear(), date.getMonth() - 1, 1), 'yyyy-MM');
    case 'weekly':
      return format(new Date(date.getTime() - 7 * 24 * 60 * 60 * 1000), 'yyyy-\'W\'ww');
    case 'daily':
      return format(new Date(date.getTime() - 24 * 60 * 60 * 1000), 'yyyy-MM-dd');
    default:
      return period;
  }
};

export const getNextPeriod = (period: string, type: 'yearly' | 'monthly' | 'weekly' | 'daily'): string => {
  const date = getPeriodStart(period, type);
  
  switch (type) {
    case 'yearly':
      return format(new Date(date.getFullYear() + 1, 0, 1), 'yyyy');
    case 'monthly':
      return format(new Date(date.getFullYear(), date.getMonth() + 1, 1), 'yyyy-MM');
    case 'weekly':
      return format(new Date(date.getTime() + 7 * 24 * 60 * 60 * 1000), 'yyyy-\'W\'ww');
    case 'daily':
      return format(new Date(date.getTime() + 24 * 60 * 60 * 1000), 'yyyy-MM-dd');
    default:
      return period;
  }
};

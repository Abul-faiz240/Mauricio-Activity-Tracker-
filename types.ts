
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  location: string;
  avatar: string;
  bio?: string;
  phone?: string;
  joinedDate?: string;
}

export interface Metric {
  label: string;
  value: string | number;
  trend?: number;
  trendLabel?: string;
  status?: 'stable' | 'warning' | 'positive' | 'negative';
}

export interface SalesRep {
  id: string;
  name: string;
  calls: number;
  revenue: number;
  avatar: string;
  initials: string;
}

export type ViewType = 'home' | 'dashboard' | 'reports' | 'members' | 'settings' | 'signin' | 'rep';

export interface NavItem {
  id: ViewType;
  label: string;
  icon: string;
}

export type CalendarMode = 'day' | 'week' | 'month' | 'range';

export interface DateRange {
  start: Date;
  end: Date;
  mode: CalendarMode;
}

export interface FilterConfig {
  visibleRows: string[];
  visibleCols: string[];
}

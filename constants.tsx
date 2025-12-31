
import { NavItem, Metric, SalesRep, User } from './types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'dashboard', label: 'KPI Dashboard', icon: 'chat_bubble_outline' },
  { id: 'reports', label: 'Reports', icon: 'bar_chart' },
  { id: 'members', label: 'Members', icon: 'people' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export const TEAM_REPS = [
  { name: 'Rep 1', color: 'bg-blue-500' },
  { name: 'Rep 2', color: 'bg-green-500' },
  { name: 'Rep 3', color: 'bg-purple-500' },
  { name: 'Rep 4', color: 'bg-orange-500' },
  { name: 'Rep 5', color: 'bg-red-500' },
  { name: 'Rep 6', color: 'bg-indigo-500' },
  { name: 'Rep 7', color: 'bg-teal-500' },
];

export const KPI_METRICS = [
  'Talk time (hh:mm)', 'Dials', 'Answers', "Convo's", 'Pick-up Rate (%)', 'Quality (%)', 
  'Qualiy to Set (%)', 'Dials per Set', 'Triages Scheduled', 'Triages Taken', 
  'Inbound Show Rate (%)', 'Inbound Taken to Set Rate (%)', 'Sets (Outbound)', 
  'Sets (Inbound)', 'Total Sets', 'Sets Scheduled For Today', 'No Shows from Today\'s Sets',
  'Sets Taken from Today', 'Show Rate (%)', 'Set > Close [OB] (%)', 'Set > Close [IB] (%)',
  'Set > Close [Total] (%)', 'Closed Sets', 'Cash Collected ($)', 'Total Revenue ($)',
  'Closed Sets (Inbound)', 'UF-Cash [IB] ($)', 'Revenue [IB] ($)', 'Closed Sets (Outbound)',
  'UF-Cash [OB] ($)', 'Revenue [OB] ($)', 'Cash per Set ($)', 'Revenue per Set ($)'
];

export const REP_METRICS = [
  'Talk time (hh:mm)',
  'Dials',
  'Answers',
  "Quality Convo's",
  'Sets (Outbound)',
  'Triages Scheduled',
  'Triages Taken',
  'Sets (Inbound)',
  'Sets Scheduled For Today',
  'No Shows from Today’s Sets',
  'Sets Taken from Today',
  'Closed Sets (Outbound)',
  'UF-Cash [OB] ($)',
  'Closed Sets (Inbound)',
  'UF-Cash [IB] ($)'
];

export const DASHBOARD_METRICS: Metric[] = [
  { label: 'Total Deal Closed', value: 45, trend: 12 },
  { label: 'Total Revenue', value: '$21,450', trend: 5 },
  { label: 'Qualified Calls', value: 82, trend: -2 },
  { label: 'Closing Rate', value: '24%', trend: 8 },
  { label: 'Avg Heat Rating', value: 7.8, trend: 1 },
  { label: 'Last Deal Date', value: 'Oct 24', trendLabel: 'Today' },
  { label: 'Team Metric', value: '15%', trendLabel: 'Stable' },
  { label: 'Total Sets', value: 128, trend: 3 },
];

export interface ExtendedSalesRep extends SalesRep {
  role: string;
  email: string;
  phone: string;
}

export const BEST_REPS: ExtendedSalesRep[] = [
  { id: '1', name: 'Sarah Miller', calls: 42, revenue: 48200, avatar: 'https://picsum.photos/id/64/40/40', initials: 'SM', role: 'Account Manager', email: 'sarah.m@mauriciosetters.com', phone: '+1 (555) 0198-765' },
  { id: '2', name: 'David Lee', calls: 38, revenue: 36500, avatar: 'https://picsum.photos/id/65/40/40', initials: 'DL', role: 'Senior Sales', email: 'david.l@mauriciosetters.com', phone: '+1 (555) 0174-185' },
  { id: '3', name: 'John Doe', calls: 31, revenue: 31200, avatar: 'https://picsum.photos/id/66/40/40', initials: 'JD', role: 'Sales Executive', email: 'john.doe@mauriciosetters.com', phone: '+1 (555) 0123-456' },
  { id: '4', name: 'Jessica Moon', calls: 28, revenue: 28400, avatar: 'https://picsum.photos/id/67/40/40', initials: 'JM', role: 'Lead Generator', email: 'jessica.m@mauriciosetters.com', phone: '+1 (555) 0147-852' },
  { id: '5', name: 'Tom Harris', calls: 25, revenue: 22100, avatar: 'https://picsum.photos/id/68/40/40', initials: 'TH', role: 'Sales Rep', email: 'tom.h@mauriciosetters.com', phone: '+1 (555) 0147-258' },
  { id: '6', name: 'Emily Rose', calls: 20, revenue: 18900, avatar: 'https://picsum.photos/id/69/40/40', initials: 'ER', role: 'Lead Generator', email: 'emily.r@mauriciosetters.com', phone: '+1 (555) 0136-925' },
];

export const CURRENT_USER: User = {
  id: 'mike_s',
  name: 'Mike S.',
  email: 'mike.smith@mauriciosetters.com',
  role: 'Administrator',
  location: 'Poland',
  avatar: 'https://i.pravatar.cc/150?u=mike_s',
  bio: 'Passionate sales leader with over 10 years of experience in high-growth startups.',
  phone: '+48 123 456 789',
  joinedDate: 'Oct 24, 2023'
};

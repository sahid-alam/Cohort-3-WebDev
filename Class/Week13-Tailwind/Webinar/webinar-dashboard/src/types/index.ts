export interface Webinar {
  id: string;
  title: string;
  time: string;
  status: 'Live' | 'Upcoming';
  type: 'live' | 'upcoming';
  duration?: string;
  attendees?: number;
}

export interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    location: string;
    avatar: string;
}

export interface SidebarItem {
    id: string;
    label: string;
    icon: React.ComponentType<any>;
    count?: number;
    badge?: string
}

export interface DashboardState {
  activeMenuItem: string;
  currentDate: Date;
  isSidebarOpen: boolean;
  webinars: Webinar[];
  user: User;
}
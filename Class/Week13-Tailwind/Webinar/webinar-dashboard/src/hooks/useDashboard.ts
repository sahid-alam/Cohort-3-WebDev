import { useState, useCallback } from 'react';
import type { Webinar, User } from '../types';

export const useSidebar = (initialState: boolean = true) => {
  const [isOpen, setIsOpen] = useState(initialState);
  
  const toggle = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);
  
  const open = useCallback(() => {
    setIsOpen(true);
  }, []);
  
  const close = useCallback(() => {
    setIsOpen(false);
  }, []);
  
  return { isOpen, toggle, open, close };
};

export const useDateNavigation = (initialDate: Date = new Date()) => {
  const [currentDate, setCurrentDate] = useState(initialDate);
  
  const navigateToDate = useCallback((date: Date) => {
    setCurrentDate(date);
  }, []);
  
  const navigateDays = useCallback((days: number) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setDate(prev.getDate() + days);
      return newDate;
    });
  }, []);
  
  const goToToday = useCallback(() => {
    setCurrentDate(new Date());
  }, []);
  
  return {
    currentDate,
    navigateToDate,
    navigateDays,
    goToToday
  };
};

export const useActiveMenuItem = (initialItem: string = 'home') => {
  const [activeItem, setActiveItem] = useState(initialItem);
  
  const setActive = useCallback((itemId: string) => {
    setActiveItem(itemId);
  }, []);
  
  return { activeItem, setActive };
};

// Mock data hooks (replace with real API calls later)
export const useWebinars = () => {
  const [webinars] = useState<Webinar[]>([
    { 
      id: '1', 
      title: 'UX Webinar', 
      time: '11:30 AM', 
      status: 'Live', 
      type: 'live',
      attendees: 45
    },
    { 
      id: '2', 
      title: 'My first Webinar', 
      time: '11:30 AM', 
      status: 'Upcoming', 
      type: 'upcoming',
      attendees: 12
    },
    { 
      id: '3', 
      title: 'Important Webinar', 
      time: '11:30 AM', 
      status: 'Upcoming', 
      type: 'upcoming',
      attendees: 8
    },
    { 
      id: '4', 
      title: 'Webinar 1', 
      time: '11:30 AM', 
      status: 'Upcoming', 
      type: 'upcoming',
      attendees: 23
    },
  ]);
  
  return { webinars };
};

export const useUser = () => {
  const [user] = useState<User>({
    id: '1',
    name: 'Prabhleen Kaur',
    email: 'prabhleen@gmail.com',
    phone: '9899999882',
    location: 'Delhi, India',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332133c?w=400&h=400&fit=crop&crop=face'
  });
  
  return { user };
};
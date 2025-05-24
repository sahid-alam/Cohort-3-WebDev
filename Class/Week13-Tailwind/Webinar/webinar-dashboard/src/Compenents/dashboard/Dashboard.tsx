import React, { useEffect } from 'react';
import Sidebar from '../Layout/Sidebar';
import Header from '../Layout/Header';
import UserProfile from './UserProfile';
import DateNavigation from './DateNavigation';
import WebinarList from './WebinarList';
import ActionButtons from './ActionButtons';
import { 
  useSidebar, 
  useDateNavigation, 
  useActiveMenuItem, 
  useWebinars, 
  useUser 
} from '../../hooks/useDashboard';

const Dashboard: React.FC = () => {
  const { isOpen: isSidebarOpen, toggle: toggleSidebar, close: closeSidebar } = useSidebar();
  const { currentDate, navigateToDate } = useDateNavigation(new Date(2024, 9, 14)); // October 14, 2024
  const { activeItem, setActive } = useActiveMenuItem();
  const { webinars } = useWebinars();
  const { user } = useUser();

  // Close sidebar on mobile when clicking outside
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) { // lg breakpoint
        // On desktop, ensure sidebar is open
        if (!isSidebarOpen) toggleSidebar();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isSidebarOpen, toggleSidebar]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isSidebarOpen && window.innerWidth < 1024) {
        closeSidebar();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isSidebarOpen, closeSidebar]);

  const handleWebinarClick = (webinar: any) => {
    console.log('Webinar clicked:', webinar);
    // Handle webinar click (join, view details, etc.)
  };

  const handleScheduleWebinar = () => {
    console.log('Schedule webinar clicked');
    // Handle schedule webinar action
  };

  const handleJoinWebinar = () => {
    console.log('Join webinar clicked');
    // Handle join webinar action
  };

  const handleOpenRecordings = () => {
    console.log('Open recordings clicked');
    // Handle open recordings action
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        activeItem={activeItem} 
        onItemClick={setActive}
        isOpen={isSidebarOpen}
      />

      {/* Mobile Sidebar Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-30 p-2 bg-white rounded-lg shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
        aria-label="Toggle sidebar"
      >
        <div className="w-5 h-5 flex flex-col justify-center space-y-1">
          <div className={`w-full h-0.5 bg-gray-600 transition-all duration-200 ${isSidebarOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-full h-0.5 bg-gray-600 transition-all duration-200 ${isSidebarOpen ? 'opacity-0' : ''}`} />
          <div className={`w-full h-0.5 bg-gray-600 transition-all duration-200 ${isSidebarOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </div>
      </button>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-4 lg:p-8">
          {/* Header */}
          <Header userName={user.name.split(' ')[0]} currentDate={currentDate} />

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Left Column - User Profile */}
            <div className="lg:col-span-1 order-2 lg:order-1">
              <UserProfile user={user} />
            </div>

            {/* Middle Column - Webinar Schedule */}
            <div className="lg:col-span-1 order-1 lg:order-2">
              <DateNavigation 
                currentDate={currentDate} 
                onDateChange={navigateToDate} 
              />
              <WebinarList 
                webinars={webinars} 
                onWebinarClick={handleWebinarClick}
              />
            </div>

            {/* Right Column - Action Buttons */}
            <div className="lg:col-span-1 order-3">
              <ActionButtons 
                onScheduleWebinar={handleScheduleWebinar}
                onJoinWebinar={handleJoinWebinar}
                onOpenRecordings={handleOpenRecordings}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
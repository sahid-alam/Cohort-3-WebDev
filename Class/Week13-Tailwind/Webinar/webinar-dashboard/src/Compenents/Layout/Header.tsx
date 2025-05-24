import React from 'react';

interface HeaderProps {
  userName: string;
  currentDate?: Date;
}

const Header: React.FC<HeaderProps> = ({ 
  userName, 
  currentDate = new Date() 
}) => {
  const getGreeting = (): string => {
    const hour = currentDate.getHours();
    
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const formatDateForHeader = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    });
  };

  const getGreetingEmoji = (): string => {
    const hour = currentDate.getHours();
    
    if (hour < 12) return '👋';
    if (hour < 17) return '😊';
    return '🌙';
  };

  return (
    <header className="mb-8">
      {/* Date Display */}
      <div className="text-sm text-gray-600 mb-2 font-medium">
        {formatDateForHeader(currentDate)}
      </div>
      
      {/* Main Greeting */}
      <div className="flex items-center space-x-3">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
          {getGreeting()}, {userName}!
        </h1>
        <span className="text-3xl lg:text-4xl" role="img" aria-label="greeting">
          {getGreetingEmoji()}
        </span>
      </div>
      
      {/* Optional Subtitle */}
      <div className="mt-2 text-gray-600">
        <p className="text-lg">Ready to host some amazing webinars?</p>
      </div>
    </header>
  );
};

export default Header;
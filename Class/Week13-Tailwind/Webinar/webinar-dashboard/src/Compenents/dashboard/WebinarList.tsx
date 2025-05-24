import React from 'react';
import { Video, Users, Clock } from 'lucide-react';
import type { Webinar } from '../../types';

interface WebinarListProps {
  webinars: Webinar[];
  onWebinarClick?: (webinar: Webinar) => void;
}

interface WebinarItemProps {
  webinar: Webinar;
  onClick?: (webinar: Webinar) => void;
}

const WebinarItem: React.FC<WebinarItemProps> = ({ webinar, onClick }) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'Live':
        return {
          bgColor: 'bg-red-100',
          textColor: 'text-red-700',
          borderColor: 'border-red-200',
          icon: <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />,
        };
      case 'Upcoming':
        return {
          bgColor: 'bg-blue-100',
          textColor: 'text-blue-700',
          borderColor: 'border-blue-200',
          icon: <Video className="w-3 h-3" />,
        };
      default:
        return {
          bgColor: 'bg-gray-100',
          textColor: 'text-gray-700',
          borderColor: 'border-gray-200',
          icon: <Clock className="w-3 h-3" />,
        };
    }
  };

  const statusConfig = getStatusConfig(webinar.status);

  return (
    <div 
      className={`
        flex items-center space-x-4 p-4 bg-white rounded-lg border border-gray-200 
        hover:shadow-md hover:border-gray-300 transition-all duration-200
        ${onClick ? 'cursor-pointer' : ''}
      `}
      onClick={() => onClick?.(webinar)}
    >
      {/* Time Display */}
      <div className="text-center flex-shrink-0 min-w-[80px]">
        <div className="text-xl font-semibold text-gray-900">
          {webinar.time}
        </div>
        <div className="text-sm text-gray-500">
          11:30 AM
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 flex items-center space-x-3">
        {/* Status Badge */}
        <div className={`
          px-2 py-1 rounded-full text-xs font-medium 
          flex items-center space-x-1 border
          ${statusConfig.bgColor} ${statusConfig.textColor} ${statusConfig.borderColor}
        `}>
          {statusConfig.icon}
          <span>{webinar.status}</span>
        </div>
        
        {/* Webinar Title */}
        <span className="font-medium text-gray-900 truncate flex-1">
          {webinar.title}
        </span>
        
        {/* Additional Info */}
        {webinar.attendees && (
          <div className="flex items-center space-x-1 text-gray-500 text-sm">
            <Users className="w-4 h-4" />
            <span>{webinar.attendees}</span>
          </div>
        )}
      </div>
    </div>
  );
};

const WebinarList: React.FC<WebinarListProps> = ({ webinars, onWebinarClick }) => {
  if (webinars.length === 0) {
    return (
      <div className="text-center py-12">
        <Video className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No webinars scheduled</h3>
        <p className="text-gray-500">Schedule your first webinar to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {webinars.map((webinar) => (
        <WebinarItem 
          key={webinar.id} 
          webinar={webinar} 
          onClick={onWebinarClick}
        />
      ))}
    </div>
  );
};

export default WebinarList;
import React from 'react';
import { Plus, FolderOpen, Calendar } from 'lucide-react';

interface ActionButtonsProps {
  onScheduleWebinar?: () => void;
  onJoinWebinar?: () => void;
  onOpenRecordings?: () => void;
}

interface ActionButtonProps {
  onClick?: () => void;
  icon: React.ReactNode;
  label: string;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

const ActionButton: React.FC<ActionButtonProps> = ({ 
  onClick, 
  icon, 
  label, 
  variant = 'primary',
  disabled = false 
}) => {
  const baseClasses = `
    w-full font-medium py-3 px-4 rounded-lg transition-all duration-200 
    flex items-center justify-center space-x-2 
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
  `;
  
  const variantClasses = variant === 'primary' 
    ? `
      bg-teal-400 hover:bg-teal-500 active:bg-teal-600
      text-white shadow-sm hover:shadow-md
      focus:ring-teal-500
    `
    : `
      bg-white hover:bg-gray-50 active:bg-gray-100
      text-gray-700 border border-gray-300 hover:border-gray-400
      focus:ring-gray-500
    `;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses}`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
};

const ActionButtons: React.FC<ActionButtonsProps> = ({
  onScheduleWebinar,
  onJoinWebinar,
  onOpenRecordings
}) => {
  return (
    <div className="space-y-4">
      {/* Primary Actions */}
      <div className="space-y-3">
        <ActionButton
          onClick={onScheduleWebinar}
          icon={<Calendar className="w-5 h-5" />}
          label="Schedule a Webinar"
          variant="primary"
        />
        
        <ActionButton
          onClick={onJoinWebinar}
          icon={<Plus className="w-5 h-5" />}
          label="Join a Webinar"
          variant="primary"
        />
      </div>

      {/* Secondary Actions */}
      <div className="pt-2 border-t border-gray-200">
        <ActionButton
          onClick={onOpenRecordings}
          icon={<FolderOpen className="w-5 h-5" />}
          label="Open Recordings"
          variant="secondary"
        />
      </div>

      {/* Quick Stats or Additional Info */}
      <div className="pt-4 space-y-2">
        <div className="text-center text-sm text-gray-500">
          <p>4 upcoming webinars</p>
          <p>12 recordings available</p>
        </div>
      </div>
    </div>
  );
};

export default ActionButtons;
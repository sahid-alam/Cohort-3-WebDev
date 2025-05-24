import React from 'react';
import { 
  Home, 
  Users, 
  CreditCard, 
  UserCheck, 
  Settings, 
  Video
} from 'lucide-react';

import type { SidebarItem } from '../../types'; // import interface using 'type' import

interface SidebarProps {
  activeItem: string;
  onItemClick: (id: string) => void;
  isOpen: boolean;
}

const Sidebar : React.FC<SidebarProps> = ({activeItem, onItemClick, isOpen}) => {
    const sidebarItems : SidebarItem[] = [
        { id: 'home', label: 'Home', icon: Home },
        { id: 'webinars', label: 'Webinars', icon: Users, count: 4 },
        { id: 'billing', label: 'Billing', icon: CreditCard },
        { id: 'user-management', label: 'User Management', icon: UserCheck },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <div className={`
            fixed lg:relative z-30 h-full
            transition-all duration-300 ease-in-out
            ${isOpen ? 'w-64' : 'w-0 lg:w-16'}
            bg-gray-50 border-r border-gray-200
            ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
            <div className='flex flex-col h-full'>
                  {/* Logo Section */}
                <div className="p-4 border-b border-gray-200">
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Video className="w-4 h-4 text-white" />
                        </div>
                        {isOpen && (
                        <span className="font-semibold text-gray-900 text-lg">
                            Webinar.gg
                        </span>
                        )}
                    </div>
                </div>

                {/* Navigation Items */}
                <nav className="flex-1 p-4">
                    <ul className="space-y-2">
                        {sidebarItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeItem === item.id;
                        
                        return (
                            <li key={item.id}>
                            <button
                                onClick={() => onItemClick(item.id)}
                                className={`
                                w-full flex items-center justify-between 
                                px-3 py-2.5 rounded-lg text-sm font-medium 
                                transition-all duration-200
                                ${isActive
                                    ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                                }
                                `}
                                title={!isOpen ? item.label : ''}
                            >
                                <div className="flex items-center space-x-3">
                                <Icon className={`
                                    w-5 h-5 flex-shrink-0
                                    ${isActive ? 'text-blue-700' : 'text-gray-400'}
                                `} />
                                {isOpen && <span>{item.label}</span>}
                                </div>
                                {item.count && isOpen && (
                                <span className={`
                                    px-2 py-1 text-xs rounded-full font-medium
                                    ${isActive 
                                    ? 'bg-blue-100 text-blue-700' 
                                    : 'bg-gray-200 text-gray-600'
                                    }
                                `}>
                                    {item.count}
                                </span>
                                )}
                            </button>
                            </li>
                        );
                        })}
                    </ul>
                </nav>
            </div>
        </div>
    )
}

export default Sidebar;
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

interface DateNavigationProps {
  currentDate: Date; // Date object representing the current date
  onDateChange: (date: Date) => void;
}

const DateNavigation: React.FC<DateNavigationProps> = ({
  currentDate,
  onDateChange
}) => {
    const formatDate = (date: Date): string => { // new learning
        return date.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
        });
    };

    const navigateDate = (direction: 'prev' | 'next'): void => {
        const newDate = new Date(currentDate);
        const increment = direction === 'next' ? 1 : -1;
        newDate.setDate(currentDate.getDate() + increment);
        onDateChange(newDate);
    };

    const isToday = (date: Date): boolean => {
        const today = new Date();
        return date.toDateString() === today.toDateString();
    };

    return (
        <div className="flex items-center justify-between mb-6 p-4 bg-white rounded-xl border border-gray-200">
        {/* Date */}
        <div className="flex items-center space-x-3">
            <div className={`
            p-2 rounded-lg
            ${isToday(currentDate) ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}
            `}>
            <Calendar className="w-5 h-5" />
            </div>
            <div>
            <span className="text-lg font-semibold text-gray-900 block">
                {formatDate(currentDate)}
            </span>
            {isToday(currentDate) && (
                <span className="text-sm text-blue-600 font-medium">Today</span>
            )}
            </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center space-x-1">
            <button 
            onClick={() => navigateDate('prev')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200 group"
            aria-label="Previous day"
            >
            <ChevronLeft className="w-4 h-4 text-gray-600 group-hover:text-gray-900" />
            </button>
            
            <button 
            onClick={() => navigateDate('next')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200 group"
            aria-label="Next day"
            >
            <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gray-900" />
            </button>
            
            {/* Today Button */}
            {!isToday(currentDate) && (
            <button
                onClick={() => onDateChange(new Date())}
                className="ml-2 px-3 py-1 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
            >
                Today
            </button>
            )}
        </div>
        </div>
    );
};

export default DateNavigation;
"use client";

import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday } from 'date-fns';
import { cn } from '../../../lib/utils'; // Assuming cn utility is available

interface CalendarGridProps {
  currentDate: Date;
  onDateClick: (date: Date) => void;
}

const CalendarGrid: React.FC<CalendarGridProps> = ({ currentDate, onDateClick }) => {
  const start = startOfMonth(currentDate);
  const end = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start, end });

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="p-4">
      <div className="grid grid-cols-7 text-center text-sm font-medium text-neutral-600 mb-2">
        {daysOfWeek.map(day => (
          <div key={day} className="py-2">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-px bg-neutral-100 border border-neutral-100 rounded-lg overflow-hidden">
        {daysInMonth.map((day, index) => (
          <div
            key={index}
            className={cn(
              "min-h-[100px] p-2 border-b border-r border-neutral-100 bg-white flex flex-col items-end",
              !isSameMonth(day, currentDate) && 'text-neutral-400 bg-neutral-50',
              isToday(day) && 'bg-sage/10 border-sage/20',
              'hover:bg-neutral-50 cursor-pointer transition-colors duration-150'
            )}
            onClick={() => onDateClick(day)}
          >
            <span className={cn(
              "text-sm font-medium",
              isToday(day) && 'text-sage font-bold'
            )}>
              {format(day, 'd')}
            </span>
            {/* Placeholder for content items */}
            <div className="flex flex-col items-start w-full mt-2 space-y-1">
              {/* Example content item */}
              {index % 5 === 0 && isSameMonth(day, currentDate) && (
                <div className="bg-warm-blue/10 text-warm-blue text-xs px-2 py-1 rounded-md w-full truncate">
                  Blog Post
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarGrid;
"use client";

import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, isSameDay } from 'date-fns';
import { cn } from '../../../lib/utils';
import { Post } from '../../../integrations/supabase/api';

interface CalendarGridProps {
  currentDate: Date;
  onDateClick: (date: Date) => void;
  posts: Post[];
}

const getPillarColor = (pillar: string) => {
  switch (pillar) {
    case 'Thought Leadership':
      return 'bg-sage/10 text-sage';
    case 'Product Education':
      return 'bg-warm-blue/10 text-warm-blue';
    case 'Industry Insights':
      return 'bg-dusty-purple/10 text-dusty-purple';
    case 'Community Building':
      return 'bg-soft-emerald/10 text-soft-emerald';
    default:
      return 'bg-neutral-100 text-neutral-600';
  }
};

const CalendarGrid: React.FC<CalendarGridProps> = ({ currentDate, onDateClick, posts }) => {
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
        {daysInMonth.map((day, index) => {
          const postsForDay = posts.filter(post => isSameDay(new Date(post.scheduled_at), day));

          return (
            <div
              key={index}
              className={cn(
                "min-h-[120px] p-2 border-b border-r border-neutral-100 bg-white flex flex-col items-start",
                !isSameMonth(day, currentDate) && 'text-neutral-400 bg-neutral-50',
                isToday(day) && 'bg-sage/10 border-sage/20',
                'hover:bg-neutral-50 cursor-pointer transition-colors duration-150'
              )}
              onClick={() => onDateClick(day)}
            >
              <span className={cn(
                "text-sm font-medium self-end",
                isToday(day) && 'text-sage font-bold'
              )}>
                {format(day, 'd')}
              </span>
              
              <div className="flex flex-col items-start w-full mt-1 space-y-1 overflow-hidden">
                {postsForDay.slice(0, 3).map(post => (
                  <div key={post.id} className={`text-xs px-2 py-1 rounded-md w-full truncate ${getPillarColor(post.pillar)}`}>
                    {post.content}
                  </div>
                ))}
                {postsForDay.length > 3 && (
                  <div className="text-xs text-neutral-500 mt-1">
                    + {postsForDay.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
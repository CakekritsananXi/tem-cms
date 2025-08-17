"use client";

import { Activity, User, MessageSquare } from 'lucide-react';

const ActivityFeed = () => {
  const activities = [
    { id: 1, type: 'comment', user: 'Sarah Chen', action: 'commented on', item: 'Blog Post Draft', time: '1 hour ago' },
    { id: 2, type: 'assignment', user: 'John Doe', action: 'assigned you to', item: 'Social Media Campaign', time: '3 hours ago' },
    { id: 3, type: 'update', user: 'Emily White', action: 'updated', item: 'Content Calendar', time: 'Yesterday' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Activity Feed</h2>
      <ul className="space-y-4">
        {activities.map(activity => (
          <li key={activity.id} className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-neutral-100 rounded-full flex items-center justify-center flex-shrink-0">
              {activity.type === 'comment' && <MessageSquare className="w-4 h-4 text-neutral-600" />}
              {activity.type === 'assignment' && <User className="w-4 h-4 text-neutral-600" />}
              {activity.type === 'update' && <Activity className="w-4 h-4 text-neutral-600" />}
            </div>
            <div>
              <p className="text-sm text-neutral-800">
                <span className="font-medium">{activity.user}</span> {activity.action} <span className="font-medium">{activity.item}</span>.
              </p>
              <p className="text-xs text-neutral-500">{activity.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ActivityFeed;
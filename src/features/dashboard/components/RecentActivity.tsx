"use client";

import { MessageSquare, FileText, Calendar } from 'lucide-react';

const RecentActivity = () => {
  const activities = [
    { id: 1, type: 'comment', description: 'Sarah commented on "Q3 Content Plan"', time: '2 hours ago', icon: MessageSquare, color: 'text-warm-blue' },
    { id: 2, type: 'update', description: 'Updated "Blog Post: AI in Marketing"', time: 'Yesterday', icon: FileText, color: 'text-sage' },
    { id: 3, type: 'schedule', description: 'Scheduled "Social Media Campaign: Product Launch"', time: '2 days ago', icon: Calendar, color: 'text-dusty-purple' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Recent Activity</h2>
      <ul className="space-y-4">
        {activities.map(activity => (
          <li key={activity.id} className="flex items-start space-x-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activity.color}/10`}>
              <activity.icon className={`w-4 h-4 ${activity.color}`} />
            </div>
            <div>
              <p className="text-sm text-neutral-800">{activity.description}</p>
              <p className="text-xs text-neutral-500">{activity.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentActivity;
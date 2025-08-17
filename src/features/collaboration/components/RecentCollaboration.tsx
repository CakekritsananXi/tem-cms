"use client";

import { MessageCircle, FileText } from 'lucide-react';

const RecentCollaboration = () => {
  const collaborations = [
    { id: 1, title: 'Feedback on "Q3 Content Strategy"', user: 'Sarah Chen', time: '2 hours ago', icon: MessageCircle, color: 'text-warm-blue' },
    { id: 2, title: 'Review of "Product Launch Blog Post"', user: 'John Doe', time: 'Yesterday', icon: FileText, color: 'text-sage' },
    { id: 3, title: 'Discussion on "SEO Keyword Research"', user: 'Emily White', time: '3 days ago', icon: MessageCircle, color: 'text-dusty-purple' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Recent Collaboration</h2>
      <ul className="space-y-4">
        {collaborations.map(collab => (
          <li key={collab.id} className="flex items-start space-x-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${collab.color}/10`}>
              <collab.icon className={`w-4 h-4 ${collab.color}`} />
            </div>
            <div>
              <p className="text-sm text-neutral-800">{collab.title}</p>
              <p className="text-xs text-neutral-500">by {collab.user} - {collab.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentCollaboration;
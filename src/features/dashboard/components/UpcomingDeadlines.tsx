"use client";

import React from 'react';

interface DeadlineItem {
  id: string; // Changed from number to string
  title: string;
  date: string;
  status: string;
}

interface UpcomingDeadlinesProps {
  deadlines: DeadlineItem[];
}

const UpcomingDeadlines: React.FC<UpcomingDeadlinesProps> = ({ deadlines }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Upcoming Deadlines</h2>
      <ul className="space-y-4">
        {deadlines.map(item => (
          <li key={item.id} className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-800">{item.title}</p>
              <p className="text-xs text-neutral-500">{item.date}</p>
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-neutral-100 text-neutral-600 capitalize">
              {item.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UpcomingDeadlines;
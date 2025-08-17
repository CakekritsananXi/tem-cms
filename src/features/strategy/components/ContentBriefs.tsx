"use client";

import { Plus } from 'lucide-react';

const ContentBriefs = () => {
  const briefs = [
    { id: 1, title: 'Blog Post: The Future of AI in Content Creation', status: 'Draft', dueDate: '2024-06-01' },
    { id: 2, title: 'Social Media Campaign: Summer Product Launch', status: 'In Review', dueDate: '2024-05-25' },
    { id: 3, title: 'Video Script: How to Use ContentFlow Analytics', status: 'Approved', dueDate: '2024-06-10' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-neutral-900">Content Briefs</h2>
        <button className="text-sage hover:text-sage/80 transition-colors duration-200 flex items-center space-x-1 text-sm font-medium">
          <Plus className="w-4 h-4" />
          <span>New Brief</span>
        </button>
      </div>
      <div className="space-y-4">
        {briefs.map(brief => (
          <div key={brief.id} className="border border-neutral-200 rounded-xl p-4 hover:bg-neutral-50 transition-colors duration-200 cursor-pointer">
            <h3 className="text-base font-medium text-neutral-800 mb-1">{brief.title}</h3>
            <div className="flex items-center justify-between text-sm text-neutral-600">
              <span>Status: {brief.status}</span>
              <span>Due: {brief.dueDate}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentBriefs;
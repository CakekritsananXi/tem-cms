"use client";

import { Plus } from 'lucide-react';

const IdeaBoard = () => {
  const ideas = [
    { id: 1, title: 'Interactive Guide: SEO Best Practices', tags: ['SEO', 'Guide'], status: 'New Idea' },
    { id: 2, title: 'Podcast Series: Future of AI in Content', tags: ['AI', 'Podcast'], status: 'In Progress' },
    { id: 3, title: 'Case Study: Successful Content Marketing Campaigns', tags: ['Case Study', 'Marketing'], status: 'Ready for Review' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-neutral-900">Idea Board</h2>
        <button className="text-sage hover:text-sage/80 transition-colors duration-200 flex items-center space-x-1 text-sm font-medium">
          <Plus className="w-4 h-4" />
          <span>Add Idea</span>
        </button>
      </div>
      <div className="space-y-4">
        {ideas.map(idea => (
          <div key={idea.id} className="border border-neutral-200 rounded-xl p-4 hover:bg-neutral-50 transition-colors duration-200 cursor-pointer">
            <h3 className="text-base font-medium text-neutral-800 mb-1">{idea.title}</h3>
            <div className="flex flex-wrap gap-2 mb-2">
              {idea.tags.map(tag => (
                <span key={tag} className="text-xs px-2 py-1 rounded-full bg-neutral-100 text-neutral-600">
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-sm text-neutral-500">{idea.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IdeaBoard;
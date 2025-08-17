"use client";

import { Target, Plus } from 'lucide-react';

interface Pillar {
  name: string;
  description: string;
  contentCount: number;
}

interface ContentPillarsStrategyProps {
  pillars: Pillar[];
}

const ContentPillarsStrategy: React.FC<ContentPillarsStrategyProps> = ({ pillars }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-neutral-900">Content Pillars</h2>
        <button className="text-sage hover:text-sage/80 transition-colors duration-200 flex items-center space-x-1 text-sm font-medium">
          <Plus className="w-4 h-4" />
          <span>Add Pillar</span>
        </button>
      </div>
      <div className="space-y-4">
        {pillars.length > 0 ? (
          pillars.map(pillar => (
            <div key={pillar.name} className="border border-neutral-200 rounded-xl p-4 hover:bg-neutral-50 transition-colors duration-200 cursor-pointer">
              <h3 className="text-base font-medium text-neutral-800 mb-1">{pillar.name}</h3>
              <p className="text-sm text-neutral-600 mb-2">{pillar.description}</p>
              <div className="flex items-center text-xs text-neutral-500">
                <Target className="w-3 h-3 mr-1" />
                <span>{pillar.contentCount} pieces of content</span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-neutral-500">
            <p>No content pillars defined yet. Start creating posts to see them here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentPillarsStrategy;
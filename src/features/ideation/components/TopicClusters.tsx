"use client";

import { Tag } from 'lucide-react';

const TopicClusters = () => {
  const clusters = [
    { name: 'Content Marketing', count: 15, color: 'bg-sage/10 text-sage' },
    { name: 'SEO Strategies', count: 10, color: 'bg-warm-blue/10 text-warm-blue' },
    { name: 'AI in Content', count: 8, color: 'bg-dusty-purple/10 text-dusty-purple' },
    { name: 'Social Media Trends', count: 12, color: 'bg-soft-emerald/10 text-soft-emerald' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Topic Clusters</h2>
      <div className="space-y-3">
        {clusters.map(cluster => (
          <div key={cluster.name} className="flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 transition-colors duration-200 cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${cluster.color}`}>
                <Tag className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium text-neutral-800">{cluster.name}</span>
            </div>
            <span className="text-sm text-neutral-600">{cluster.count} ideas</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopicClusters;
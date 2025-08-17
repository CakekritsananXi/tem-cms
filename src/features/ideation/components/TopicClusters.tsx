"use client";

import { Tag } from 'lucide-react';
import { Idea } from '../../../integrations/supabase/api';
import { useMemo } from 'react';

interface TopicClustersProps {
  ideas: Idea[];
}

const clusterColors = [
  'bg-sage/10 text-sage',
  'bg-warm-blue/10 text-warm-blue',
  'bg-dusty-purple/10 text-dusty-purple',
  'bg-soft-emerald/10 text-soft-emerald',
  'bg-warm-amber/10 text-warm-amber',
];

const TopicClusters: React.FC<TopicClustersProps> = ({ ideas }) => {
  const clusters = useMemo(() => {
    const clusterMap = ideas.reduce((acc, idea) => {
      const clusterName = idea.topic_cluster || 'Uncategorized';
      if (clusterName) {
        acc[clusterName] = (acc[clusterName] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(clusterMap).map(([name, count], index) => ({
      name,
      count,
      color: clusterColors[index % clusterColors.length],
    }));
  }, [ideas]);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Topic Clusters</h2>
      <div className="space-y-3">
        {clusters.length > 0 ? (
          clusters.map(cluster => (
            <div key={cluster.name} className="flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 transition-colors duration-200 cursor-pointer">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${cluster.color}`}>
                  <Tag className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-neutral-800">{cluster.name}</span>
              </div>
              <span className="text-sm text-neutral-600">{cluster.count} ideas</span>
            </div>
          ))
        ) : (
          <div className="text-center py-6 text-neutral-500">
            <p>No topic clusters yet. Add ideas with clusters to see them here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopicClusters;
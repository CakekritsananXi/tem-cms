"use client";

import { Lightbulb, Tag, Clock, CheckCircle } from 'lucide-react';
import { Idea } from '../../../integrations/supabase/api';
import { useMemo } from 'react';

interface IdeationStatsOverviewProps {
  ideas: Idea[];
}

const IdeationStatsOverview: React.FC<IdeationStatsOverviewProps> = ({ ideas }) => {
  const stats = useMemo(() => {
    const totalIdeas = ideas.length;
    const categories = new Set(ideas.map(idea => idea.topic_cluster).filter(Boolean)).size;
    const inDevelopment = ideas.filter(idea => idea.status === 'In Progress').length;
    const readyToPublish = ideas.filter(idea => idea.status === 'Ready for Review').length;
    return { totalIdeas, categories, inDevelopment, readyToPublish };
  }, [ideas]);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
      <div className="bg-white rounded-xl p-3 sm:p-4 shadow-soft border border-neutral-100">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-sage/10 rounded-xl flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-sage" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-neutral-900">{stats.totalIdeas}</div>
            <div className="text-xs sm:text-sm text-neutral-600">Total Ideas</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-3 sm:p-4 shadow-soft border border-neutral-100">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-warm-blue/10 rounded-xl flex items-center justify-center">
            <Tag className="w-5 h-5 text-warm-blue" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-neutral-900">{stats.categories}</div>
            <div className="text-xs sm:text-sm text-neutral-600">Clusters</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-3 sm:p-4 shadow-soft border border-neutral-100">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-dusty-purple/10 rounded-xl flex items-center justify-center">
            <Clock className="w-5 h-5 text-dusty-purple" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-neutral-900">{stats.inDevelopment}</div>
            <div className="text-xs sm:text-sm text-neutral-600">In Progress</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-3 sm:p-4 shadow-soft border border-neutral-100">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-soft-emerald/10 rounded-xl flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-soft-emerald" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-neutral-900">{stats.readyToPublish}</div>
            <div className="text-xs sm:text-sm text-neutral-600">For Review</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdeationStatsOverview;
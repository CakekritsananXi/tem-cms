"use client";

import { Target, FileText, TrendingUp, Users } from 'lucide-react';

interface StrategyOverviewProps {
  stats: {
    pillarCount: number;
    activeBriefs: number;
    goalProgress: number;
    teamMembers: number;
  };
}

const StrategyOverview: React.FC<StrategyOverviewProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100 text-center">
        <div className="w-12 h-12 bg-sage/10 rounded-xl flex items-center justify-center mx-auto mb-3">
          <Target className="w-6 h-6 text-sage" />
        </div>
        <div className="text-2xl font-bold text-neutral-900 mb-1">{stats.pillarCount}</div>
        <div className="text-sm text-neutral-600">Content Pillars</div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100 text-center">
        <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mx-auto mb-3">
          <FileText className="w-6 h-6 text-warm-blue" />
        </div>
        <div className="text-2xl font-bold text-neutral-900 mb-1">{stats.activeBriefs}</div>
        <div className="text-sm text-neutral-600">Active Briefs</div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100 text-center">
        <div className="w-12 h-12 bg-dusty-purple/10 rounded-xl flex items-center justify-center mx-auto mb-3">
          <TrendingUp className="w-6 h-6 text-dusty-purple" />
        </div>
        <div className="text-2xl font-bold text-neutral-900 mb-1">{stats.goalProgress}%</div>
        <div className="text-sm text-neutral-600">Goal Progress</div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100 text-center">
        <div className="w-12 h-12 bg-warm-amber/10 rounded-xl flex items-center justify-center mx-auto mb-3">
          <Users className="w-6 h-6 text-warm-amber" />
        </div>
        <div className="text-2xl font-bold text-neutral-900 mb-1">{stats.teamMembers}</div>
        <div className="text-sm text-neutral-600">Team Members</div>
      </div>
    </div>
  );
};

export default StrategyOverview;
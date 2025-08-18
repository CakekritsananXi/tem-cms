"use client";

import { TrendingUp, Eye, MessageSquare, Share2 } from 'lucide-react';

interface MetricsOverviewProps {
  timeRange: string; // This prop is passed from AnalyticsPage
}

const MetricsOverview: React.FC<MetricsOverviewProps> = ({ timeRange }) => {
  // Dummy data based on timeRange
  const data = {
    '7d': { views: '1.2K', engagement: '+5%', comments: 15, shares: 8 },
    '30d': { views: '5.8K', engagement: '+12%', comments: 78, shares: 45 },
    '90d': { views: '15K', engagement: '+8%', comments: 210, shares: 120 },
    '1y': { views: '50K', engagement: '+10%', comments: 750, shares: 300 },
  }[timeRange] || { views: 'N/A', engagement: 'N/A', comments: 0, shares: 0 };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
        <div className="flex items-center justify-between mb-3">
          <div className="w-10 h-10 bg-sage/10 rounded-xl flex items-center justify-center">
            <Eye className="w-5 h-5 text-sage" />
          </div>
          <span className="text-2xl font-bold text-neutral-900">{data.views}</span>
        </div>
        <h3 className="text-xs sm:text-sm font-medium text-neutral-600">Total Views</h3>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
        <div className="flex items-center justify-between mb-3">
          <div className="w-10 h-10 bg-warm-blue/10 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-warm-blue" />
          </div>
          <span className="text-2xl font-bold text-neutral-900">{data.engagement}</span>
        </div>
        <h3 className="text-xs sm:text-sm font-medium text-neutral-600">Engagement Rate</h3>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
        <div className="flex items-center justify-between mb-3">
          <div className="w-10 h-10 bg-dusty-purple/10 rounded-xl flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-dusty-purple" />
          </div>
          <span className="text-2xl font-bold text-neutral-900">{data.comments}</span>
        </div>
        <h3 className="text-xs sm:text-sm font-medium text-neutral-600">Comments</h3>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
        <div className="flex items-center justify-between mb-3">
          <div className="w-10 h-10 bg-soft-emerald/10 rounded-xl flex items-center justify-center">
            <Share2 className="w-5 h-5 text-soft-emerald" />
          </div>
          <span className="text-2xl font-bold text-neutral-900">{data.shares}</span>
        </div>
        <h3 className="text-xs sm:text-sm font-medium text-neutral-600">Shares</h3>
      </div>
    </div>
  );
};

export default MetricsOverview;
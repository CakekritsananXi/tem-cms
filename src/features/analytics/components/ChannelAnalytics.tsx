"use client";

import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const ChannelAnalytics = () => {
  const channels = [
    { name: 'Facebook', views: '10K', engagement: '5%', icon: Facebook, color: 'text-blue-600' },
    { name: 'Twitter', views: '8K', engagement: '7%', icon: Twitter, color: 'text-blue-400' },
    { name: 'Instagram', views: '12K', engagement: '6%', icon: Instagram, color: 'text-pink-500' },
    { name: 'YouTube', views: '15K', engagement: '8%', icon: Youtube, color: 'text-red-600' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Channel Performance</h2>
      <ul className="space-y-4">
        {channels.map(channel => (
          <li key={channel.name} className="flex items-center justify-between border border-neutral-200 rounded-xl p-4">
            <div className="flex items-center space-x-3">
              <channel.icon className={`w-5 h-5 ${channel.color}`} />
              <span className="text-sm font-medium text-neutral-800">{channel.name}</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-neutral-800">{channel.views}</p>
                <p className="text-xs text-neutral-500">Views</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-neutral-800">{channel.engagement}</p>
                <p className="text-xs text-neutral-500">Engagement</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChannelAnalytics;
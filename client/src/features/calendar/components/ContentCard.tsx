"use client";

import { FileText, Share2, Mail, Video, Mic } from 'lucide-react';

interface ContentCardProps {
  title: string;
  type: 'blog' | 'social' | 'email' | 'video' | 'podcast';
  status: 'draft' | 'scheduled' | 'review' | 'published';
  dueDate: string;
  pillar: string;
}

const typeIcons = {
  blog: { component: FileText, testId: 'file-text-icon' },
  social: { component: Share2, testId: 'share-2-icon' },
  email: { component: Mail, testId: 'mail-icon' },
  video: { component: Video, testId: 'video-icon' },
  podcast: { component: Mic, testId: 'mic-icon' },
};

const statusColors = {
  draft: 'bg-neutral-100 text-neutral-600',
  scheduled: 'bg-warm-blue/10 text-warm-blue',
  review: 'bg-dusty-purple/10 text-dusty-purple',
  published: 'bg-soft-emerald/10 text-soft-emerald',
};

const ContentCard: React.FC<ContentCardProps> = ({ title, type, status, dueDate, pillar }) => {
  const { component: Icon, testId } = typeIcons[type];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100 hover:shadow-medium transition-shadow duration-250 cursor-pointer">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon className="w-5 h-5 text-neutral-600" data-testid={testId} />
          <span className="text-sm font-medium text-neutral-800 capitalize">{type}</span>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full ${statusColors[status]} font-medium capitalize`}>
          {status}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-neutral-900 mb-2">{title}</h3>
      <p className="text-sm text-neutral-600 mb-3">Due: {dueDate}</p>
      <div className="text-xs text-neutral-500 bg-neutral-50 px-3 py-1 rounded-full inline-block">
        {pillar}
      </div>
    </div>
  );
};

export default ContentCard;
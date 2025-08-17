"use client";

import { SocialAccount } from '../../../integrations/supabase/api';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Rss } from 'lucide-react';

const platformIcons: { [key: string]: React.ElementType } = {
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
};

const SocialAccountCard: React.FC<{ account: SocialAccount }> = ({ account }) => {
  const Icon = platformIcons[account.platform.toLowerCase()] || Rss;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center space-x-4">
        <img src={account.avatar_url} alt={account.username} className="w-12 h-12 rounded-full" />
        <div>
          <h3 className="text-base font-semibold text-neutral-900">{account.username}</h3>
          <div className="flex items-center space-x-1 text-sm text-neutral-500 capitalize">
            <Icon className="w-4 h-4" />
            <span>{account.platform}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialAccountCard;
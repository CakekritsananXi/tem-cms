"use client";

import { Users, MessageCircle, Clock } from 'lucide-react';

const CollaborationOverview = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100 text-center">
        <div className="w-12 h-12 bg-sage/10 rounded-xl flex items-center justify-center mx-auto mb-3">
          <Users className="w-6 h-6 text-sage" />
        </div>
        <div className="text-2xl font-bold text-neutral-900 mb-1">5</div>
        <div className="text-sm text-neutral-600">Team Members</div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100 text-center">
        <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mx-auto mb-3">
          <MessageCircle className="w-6 h-6 text-blue-500" />
        </div>
        <div className="text-2xl font-bold text-neutral-900 mb-1">23</div>
        <div className="text-sm text-neutral-600">Active Discussions</div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-soft border border-neutral-100 text-center">
        <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mx-auto mb-3">
          <Clock className="w-6 h-6 text-purple-500" />
        </div>
        <div className="text-2xl font-bold text-neutral-900 mb-1">12</div>
        <div className="text-sm text-neutral-600">Pending Reviews</div>
      </div>
    </div>
  );
};

export default CollaborationOverview;
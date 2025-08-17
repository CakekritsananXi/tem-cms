"use client";

import { Lightbulb, Tag } from 'lucide-react';

const IdeationStatsOverview = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
      <div className="bg-white rounded-xl p-3 sm:p-4 shadow-soft border border-neutral-100">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-sage/10 rounded-xl flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-sage" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-neutral-900">47</div>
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
            <div className="text-xl sm:text-2xl font-bold text-neutral-900">12</div>
            <div className="text-xs sm:text-sm text-neutral-600">Categories</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-3 sm:p-4 shadow-soft border border-neutral-100">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-dusty-purple/10 rounded-xl flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-dusty-purple" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-neutral-900">23</div>
            <div className="text-xs sm:text-sm text-neutral-600">In Development</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-3 sm:p-4 shadow-soft border border-neutral-100">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-soft-emerald/10 rounded-xl flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-soft-emerald" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-neutral-900">8</div>
            <div className="text-xs sm:text-sm text-neutral-600">Ready to Publish</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdeationStatsOverview;
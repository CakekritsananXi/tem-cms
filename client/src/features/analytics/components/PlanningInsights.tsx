"use client";

import { Lightbulb, Calendar } from 'lucide-react';

const PlanningInsights = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Planning Insights</h2>
      <div className="space-y-4">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-sage/10 rounded-full flex items-center justify-center flex-shrink-0">
            <Lightbulb className="w-4 h-4 text-sage" />
          </div>
          <div>
            <p className="text-sm font-medium text-neutral-800">Optimal Publishing Times</p>
            <p className="text-xs text-neutral-600">Tuesdays & Thursdays, 10 AM - 2 PM</p>
          </div>
        </div>
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-warm-blue/10 rounded-full flex items-center justify-center flex-shrink-0">
            <Calendar className="w-4 h-4 text-warm-blue" />
          </div>
          <div>
            <p className="text-sm font-medium text-neutral-800">Content Type Performance</p>
            <p className="text-xs text-neutral-600">Videos and long-form blogs drive highest engagement.</p>
          </div>
        </div>
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-dusty-purple/10 rounded-full flex items-center justify-center flex-shrink-0">
            <Lightbulb className="w-4 h-4 text-dusty-purple" />
          </div>
          <div>
            <p className="text-sm font-medium text-neutral-800">Audience Demographics</p>
            <p className="text-xs text-neutral-600">Strongest engagement from 25-34 year olds.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanningInsights;
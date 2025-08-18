"use client";

import { Plus } from 'lucide-react';
import { Brief } from '../../../integrations/supabase/api';

interface ContentBriefsProps {
  briefs: Brief[];
}

const ContentBriefs: React.FC<ContentBriefsProps> = ({ briefs }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-neutral-900">Content Briefs</h2>
        <button className="text-sage hover:text-sage/80 transition-colors duration-200 flex items-center space-x-1 text-sm font-medium">
          <Plus className="w-4 h-4" />
          <span>New Brief</span>
        </button>
      </div>
      <div className="space-y-4">
        {briefs.length > 0 ? (
          briefs.map(brief => (
            <div key={brief.id} className="border border-neutral-200 rounded-xl p-4 hover:bg-neutral-50 transition-colors duration-200 cursor-pointer">
              <h3 className="text-base font-medium text-neutral-800 mb-1">{brief.title}</h3>
              <div className="flex items-center justify-between text-sm text-neutral-600">
                <span>Status: {brief.status}</span>
                {brief.due_date && <span>Due: {brief.due_date}</span>}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-neutral-500">
            <p>No content briefs yet. Click "New Brief" to create one.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentBriefs;
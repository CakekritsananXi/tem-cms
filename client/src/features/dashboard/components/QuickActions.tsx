"use client";

import React from 'react';

interface QuickAction {
  label: string;
  onClick: () => void;
  bgColorClass: string;
  textColorClass: string;
  hoverBgColorClass: string;
}

interface QuickActionsProps {
  actions: QuickAction[];
}

const QuickActions: React.FC<QuickActionsProps> = ({ actions }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={action.onClick}
            className={`${action.bgColorClass} ${action.textColorClass} px-4 py-3 rounded-xl font-medium ${action.hoverBgColorClass} transition-colors duration-200`}
          >
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
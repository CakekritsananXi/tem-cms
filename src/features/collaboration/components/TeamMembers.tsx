"use client";

import { UserPlus } from 'lucide-react';

const TeamMembers = () => {
  const members = [
    { id: 1, name: 'Sarah Chen', role: 'Content Strategist', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=SC' },
    { id: 2, name: 'John Doe', role: 'Copywriter', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=JD' },
    { id: 3, name: 'Emily White', role: 'SEO Specialist', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=EW' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Team Members</h2>
      <ul className="space-y-4">
        {members.map(member => (
          <li key={member.id} className="flex items-center space-x-3">
            <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full" />
            <div>
              <p className="text-sm font-medium text-neutral-800">{member.name}</p>
              <p className="text-xs text-neutral-500">{member.role}</p>
            </div>
          </li>
        ))}
      </ul>
      <button className="mt-4 w-full px-4 py-2 border border-neutral-200 rounded-xl font-medium text-neutral-700 hover:bg-neutral-50 transition-colors duration-200 flex items-center justify-center space-x-2">
        <UserPlus className="w-4 h-4" />
        <span>Add Member</span>
      </button>
    </div>
  );
};

export default TeamMembers;
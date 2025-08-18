"use client";

import { UserPlus } from 'lucide-react';
import { TeamMemberWithProfile } from '../../../integrations/supabase/api';

interface TeamMembersProps {
  members: TeamMemberWithProfile[];
}

const TeamMembers: React.FC<TeamMembersProps> = ({ members }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h2 className="text-lg font-semibold text-neutral-900 mb-4">Team Members</h2>
      <ul className="space-y-4">
        {members.map(member => {
          const fullName = [member.profiles?.first_name, member.profiles?.last_name].filter(Boolean).join(' ') || 'New Member';
          const avatarUrl = member.profiles?.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${fullName}`;
          
          return (
            <li key={member.id} className="flex items-center space-x-3">
              <img src={avatarUrl} alt={fullName} className="w-10 h-10 rounded-full" />
              <div>
                <p className="text-sm font-medium text-neutral-800">{fullName}</p>
                <p className="text-xs text-neutral-500 capitalize">{member.role}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <button className="mt-4 w-full px-4 py-2 border border-neutral-200 rounded-xl font-medium text-neutral-700 hover:bg-neutral-50 transition-colors duration-200 flex items-center justify-center space-x-2">
        <UserPlus className="w-4 h-4" />
        <span>Add Member</span>
      </button>
    </div>
  );
};

export default TeamMembers;
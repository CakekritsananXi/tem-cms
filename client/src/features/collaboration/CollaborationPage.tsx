import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import TeamMembers from './components/TeamMembers.tsx';
import RecentCollaboration from './components/RecentCollaboration.tsx';
import SharedProjects from './components/SharedProjects.tsx';
import ActivityFeed from './components/ActivityFeed.tsx';
import CollaborationOverview from './components/CollaborationOverview.tsx';
import InviteMemberModal from './components/InviteMemberModal.tsx';
import { getTeamsForUser, getTeamMembers, Team, TeamMemberWithProfile, inviteTeamMember } from '../../integrations/supabase/api';
import toast from 'react-hot-toast';

const Collaboration = () => {
  const [loading, setLoading] = useState(true);
  const [currentTeam, setCurrentTeam] = useState<Team | null>(null);
  const [teamMembers, setTeamMembers] = useState<TeamMemberWithProfile[]>([]);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  useEffect(() => {
    const fetchTeamData = async () => {
      try {
        setLoading(true);
        const teams = await getTeamsForUser();
        if (teams.length > 0) {
          const team = teams[0]; // Assuming user is part of at least one team, default to first
          setCurrentTeam(team);
          const members = await getTeamMembers(team.id);
          setTeamMembers(members);
        }
      } catch (error) {
        toast.error('Failed to load team data.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamData();
  }, []);

  const handleInviteMember = async (email: string, role: 'admin' | 'viewer') => {
    if (!currentTeam) {
      toast.error("No team selected.");
      return;
    }
    try {
      await inviteTeamMember(currentTeam.id, email, role);
      toast.success(`Invitation sent to ${email}.`);
    } catch (error: any) {
      toast.error(error.message || 'Failed to send invitation.');
      console.error(error);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-neutral-600">Loading collaboration space...</div>;
  }

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900 mb-2">{currentTeam ? currentTeam.name : 'Team Collaboration'}</h1>
            <p className="text-neutral-600">Work together on content strategy and execution</p>
          </div>
          
          <button 
            onClick={() => setIsInviteModalOpen(true)}
            className="bg-sage text-white px-6 py-3 rounded-xl font-medium hover:bg-sage/90 transition-colors duration-200 flex items-center space-x-2 shadow-soft"
          >
            <Plus className="w-4 h-4" />
            <span>Invite Member</span>
          </button>
        </div>

        {/* Team Overview */}
        <CollaborationOverview />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <SharedProjects />
            <RecentCollaboration />
          </div>
          
          <div className="space-y-8">
            <TeamMembers members={teamMembers} />
            <ActivityFeed />
          </div>
        </div>
      </div>

      {currentTeam && (
        <InviteMemberModal
          isOpen={isInviteModalOpen}
          onClose={() => setIsInviteModalOpen(false)}
          onInvite={handleInviteMember}
          teamName={currentTeam.name}
        />
      )}
    </>
  );
};

export default Collaboration;
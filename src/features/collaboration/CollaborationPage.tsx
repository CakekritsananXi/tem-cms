import { Plus } from 'lucide-react';
import TeamMembers from './components/TeamMembers.tsx';
import RecentCollaboration from './components/RecentCollaboration.tsx';
import SharedProjects from './components/SharedProjects.tsx';
import ActivityFeed from './components/ActivityFeed.tsx';
import CollaborationOverview from './components/CollaborationOverview.tsx';

const Collaboration = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Team Collaboration</h1>
          <p className="text-neutral-600">Work together on content strategy and execution</p>
        </div>
        
        <button className="bg-sage text-white px-6 py-3 rounded-xl font-medium hover:bg-sage/90 transition-colors duration-200 flex items-center space-x-2 shadow-soft">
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
          <TeamMembers />
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
};

export default Collaboration;
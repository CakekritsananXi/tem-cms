import QuickActions from './components/QuickActions.tsx';
import RecentActivity from './components/RecentActivity.tsx';
import ContentPillars from './components/ContentPillars.tsx';
import UpcomingDeadlines from './components/UpcomingDeadlines.tsx';
import DashboardStatsOverview from './components/DashboardStatsOverview.tsx';

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">Good morning, Sarah</h1>
        <p className="text-sm sm:text-base text-neutral-600">Let's make today's content planning productive and strategic.</p>
      </div>

      {/* Stats Overview */}
      <DashboardStatsOverview />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2 space-y-8">
          <QuickActions />
          <ContentPillars />
        </div>
        
        <div className="space-y-6 lg:space-y-8">
          <UpcomingDeadlines />
          <RecentActivity />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
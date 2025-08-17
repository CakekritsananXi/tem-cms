import QuickActions from './components/QuickActions.tsx';
import RecentActivity from './components/RecentActivity.tsx';
import ContentPillars from './components/ContentPillars.tsx';
import UpcomingDeadlines from './components/UpcomingDeadlines.tsx';
import DashboardStatsOverview from './components/DashboardStatsOverview.tsx';
import { MessageSquare, FileText, Calendar } from 'lucide-react'; // Import icons for RecentActivity

const Dashboard = () => {
  // Data for QuickActions
  const quickActionsData = [
    { label: 'New Content', onClick: () => console.log('New Content clicked'), bgColorClass: 'bg-sage/10', textColorClass: 'text-sage', hoverBgColorClass: 'hover:bg-sage/20' },
    { label: 'Capture Idea', onClick: () => console.log('Capture Idea clicked'), bgColorClass: 'bg-warm-blue/10', textColorClass: 'text-warm-blue', hoverBgColorClass: 'hover:bg-warm-blue/20' },
    { label: 'Create Brief', onClick: () => console.log('Create Brief clicked'), bgColorClass: 'bg-dusty-purple/10', textColorClass: 'text-dusty-purple', hoverBgColorClass: 'hover:bg-dusty-purple/20' },
    { label: 'View Analytics', onClick: () => console.log('View Analytics clicked'), bgColorClass: 'bg-soft-emerald/10', textColorClass: 'text-soft-emerald', hoverBgColorClass: 'hover:bg-soft-emerald/20' },
  ];

  // Data for RecentActivity
  const recentActivitiesData = [
    { id: 1, type: 'comment', description: 'Sarah commented on "Q3 Content Plan"', time: '2 hours ago', icon: MessageSquare, color: 'text-warm-blue' },
    { id: 2, type: 'update', description: 'Updated "Blog Post: AI in Marketing"', time: 'Yesterday', icon: FileText, color: 'text-sage' },
    { id: 3, type: 'schedule', description: 'Scheduled "Social Media Campaign: Product Launch"', time: '2 days ago', icon: Calendar, color: 'text-dusty-purple' },
  ];

  // Data for ContentPillars
  const contentPillarsData = [
    { name: 'Thought Leadership', progress: 75, color: 'bg-sage' },
    { name: 'Product Education', progress: 90, color: 'bg-warm-blue' },
    { name: 'Industry Insights', progress: 60, color: 'bg-dusty-purple' },
    { name: 'Community Building', progress: 80, color: 'bg-soft-emerald' },
  ];

  // Data for UpcomingDeadlines
  const upcomingDeadlinesData = [
    { id: 1, title: 'Blog Post: Q2 Market Trends', date: 'May 15', status: 'Draft' },
    { id: 2, title: 'Social Media Campaign: Summer Sale', date: 'May 20', status: 'Review' },
    { id: 3, title: 'Newsletter: April Recap', date: 'May 25', status: 'Approved' },
  ];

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
          <QuickActions actions={quickActionsData} />
          <ContentPillars pillars={contentPillarsData} />
        </div>
        
        <div className="space-y-6 lg:space-y-8">
          <UpcomingDeadlines deadlines={upcomingDeadlinesData} />
          <RecentActivity activities={recentActivitiesData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
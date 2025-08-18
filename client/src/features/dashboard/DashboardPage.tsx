import { useState, useEffect } from 'react';
import { format, isFuture, startOfMonth, isWithinInterval } from 'date-fns';
import { getPosts, Post } from '../../integrations/supabase/api';
import toast from 'react-hot-toast';
import { FileText, Share2, Mail, Video, Mic, LucideIcon } from 'lucide-react';

import QuickActions from './components/QuickActions.tsx';
import RecentActivity from './components/RecentActivity.tsx';
import ContentPillars from './components/ContentPillars.tsx';
import UpcomingDeadlines from './components/UpcomingDeadlines.tsx';
import DashboardStatsOverview from './components/DashboardStatsOverview.tsx';

const postTypeDetails: Record<Post['type'], { icon: LucideIcon; color: string }> = {
  blog: { icon: FileText, color: 'text-sage' },
  social: { icon: Share2, color: 'text-warm-blue' },
  email: { icon: Mail, color: 'text-dusty-purple' },
  video: { icon: Video, color: 'text-soft-emerald' },
  podcast: { icon: Mic, color: 'text-warm-amber' },
};

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const fetchedPosts = await getPosts();
        setPosts(fetchedPosts);
      } catch (error) {
        toast.error('Failed to load dashboard data.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Data for QuickActions (static for now)
  const quickActionsData = [
    { label: 'New Content', onClick: () => console.log('New Content clicked'), bgColorClass: 'bg-sage/10', textColorClass: 'text-sage', hoverBgColorClass: 'hover:bg-sage/20' },
    { label: 'Capture Idea', onClick: () => console.log('Capture Idea clicked'), bgColorClass: 'bg-warm-blue/10', textColorClass: 'text-warm-blue', hoverBgColorClass: 'hover:bg-warm-blue/20' },
    { label: 'Create Brief', onClick: () => console.log('Create Brief clicked'), bgColorClass: 'bg-dusty-purple/10', textColorClass: 'text-dusty-purple', hoverBgColorClass: 'hover:bg-dusty-purple/20' },
    { label: 'View Analytics', onClick: () => console.log('View Analytics clicked'), bgColorClass: 'bg-soft-emerald/10', textColorClass: 'text-soft-emerald', hoverBgColorClass: 'hover:bg-soft-emerald/20' },
  ];

  // Process data for child components
  const now = new Date();
  const startOfThisMonth = startOfMonth(now);

  const contentPlannedThisMonth = posts.filter(p => 
    isWithinInterval(new Date(p.scheduled_at), { start: startOfThisMonth, end: now })
  ).length;

  const dashboardStats = {
    contentPlanned: contentPlannedThisMonth,
    ideasCaptured: 47, // Placeholder
    goalProgress: 89, // Placeholder
    engagementIncrease: 12, // Placeholder
  };

  const recentActivitiesData = [...posts]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 3)
    .map(post => ({
      id: post.id,
      description: `New post created: "${post.content}"`,
      time: format(new Date(post.created_at), 'PPp'),
      icon: postTypeDetails[post.type]?.icon || FileText,
      color: postTypeDetails[post.type]?.color || 'text-neutral-600',
    }));

  const upcomingDeadlinesData = posts
    .filter(p => isFuture(new Date(p.scheduled_at)))
    .sort((a, b) => new Date(a.scheduled_at).getTime() - new Date(b.scheduled_at).getTime())
    .slice(0, 3)
    .map(post => ({
      id: post.id,
      title: post.content,
      date: format(new Date(post.scheduled_at), 'MMM dd'),
      status: post.status,
    }));

  const pillarGoals: Record<string, number> = {
    'Thought Leadership': 10,
    'Product Education': 15,
    'Industry Insights': 8,
    'Community Building': 12,
  };

  const contentPillarsData = Object.entries(
    posts.reduce((acc, post) => {
      if (post.pillar) {
        acc[post.pillar] = (acc[post.pillar] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>)
  ).map(([name, count]) => ({
    name,
    progress: Math.round((count / (pillarGoals[name] || 10)) * 100),
    color: 'bg-sage', // Simplified color for now
  }));


  if (loading) {
    return <div className="flex items-center justify-center p-8 text-neutral-600">Loading dashboard...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">Good morning</h1>
        <p className="text-sm sm:text-base text-neutral-600">Let's make today's content planning productive and strategic.</p>
      </div>

      <DashboardStatsOverview stats={dashboardStats} />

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
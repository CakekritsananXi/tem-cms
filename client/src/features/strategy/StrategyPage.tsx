import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { getPosts, Post, getBriefs, Brief } from '../../integrations/supabase/api';
import ContentPillarsStrategy from './components/ContentPillarsStrategy.tsx';
import ContentBriefs from './components/ContentBriefs.tsx';
import StrategicGoals from './components/StrategicGoals.tsx';
import StrategyOverview from './components/StrategyOverview.tsx';

// Static descriptions for known pillars
const pillarDescriptions: Record<string, string> = {
  'Thought Leadership': 'Establish expertise and authority in the industry.',
  'Product Education': 'Educate users on product features and benefits.',
  'Community Building': 'Foster engagement and loyalty among the audience.',
  'Industry Insights': 'Share relevant news, trends, and data with your audience.',
};

const Strategy = () => {
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<Post[]>([]);
  const [briefs, setBriefs] = useState<Brief[]>([]);

  useEffect(() => {
    const fetchStrategyData = async () => {
      try {
        setLoading(true);
        const [fetchedPosts, fetchedBriefs] = await Promise.all([
          getPosts(),
          getBriefs(),
        ]);
        setPosts(fetchedPosts);
        setBriefs(fetchedBriefs);
      } catch (error) {
        toast.error('Failed to load strategy data.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStrategyData();
  }, []);

  // Process data for child components
  const pillarData = Object.entries(
    posts.reduce((acc, post) => {
      if (post.pillar) {
        acc[post.pillar] = (acc[post.pillar] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>)
  ).map(([name, count]) => ({
    name,
    contentCount: count,
    description: pillarDescriptions[name] || 'A key area of focus for your content strategy.',
  }));

  const overviewStats = {
    pillarCount: pillarData.length,
    activeBriefs: briefs.filter(b => b.status !== 'Approved').length,
    goalProgress: 89, // Placeholder
    teamMembers: 5, // Placeholder
  };

  if (loading) {
    return <div className="flex items-center justify-center p-8 text-neutral-600">Loading strategy...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Content Strategy</h1>
        <p className="text-neutral-600">Define your strategic approach and create comprehensive content plans</p>
      </div>

      {/* Strategy Overview */}
      <StrategyOverview stats={overviewStats} />

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <ContentBriefs briefs={briefs} />
          <ContentPillarsStrategy pillars={pillarData} />
        </div>
        
        <div>
          <StrategicGoals />
        </div>
      </div>
    </div>
  );
};

export default Strategy;
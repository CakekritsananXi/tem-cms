"use client";

import { useState, useEffect } from 'react';
import { Plus, Filter } from 'lucide-react';
import IdeaBoard from './components/IdeaBoard.tsx';
import IdeaCapture from './components/IdeaCapture.tsx';
import TopicClusters from './components/TopicClusters.tsx';
import IdeationStatsOverview from './components/IdeationStatsOverview.tsx';
import { getIdeas, createIdea, Idea, NewIdea } from '../../integrations/supabase/api';
import toast from 'react-hot-toast';

const Ideation = () => {
  const [showCapture, setShowCapture] = useState(false);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIdeas = async () => {
      try {
        setLoading(true);
        const fetchedIdeas = await getIdeas();
        setIdeas(fetchedIdeas);
      } catch (error) {
        toast.error('Failed to load ideas.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchIdeas();
  }, []);

  const handleCreateIdea = async (ideaData: NewIdea) => {
    try {
      const newIdea = await createIdea(ideaData);
      setIdeas(prevIdeas => [newIdea, ...prevIdeas]);
      toast.success('Idea captured successfully!');
      setShowCapture(false);
    } catch (error) {
      toast.error('Failed to capture idea.');
      console.error(error);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center p-8 text-neutral-600">Loading ideas...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">Content Ideation</h1>
          <p className="text-sm sm:text-base text-neutral-600">Capture, organize, and develop your content ideas</p>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto">
          <button className="px-3 sm:px-4 py-2 border border-neutral-200 rounded-xl font-medium text-neutral-700 hover:bg-neutral-50 transition-colors duration-200 flex items-center space-x-2 text-sm sm:text-base">
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Filter</span>
          </button>
          <button
            onClick={() => setShowCapture(true)}
            className="bg-sage text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-medium hover:bg-sage/90 transition-colors duration-200 flex items-center space-x-2 shadow-soft text-sm sm:text-base"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Idea</span>
            <span className="sm:hidden">New</span>
          </button>
        </div>
      </div>

      <IdeationStatsOverview ideas={ideas} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2">
          <IdeaBoard ideas={ideas} />
        </div>
        <div className="mt-6 lg:mt-0">
          <TopicClusters ideas={ideas} />
        </div>
      </div>

      {showCapture && (
        <IdeaCapture
          onClose={() => setShowCapture(false)}
          onCreateIdea={handleCreateIdea}
        />
      )}
    </div>
  );
};

export default Ideation;
"use client";

import { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import IdeaBoard from './components/IdeaBoard.tsx';
import IdeaCapture from './components/IdeaCapture.tsx';
import TopicClusters from './components/TopicClusters.tsx';
import IdeationStatsOverview from './components/IdeationStatsOverview.tsx'; // Import the new stats component

const Ideation = () => {
  const [showCapture, setShowCapture] = useState(false);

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

      {/* Quick Stats */}
      <IdeationStatsOverview /> {/* Use the new component here */}

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <div className="lg:col-span-2">
          <IdeaBoard />
        </div>
        <div className="mt-6 lg:mt-0">
          <TopicClusters />
        </div>
      </div>

      {/* Idea Capture Modal */}
      {showCapture && (
        <IdeaCapture onClose={() => setShowCapture(false)} />
      )}
    </div>
  );
};

export default Ideation;
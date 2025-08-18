"use client";

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Plus, Grid3X3, List, Calendar as CalendarIcon, Filter } from 'lucide-react';
import { addMonths, subMonths, format } from 'date-fns';
import CalendarGrid from './components/CalendarGrid.tsx';
import ContentCard from './components/ContentCard.tsx';
import NewContentModal from './components/NewContentModal.tsx';
import { getPosts, createPost, Post, NewPost, getSocialAccounts, SocialAccount } from '../../integrations/supabase/api';
import toast from 'react-hot-toast';

const Calendar = () => {
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showNewContentModal, setShowNewContentModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [socialAccounts, setSocialAccounts] = useState<SocialAccount[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        setLoading(true);
        const [fetchedPosts, fetchedAccounts] = await Promise.all([
          getPosts(),
          getSocialAccounts()
        ]);
        setPosts(fetchedPosts);
        setSocialAccounts(fetchedAccounts);
      } catch (error) {
        toast.error('Failed to load calendar content.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPageData();
  }, []);

  const viewButtons = [
    { key: 'month', label: 'Month', icon: Grid3X3 },
    { key: 'week', label: 'Week', icon: List },
    { key: 'day', label: 'Day', icon: CalendarIcon },
  ];

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => direction === 'next' ? addMonths(prev, 1) : subMonths(prev, 1));
  };

  const handleOpenNewContentModal = (date?: Date) => {
    setSelectedDate(date || new Date());
    setShowNewContentModal(true);
  };

  const handleCloseModal = () => {
    setShowNewContentModal(false);
    setSelectedDate(null);
  };

  const handleCreateContent = async (data: {
    title: string;
    description: string;
    type: string;
    pillar: string;
    scheduledDate: string;
    scheduledTime: string;
    targetAccounts: string[];
  }) => {
    const scheduledDateTime = new Date(`${data.scheduledDate}T${data.scheduledTime}`).toISOString();

    const newPost: NewPost = {
      content: data.title,
      description: data.description,
      type: data.type as Post['type'],
      pillar: data.pillar,
      status: 'scheduled',
      scheduled_at: scheduledDateTime,
      media_urls: [],
      target_accounts: data.targetAccounts,
    };

    const toastId = toast.loading('Scheduling content...');
    try {
      const createdPost = await createPost(newPost);
      setPosts(prevPosts => [...prevPosts, createdPost]);
      toast.success('Content scheduled successfully!', { id: toastId });
    } catch (error) {
      toast.error('Failed to schedule content.', { id: toastId });
      console.error(error);
    }
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">Editorial Calendar</h1>
            <p className="text-sm sm:text-base text-neutral-600">Plan, schedule, and organize your content strategy</p>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto">
            <button className="px-3 sm:px-4 py-2 border border-neutral-200 rounded-xl font-medium text-neutral-700 hover:bg-neutral-50 transition-colors duration-200 flex items-center space-x-2 text-sm sm:text-base">
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">Filter</span>
            </button>
            <button
              onClick={() => handleOpenNewContentModal()}
              className="bg-sage text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-medium hover:bg-sage/90 transition-colors duration-200 flex items-center space-x-2 shadow-soft text-sm sm:text-base"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Content</span>
              <span className="sm:hidden">New</span>
            </button>
          </div>
        </div>

        {/* Calendar Controls */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-soft border border-neutral-100 mb-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => navigateMonth('prev')}
                  className="p-2 hover:bg-neutral-100 rounded-lg transition-colors duration-200"
                >
                  <ChevronLeft className="w-5 h-5 text-neutral-600" />
                </button>
                <h2 className="text-lg sm:text-xl font-semibold text-neutral-900 min-w-[160px] sm:min-w-[200px] text-center">
                  {format(currentDate, 'MMMM yyyy')}
                </h2>
                <button
                  onClick={() => navigateMonth('next')}
                  className="p-2 hover:bg-neutral-100 rounded-lg transition-colors duration-200"
                >
                  <ChevronRight className="w-5 h-5 text-neutral-600" />
                </button>
              </div>
            </div>

            <div className="flex bg-neutral-100 rounded-xl p-1">
              {viewButtons.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setView(key as any)}
                  className={`flex items-center space-x-1 sm:space-x-2 px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 ${
                    view === key
                      ? 'bg-white text-sage shadow-soft'
                      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                      // @ts-ignore
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="bg-white rounded-2xl shadow-soft border border-neutral-100 overflow-hidden">
          {loading ? (
            <div className="min-h-[400px] flex items-center justify-center">
              <p className="text-neutral-600">Loading Calendar...</p>
            </div>
          ) : (
            <CalendarGrid
              currentDate={currentDate}
              onDateClick={handleOpenNewContentModal}
              posts={posts}
            />
          )}
        </div>

        {/* Content Quick Add */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <ContentCard
            title="Blog Post Draft"
            type="blog"
            status="draft"
            dueDate="Tomorrow"
            pillar="Thought Leadership"
          />
          <ContentCard
            title="Social Media Series"
            type="social"
            status="scheduled"
            dueDate="This week"
            pillar="Community Building"
          />
          <ContentCard
            title="Newsletter Template"
            type="email"
            status="review"
            dueDate="Friday"
            pillar="Product Education"
          />
        </div>
      </div>

      {/* New Content Modal */}
      <NewContentModal
        isOpen={showNewContentModal}
        onClose={handleCloseModal}
        selectedDate={selectedDate}
        onCreateContent={handleCreateContent}
        socialAccounts={socialAccounts}
      />
    </>
  );
};

export default Calendar;
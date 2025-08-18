"use client";

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { format } from 'date-fns';
import { SocialAccount } from '../../../integrations/supabase/api';
import { Link } from 'react-router-dom';

interface NewContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date | null;
  onCreateContent: (data: {
    title: string;
    description: string;
    type: string;
    pillar: string;
    scheduledDate: string;
    scheduledTime: string;
    targetAccounts: string[];
  }) => void;
  socialAccounts: SocialAccount[];
}

const NewContentModal: React.FC<NewContentModalProps> = ({ isOpen, onClose, selectedDate, onCreateContent, socialAccounts }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('blog');
  const [pillar, setPillar] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('09:00');
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) {
      setTitle('');
      setDescription('');
      setType('blog');
      setPillar('');
      setScheduledDate(selectedDate ? format(selectedDate, 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'));
      setScheduledTime('09:00');
      setSelectedAccounts([]);
    }
  }, [isOpen, selectedDate]);

  const handleAccountToggle = (profileKey: string) => {
    setSelectedAccounts(prev =>
      prev.includes(profileKey)
        ? prev.filter(key => key !== profileKey)
        : [...prev, profileKey]
    );
  };

  const handleSubmit = () => {
    if (!title.trim()) {
      alert('Please enter a content title');
      return;
    }
    onCreateContent({ title, description, type, pillar, scheduledDate, scheduledTime, targetAccounts: selectedAccounts });
    onClose(); // Close modal after creation
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-4 sm:p-6 w-full max-w-2xl shadow-xl border border-neutral-200 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-neutral-900">Create New Content</h2>
            {selectedDate && (
              <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                Scheduling for {format(selectedDate, 'EEEE, MMMM d, yyyy')}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors duration-200"
          >
            <X className="w-5 h-5 text-neutral-500" />
          </button>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Content title..."
            className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
            autoFocus
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Content description..."
            rows={4}
            className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200 resize-none"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Content Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
              >
                <option value="blog">Blog Post</option>
                <option value="social">Social Media</option>
                <option value="email">Email/Newsletter</option>
                <option value="video">Video</option>
                <option value="podcast">Podcast</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Content Pillar
              </label>
              <select
                value={pillar}
                onChange={(e) => setPillar(e.target.value)}
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
              >
                <option value="">Select pillar...</option>
                <option value="Thought Leadership">Thought Leadership</option>
                <option value="Product Education">Product Education</option>
                <option value="Industry Insights">Industry Insights</option>
                <option value="Community Building">Community Building</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Publish to
            </label>
            {socialAccounts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3 bg-neutral-50 rounded-lg">
                {socialAccounts.map(account => (
                  <div key={account.id} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`account-${account.id}`}
                      checked={selectedAccounts.includes(account.ayrshare_profile_key)}
                      onChange={() => handleAccountToggle(account.ayrshare_profile_key)}
                      className="h-4 w-4 rounded border-gray-300 text-sage focus:ring-sage"
                    />
                    <label htmlFor={`account-${account.id}`} className="ml-2 text-sm text-neutral-700 capitalize">{account.platform}</label>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-neutral-500 bg-neutral-50 p-3 rounded-lg">
                No social accounts connected. Please connect accounts on the <Link to="/social-accounts" className="text-sage underline hover:text-sage/80">Socials</Link> page.
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Scheduled Date
              </label>
              <input
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Scheduled Time
              </label>
              <input
                type="time"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-4">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3 border border-neutral-200 rounded-xl font-medium text-neutral-700 hover:bg-neutral-50 transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="w-full sm:w-auto bg-sage text-white px-6 py-3 rounded-xl font-medium hover:bg-sage/90 transition-colors duration-200"
            >
              Schedule Content
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewContentModal;
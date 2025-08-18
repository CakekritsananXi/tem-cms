"use client";

import { useState } from 'react';
import { X } from 'lucide-react';
import { NewIdea } from '../../../integrations/supabase/api';

interface IdeaCaptureProps {
  onClose: () => void;
  onCreateIdea: (ideaData: NewIdea) => Promise<void>;
}

const IdeaCapture: React.FC<IdeaCaptureProps> = ({ onClose, onCreateIdea }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [topicCluster, setTopicCluster] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim()) {
      alert('Please enter an idea title.');
      return;
    }
    setIsSubmitting(true);
    const ideaData: NewIdea = {
      title,
      description,
      tags: tags.split(',').map(tag => tag.trim()).filter(Boolean),
      topic_cluster: topicCluster,
    };
    await onCreateIdea(ideaData);
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl border border-neutral-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-neutral-900">Capture New Idea</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors duration-200"
            disabled={isSubmitting}
          >
            <X className="w-5 h-5 text-neutral-500" />
          </button>
        </div>
        
        <div className="space-y-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Idea title..."
            className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
            autoFocus
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Detailed description..."
            rows={4}
            className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200 resize-none"
          />
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="Tags (comma-separated)"
            className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
          />
          <input
            type="text"
            value={topicCluster}
            onChange={(e) => setTopicCluster(e.target.value)}
            placeholder="Topic Cluster (e.g., SEO, AI)"
            className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
          />
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={onClose}
              className="px-6 py-3 border border-neutral-200 rounded-xl font-medium text-neutral-700 hover:bg-neutral-50 transition-colors duration-200"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="bg-sage text-white px-6 py-3 rounded-xl font-medium hover:bg-sage/90 transition-colors duration-200 disabled:bg-sage/50"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Capturing...' : 'Capture Idea'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdeaCapture;
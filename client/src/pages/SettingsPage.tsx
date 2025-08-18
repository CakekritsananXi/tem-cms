"use client";

import { useState, useEffect } from 'react';
import { getProfile, updateProfile, Profile } from '../integrations/supabase/api';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useSession } from '../components/SessionContextProvider';
import { supabase } from '../integrations/supabase/client';

const SettingsPage = () => {
  const { session } = useSession();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const userProfile = await getProfile();
        setProfile(userProfile);
        setFirstName(userProfile?.first_name || '');
        setLastName(userProfile?.last_name || '');
      } catch (error) {
        toast.error('Failed to load profile data.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const toastId = toast.loading('Updating profile...');
    try {
      await updateProfile({ first_name: firstName, last_name: lastName });
      toast.success('Profile updated successfully!', { id: toastId });
    } catch (error) {
      toast.error('Failed to update profile.', { id: toastId });
    }
  };

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error('Failed to sign out.');
    } else {
      navigate('/login', { replace: true });
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-neutral-600">Loading settings...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-neutral-900 mb-8">Settings</h1>
      
      <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100 mb-8">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Profile Information</h2>
        <form onSubmit={handleUpdateProfile} className="space-y-4">
          <div className="flex items-center space-x-4">
            <img 
              src={profile?.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${firstName} ${lastName}`} 
              alt="Avatar" 
              className="w-16 h-16 rounded-full"
            />
            <div>
              <p className="font-medium text-neutral-800">{firstName} {lastName}</p>
              <p className="text-sm text-neutral-500">{session?.user?.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-neutral-700 mb-2">First Name</label>
              <input
                id="firstName"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-neutral-700 mb-2">Last Name</label>
              <input
                id="lastName"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full px-4 py-3 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-sage/20 focus:border-sage transition-all duration-200"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-sage text-white px-6 py-3 rounded-xl font-medium hover:bg-sage/90 transition-colors duration-200"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Account Actions</h2>
        <button
          onClick={handleSignOut}
          className="bg-red-500/10 text-red-600 px-6 py-3 rounded-xl font-medium hover:bg-red-500/20 transition-colors duration-200"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
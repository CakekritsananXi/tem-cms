"use client";

import { useState, useEffect } from 'react';
import { getSocialAccounts, generateAyrshareJWT, syncAyrshareProfiles, SocialAccount } from '../../integrations/supabase/api';
import toast from 'react-hot-toast';
import { Link, RefreshCw } from 'lucide-react';
import SocialAccountCard from './components/SocialAccountCard.tsx';

const SocialAccountsPage = () => {
  const [accounts, setAccounts] = useState<SocialAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const fetchedAccounts = await getSocialAccounts();
      setAccounts(fetchedAccounts);
    } catch (error) {
      toast.error('Failed to load social accounts.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      const { jwt } = await generateAyrshareJWT();
      const ayrshareUrl = `https://app.ayrshare.com/api/manage-socials/${jwt}`;
      // Open in a new tab/window for the user to connect their accounts
      window.open(ayrshareUrl, '_blank', 'noopener,noreferrer');
      toast.success('Redirecting to Ayrshare to connect accounts. Please sync when you are done.');
    } catch (error) {
      toast.error('Could not initiate connection with Ayrshare.');
      console.error(error);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleSync = async () => {
    setIsSyncing(true);
    const toastId = toast.loading('Syncing profiles from Ayrshare...');
    try {
      await syncAyrshareProfiles();
      await fetchAccounts(); // Refresh the list of accounts
      toast.success('Social accounts synced successfully!', { id: toastId });
    } catch (error) {
      toast.error('Failed to sync accounts.', { id: toastId });
      console.error(error);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Social Accounts</h1>
          <p className="text-neutral-600">Connect and manage your social media profiles for publishing</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleSync}
            disabled={isSyncing}
            className="px-4 py-2 border border-neutral-200 rounded-xl font-medium text-neutral-700 hover:bg-neutral-50 transition-colors duration-200 flex items-center space-x-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Accounts'}</span>
          </button>
          <button
            onClick={handleConnect}
            disabled={isConnecting}
            className="bg-sage text-white px-6 py-3 rounded-xl font-medium hover:bg-sage/90 transition-colors duration-200 flex items-center space-x-2 shadow-soft disabled:opacity-50"
          >
            <Link className="w-4 h-4" />
            <span>{isConnecting ? 'Connecting...' : 'Connect New Account'}</span>
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-neutral-500">Loading accounts...</p>
      ) : accounts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {accounts.map(account => (
            <SocialAccountCard key={account.id} account={account} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl shadow-soft border border-neutral-100">
          <h3 className="text-lg font-medium text-neutral-800">No social accounts connected</h3>
          <p className="text-neutral-500 mt-2">Click "Connect New Account" to get started.</p>
        </div>
      )}
    </div>
  );
};

export default SocialAccountsPage;
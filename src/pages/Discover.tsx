import React, { useState, useEffect } from 'react';
import { Lock, Heart, MapPin, Clock, Coins as CoinsIcon } from 'lucide-react';
import { useCoins } from '@/contexts/CoinContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { getDiscoverProfiles, User } from '@/services/firebaseService';

const Discover = () => {
  const { spendCoins } = useCoins();
  const { user } = useAuth();
  const { toast } = useToast();
  const [profiles, setProfiles] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [unlockedProfiles, setUnlockedProfiles] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadProfiles();
  }, [user]);

  const loadProfiles = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const discoveredProfiles = await getDiscoverProfiles(user.id, 10);
      setProfiles(discoveredProfiles);
    } catch (error) {
      console.error('Error loading profiles:', error);
      toast({
        title: "Error",
        description: "Failed to load profiles. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const unlockProfile = async (profileId: string) => {
    const success = await spendCoins(20, 'profile unlock');
    if (success) {
      setUnlockedProfiles(prev => new Set([...prev, profileId]));
      toast({
        title: "Profile Unlocked! 🔓",
        description: "You can now see their full profile",
      });
    }
  };

  const calculateDistance = (profile: User) => {
    // Mock distance calculation
    return `${Math.floor(Math.random() * 10) + 1} km away`;
  };

  const getTimeSinceLastSeen = (lastSeen: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - lastSeen.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} mins ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
    return `${Math.floor(diffInMinutes / 1440)} days ago`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profiles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      {/* Status Bar */}
      <div className="flex justify-between items-center px-6 py-3 bg-white">
        <span className="font-semibold">9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
            <div className="w-1 h-3 bg-black rounded-full"></div>
            <div className="w-1 h-3 bg-black rounded-full"></div>
            <div className="w-1 h-3 bg-black rounded-full"></div>
            <div className="w-1 h-3 bg-gray-300 rounded-full"></div>
          </div>
          <div className="ml-2">📶</div>
          <div className="ml-1">🔋</div>
        </div>
      </div>

      <div className="px-4 pt-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Discover People</h1>
        <p className="text-gray-600 mb-6">Find interesting people to connect with</p>

        <div className="space-y-4">
          {profiles.map((profile) => {
            const isLocked = !unlockedProfiles.has(profile.id) && !user?.isPremium;
            
            return (
              <div
                key={profile.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg transform transition-all hover:scale-105"
              >
                <div className="relative">
                  <img
                    src={profile.photos[0] || 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400'}
                    alt="Profile"
                    className={`w-full h-64 object-cover ${isLocked ? 'blur-sm' : ''}`}
                  />
                  
                  {isLocked && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <button
                        onClick={() => unlockProfile(profile.id)}
                        className="bg-white text-black px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 hover:bg-gray-100 transition-colors"
                      >
                        <Lock size={20} />
                        Unlock (20 coins)
                      </button>
                    </div>
                  )}
                  
                  <div className="absolute top-4 right-4 bg-black/50 px-3 py-1 rounded-full flex items-center gap-1">
                    <div className={`w-2 h-2 rounded-full ${profile.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                    <span className="text-xs text-white">
                      {profile.isOnline ? 'Online' : getTimeSinceLastSeen(profile.lastSeen)}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {isLocked ? 'Anonymous' : profile.name}
                    </h3>
                    <button className="text-pink-500 hover:text-pink-400 transition-colors">
                      <Heart size={24} />
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                    <MapPin size={16} />
                    <span>{calculateDistance(profile)}</span>
                  </div>
                  
                  {!isLocked && (
                    <>
                      <p className="text-gray-600 mb-3">{profile.bio}</p>
                      
                      <div className="flex flex-wrap gap-2">
                        {profile.interests.slice(0, 3).map((interest) => (
                          <span
                            key={interest}
                            className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm"
                          >
                            {interest}
                          </span>
                        ))}
                        {profile.interests.length > 3 && (
                          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                            +{profile.interests.length - 3} more
                          </span>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {profiles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No profiles found</p>
            <button
              onClick={loadProfiles}
              className="bg-pink-500 text-white px-6 py-3 rounded-2xl font-semibold"
            >
              Refresh
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Discover;
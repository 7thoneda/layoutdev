import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Video, Users, Clock, Crown, Zap } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useCoins } from '@/contexts/CoinContext';

const Home = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { coins } = useCoins();
  const [onlineUsers, setOnlineUsers] = useState(1247);
  const [premiumSpots, setPremiumSpots] = useState(342);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    // Simulate real-time updates
    const interval = setInterval(() => {
      setOnlineUsers(prev => prev + Math.floor(Math.random() * 10) - 5);
      setPremiumSpots(prev => Math.max(0, prev - Math.floor(Math.random() * 3)));
    }, 5000);

    return () => clearInterval(interval);
  }, [isAuthenticated, navigate]);

  const startVideoChat = () => {
    navigate('/video-call');
  };

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-black pb-20 px-4">
      {/* Header */}
      <div className="pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {user?.name}! 👋</h1>
            <p className="text-gray-400">Ready for new connections?</p>
          </div>
          <div className="flex items-center gap-2 bg-yellow-500/20 px-3 py-2 rounded-xl">
            <Zap className="text-yellow-500" size={16} />
            <span className="font-semibold">{coins}</span>
          </div>
        </div>

        {/* Premium Banner */}
        <div className="gradient-pink-orange rounded-2xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Crown className="text-white" size={20} />
                <span className="font-bold text-white">Premium Limited</span>
              </div>
              <p className="text-white/90 text-sm">Only {premiumSpots} spots left today!</p>
            </div>
            <button
              onClick={() => navigate('/premium')}
              className="bg-white text-pink-500 px-4 py-2 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
            >
              Upgrade
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="glass-effect rounded-2xl p-4 text-center">
          <Users className="text-green-500 mx-auto mb-2" size={24} />
          <div className="text-2xl font-bold">{onlineUsers.toLocaleString()}</div>
          <div className="text-gray-400 text-sm">Online Now</div>
        </div>
        <div className="glass-effect rounded-2xl p-4 text-center">
          <Clock className="text-blue-500 mx-auto mb-2" size={24} />
          <div className="text-2xl font-bold">2.3M</div>
          <div className="text-gray-400 text-sm">Connections Made</div>
        </div>
      </div>

      {/* Main Action */}
      <div className="text-center mb-8">
        <button
          onClick={startVideoChat}
          className="w-full gradient-pink-orange text-white py-6 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 shadow-2xl hover:scale-105 transition-transform"
        >
          <Video size={28} />
          Start Video Chat
        </button>
        <p className="text-gray-400 text-sm mt-3">
          Connect with someone new in seconds
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => navigate('/discover')}
          className="glass-effect rounded-2xl p-4 text-center hover:bg-white/10 transition-colors"
        >
          <div className="text-lg font-semibold mb-1">Discover</div>
          <div className="text-gray-400 text-sm">Browse profiles</div>
        </button>
        
        <button
          onClick={() => navigate('/coins')}
          className="glass-effect rounded-2xl p-4 text-center hover:bg-white/10 transition-colors"
        >
          <div className="text-lg font-semibold mb-1">Get Coins</div>
          <div className="text-gray-400 text-sm">Unlock features</div>
        </button>
      </div>
    </div>
  );
};

export default Home;
import React from 'react';
import { Zap, Gift, Star, Play, Users } from 'lucide-react';
import { useCoins } from '@/contexts/CoinContext';
import { useToast } from '@/hooks/use-toast';

const Coins = () => {
  const { coins, coinPacks, addCoins } = useCoins();
  const { toast } = useToast();

  const watchAd = () => {
    // Simulate watching an ad
    setTimeout(() => {
      const reward = Math.floor(Math.random() * 6) + 10; // 10-15 coins
      addCoins(reward, 'watching ad');
    }, 3000);
    
    toast({
      title: "Ad Starting...",
      description: "Watch the full ad to earn coins",
    });
  };

  const inviteFriends = () => {
    toast({
      title: "Invite Link Copied! 📋",
      description: "Share with 3 friends to earn 100 coins",
    });
  };

  const purchasePack = (pack: { coins: number; price: number }) => {
    // Simulate purchase
    toast({
      title: "Redirecting to Payment...",
      description: "You'll be redirected to complete the purchase",
    });
  };

  return (
    <div className="min-h-screen bg-black pb-20 px-4">
      <div className="pt-12 pb-6">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-yellow-500/20 px-4 py-2 rounded-2xl mb-2">
            <Zap className="text-yellow-500" size={24} />
            <span className="text-2xl font-bold">{coins}</span>
          </div>
          <p className="text-gray-400">Your current balance</p>
        </div>
      </div>

      {/* Free Coins Section */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Earn Free Coins</h2>
        
        <div className="space-y-3">
          <button
            onClick={watchAd}
            className="w-full glass-effect rounded-2xl p-4 flex items-center justify-between hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Play className="text-green-500" size={24} />
              <div className="text-left">
                <div className="font-semibold">Watch Ad</div>
                <div className="text-gray-400 text-sm">Earn 10-15 coins</div>
              </div>
            </div>
            <div className="text-green-500 font-bold">+15</div>
          </button>
          
          <button
            onClick={inviteFriends}
            className="w-full glass-effect rounded-2xl p-4 flex items-center justify-between hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Users className="text-blue-500" size={24} />
              <div className="text-left">
                <div className="font-semibold">Invite 3 Friends</div>
                <div className="text-gray-400 text-sm">Share the app</div>
              </div>
            </div>
            <div className="text-blue-500 font-bold">+100</div>
          </button>
        </div>
      </div>

      {/* Coin Packs */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Buy Coin Packs</h2>
        
        <div className="space-y-3">
          {coinPacks.map((pack, index) => (
            <button
              key={index}
              onClick={() => purchasePack(pack)}
              className={`w-full rounded-2xl p-4 flex items-center justify-between transition-all hover:scale-105 ${
                pack.popular 
                  ? 'gradient-pink-orange' 
                  : 'glass-effect hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${
                  pack.popular ? 'bg-white/20' : 'bg-yellow-500/20'
                }`}>
                  <Zap className="text-yellow-500" size={24} />
                </div>
                <div className="text-left">
                  <div className="font-semibold flex items-center gap-2">
                    {pack.coins} Coins
                    {pack.popular && <Star className="text-yellow-500" size={16} />}
                  </div>
                  <div className={`text-sm ${
                    pack.popular ? 'text-white/80' : 'text-gray-400'
                  }`}>
                    {pack.popular && 'Most Popular • '}₹{pack.price}
                  </div>
                </div>
              </div>
              <div className={`font-bold ${
                pack.popular ? 'text-white' : 'text-pink-500'
              }`}>
                ₹{pack.price}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Usage Guide */}
      <div>
        <h2 className="text-xl font-bold mb-4">How to Use Coins</h2>
        
        <div className="space-y-3">
          <div className="glass-effect rounded-xl p-3 flex items-center justify-between">
            <span>Unlock Profile</span>
            <span className="text-yellow-500 font-semibold">20 coins</span>
          </div>
          <div className="glass-effect rounded-xl p-3 flex items-center justify-between">
            <span>Reconnect</span>
            <span className="text-yellow-500 font-semibold">15 coins</span>
          </div>
          <div className="glass-effect rounded-xl p-3 flex items-center justify-between">
            <span>Chat (per minute)</span>
            <span className="text-yellow-500 font-semibold">1 coin</span>
          </div>
          <div className="glass-effect rounded-xl p-3 flex items-center justify-between">
            <span>Boost Visibility</span>
            <span className="text-yellow-500 font-semibold">50 coins</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Coins;
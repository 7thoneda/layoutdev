import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, PhoneOff, MessageCircle, Flag, RotateCcw, Crown } from 'lucide-react';
import { useCoins } from '@/contexts/CoinContext';
import { useToast } from '@/hooks/use-toast';

const VideoCall = () => {
  const navigate = useNavigate();
  const { spendCoins } = useCoins();
  const { toast } = useToast();
  const [callDuration, setCallDuration] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [partnerName] = useState('Anonymous User');
  const [showActions, setShowActions] = useState(false);

  useEffect(() => {
    // Simulate connection
    const connectTimer = setTimeout(() => {
      setIsConnected(true);
      toast({
        title: "Connected! 🎉",
        description: "You're now connected with someone new",
      });
    }, 2000);

    return () => clearTimeout(connectTimer);
  }, [toast]);

  useEffect(() => {
    if (!isConnected) return;

    const timer = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isConnected]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const endCall = () => {
    setShowActions(true);
  };

  const reconnect = () => {
    if (spendCoins(15, 'reconnect')) {
      setIsConnected(false);
      setCallDuration(0);
      setShowActions(false);
      // Simulate new connection
      setTimeout(() => setIsConnected(true), 2000);
    }
  };

  const reportUser = () => {
    toast({
      title: "Report Submitted",
      description: "Thank you for keeping our community safe",
    });
    navigate('/');
  };

  if (showActions) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="glass-effect rounded-2xl p-6 w-full max-w-sm text-center transform transition-all">
          <h2 className="text-xl font-bold mb-4">Call Ended</h2>
          <p className="text-gray-400 mb-6">Duration: {formatTime(callDuration)}</p>
          
          <div className="space-y-3">
            <button
              onClick={reconnect}
              className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition-colors"
            >
              <RotateCcw size={20} />
              Reconnect (15 coins)
            </button>
            
            <button
              onClick={reportUser}
              className="w-full bg-red-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-red-700 transition-colors"
            >
              <Flag size={20} />
              Report User
            </button>
            
            <button
              onClick={() => navigate('/')}
              className="w-full bg-gray-700 text-white py-3 rounded-xl font-semibold hover:bg-gray-600 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Video Background Simulation */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/20">
        <div className="w-full h-full bg-gray-800 flex items-center justify-center">
          {isConnected ? (
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl font-bold">👤</span>
              </div>
              <h3 className="text-xl font-semibold">{partnerName}</h3>
            </div>
          ) : (
            <div className="text-center">
              <div className="animate-spin w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-lg">Connecting...</p>
            </div>
          )}
        </div>
      </div>

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm">Live</span>
          </div>
          <div className="bg-black/50 px-3 py-1 rounded-full">
            <span className="font-mono text-lg">{formatTime(callDuration)}</span>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex items-center justify-center gap-6">
          <button className="bg-gray-700 p-4 rounded-full hover:bg-gray-600 transition-colors">
            <MessageCircle className="text-white" size={24} />
          </button>
          
          <button
            onClick={endCall}
            className="bg-red-600 p-6 rounded-full hover:bg-red-700 transition-colors"
          >
            <PhoneOff className="text-white" size={28} />
          </button>
          
          <button className="bg-gray-700 p-4 rounded-full hover:bg-gray-600 transition-colors">
            <Crown className="text-yellow-500" size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCall;
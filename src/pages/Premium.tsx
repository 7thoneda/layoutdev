import React from 'react';
import { Crown, Check, Zap, Users, MessageCircle, Shield } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Premium = () => {
  const { toast } = useToast();

  const plans = [
    { duration: 'Daily', price: 29, popular: false },
    { duration: 'Weekly', price: 199, popular: true },
    { duration: 'Monthly', price: 299, popular: false },
    { duration: 'Lifetime', price: 899, popular: false }
  ];

  const features = [
    { icon: Shield, text: 'Ad-free experience', color: 'text-green-500' },
    { icon: Users, text: 'Unlimited profile unlocks', color: 'text-blue-500' },
    { icon: MessageCircle, text: 'Reconnect anytime', color: 'text-purple-500' },
    { icon: Zap, text: 'Priority matches', color: 'text-yellow-500' },
    { icon: Crown, text: 'Premium badge', color: 'text-pink-500' },
    { icon: MessageCircle, text: 'Smart chat assistant (beta)', color: 'text-orange-500' }
  ];

  const subscribeToPremium = (plan: { duration: string; price: number }) => {
    toast({
      title: "Redirecting to Payment...",
      description: `You'll be redirected to complete your ${plan.duration} subscription`,
    });
  };

  return (
    <div className="min-h-screen bg-black pb-20 px-4">
      <div className="pt-12 pb-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 gradient-pink-orange px-4 py-2 rounded-2xl mb-4">
            <Crown className="text-white" size={24} />
            <span className="text-white font-bold">Premium</span>
          </div>
          <h1 className="text-2xl font-bold mb-2">Unlock Premium Features</h1>
          <p className="text-gray-400">Get the most out of AjnabiCam</p>
        </div>
      </div>

      {/* Features */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">What You Get</h2>
        
        <div className="space-y-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-effect rounded-xl p-4 flex items-center gap-3 transform transition-all hover:scale-105"
            >
              <feature.icon className={feature.color} size={24} />
              <span className="font-medium">{feature.text}</span>
              <Check className="text-green-500 ml-auto" size={20} />
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Choose Your Plan</h2>
        
        <div className="space-y-3">
          {plans.map((plan, index) => (
            <button
              key={index}
              onClick={() => subscribeToPremium(plan)}
              className={`w-full rounded-2xl p-4 flex items-center justify-between relative transition-all hover:scale-105 ${
                plan.popular 
                  ? 'gradient-pink-orange' 
                  : 'glass-effect hover:bg-white/10'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold">
                  MOST POPULAR
                </div>
              )}
              
              <div className="text-left">
                <div className="font-bold text-lg">{plan.duration}</div>
                <div className={`text-sm ${
                  plan.popular ? 'text-white/80' : 'text-gray-400'
                }`}>
                  {plan.duration === 'Lifetime' ? 'One-time payment' : `₹${plan.price}/${plan.duration.toLowerCase()}`}
                </div>
              </div>
              
              <div className="text-right">
                <div className={`text-2xl font-bold ${
                  plan.popular ? 'text-white' : 'text-pink-500'
                }`}>
                  ₹{plan.price}
                </div>
                {plan.duration === 'Weekly' && (
                  <div className="text-xs text-white/60">Save 30%</div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Limited Time Banner */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 rounded-2xl p-4 text-center">
        <div className="font-bold text-lg mb-1">⏰ Limited Time Offer</div>
        <div className="text-sm text-white/90">Only 342 premium spots left today!</div>
      </div>

      {/* Terms */}
      <div className="mt-6 text-center text-xs text-gray-500">
        <p>Secure payments via Razorpay • Cancel anytime</p>
        <p className="mt-1">By subscribing, you agree to our Terms & Privacy Policy</p>
      </div>
    </div>
  );
};

export default Premium;
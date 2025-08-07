import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from './AuthContext';
import { updateUserCoins, getUserProfile } from '@/services/firebaseService';

interface CoinContextType {
  coins: number;
  loading: boolean;
  spendCoins: (amount: number, purpose: string) => Promise<boolean>;
  addCoins: (amount: number, source: string) => Promise<void>;
  coinPacks: Array<{ coins: number; price: number; popular?: boolean }>;
}

const CoinContext = createContext<CoinContextType | null>(null);

export const CoinProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [coins, setCoins] = useState(0);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { user, firebaseUser } = useAuth();

  const coinPacks = [
    { coins: 30, price: 29 },
    { coins: 100, price: 99, popular: true },
    { coins: 350, price: 299 }
  ];

  useEffect(() => {
    if (user) {
      setCoins(user.coins || 0);
      setLoading(false);
    }
  }, [user]);

  const spendCoins = async (amount: number, purpose: string): Promise<boolean> => {
    if (!firebaseUser) return false;
    
    if (coins >= amount) {
      try {
        await updateUserCoins(firebaseUser.uid, -amount);
        setCoins(prev => prev - amount);
        
        toast({
          title: "Coins Spent",
          description: `${amount} coins used for ${purpose}`,
        });
        
        return true;
      } catch (error) {
        console.error('Error spending coins:', error);
        toast({
          title: "Error",
          description: "Failed to spend coins. Please try again.",
          variant: "destructive"
        });
        return false;
      }
    } else {
      toast({
        title: "Insufficient Coins",
        description: "You need more coins for this action",
        variant: "destructive"
      });
      return false;
    }
  };

  const addCoins = async (amount: number, source: string) => {
    if (!firebaseUser) return;
    
    try {
      await updateUserCoins(firebaseUser.uid, amount);
      setCoins(prev => prev + amount);
      
      toast({
        title: "Coins Added! 🎉",
        description: `+${amount} coins from ${source}`,
      });
    } catch (error) {
      console.error('Error adding coins:', error);
      toast({
        title: "Error",
        description: "Failed to add coins. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <CoinContext.Provider value={{
      coins,
      loading,
      spendCoins,
      addCoins,
      coinPacks
    }}>
      {children}
    </CoinContext.Provider>
  );
};

export const useCoins = () => {
  const context = useContext(CoinContext);
  if (!context) throw new Error('useCoins must be used within CoinProvider');
  return context;
};
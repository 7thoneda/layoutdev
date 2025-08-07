import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { 
  createUserAccount, 
  signInUser, 
  signOutUser, 
  getUserProfile, 
  updateUserProfile,
  User 
} from '@/services/firebaseService';

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (phone: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log('Auth state changed:', firebaseUser?.uid);
      setFirebaseUser(firebaseUser);
      
      if (firebaseUser) {
        // Get user profile from Firestore
        const userProfile = await getUserProfile(firebaseUser.uid);
        if (userProfile) {
          setUser(userProfile);
          setIsAuthenticated(true);
        }
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (phone: string, name: string) => {
    try {
      // For demo purposes, we'll create a temporary email from phone
      const email = `${phone}@ajnabicam.temp`;
      const password = `temp_${phone}`;
      
      console.log('Creating user account:', email);
      
      const userData = await createUserAccount(email, password, {
        phone,
        name,
        photos: [],
        interests: [],
        aboutMe: {}
      });
      
      setUser(userData);
      setIsAuthenticated(true);
    } catch (error: any) {
      console.error('Login error:', error);
      
      // If user already exists, try to sign in
      if (error.code === 'auth/email-already-in-use') {
        try {
          const email = `${phone}@ajnabicam.temp`;
          const password = `temp_${phone}`;
          const userData = await signInUser(email, password);
          setUser(userData);
          setIsAuthenticated(true);
        } catch (signInError) {
          console.error('Sign in error:', signInError);
          throw signInError;
        }
      } else {
        throw error;
      }
    }
  };

  const logout = async () => {
    try {
      await signOutUser();
      setUser(null);
      setFirebaseUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (user && firebaseUser) {
      try {
        await updateUserProfile(firebaseUser.uid, updates);
        setUser({ ...user, ...updates });
      } catch (error) {
        console.error('Update profile error:', error);
        throw error;
      }
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      firebaseUser,
      isAuthenticated,
      loading,
      login,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
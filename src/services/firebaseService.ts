import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  User as FirebaseUser,
  updateProfile
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection, 
  query, 
  where, 
  getDocs,
  addDoc,
  serverTimestamp,
  orderBy,
  limit
} from 'firebase/firestore';
import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject 
} from 'firebase/storage';
import { auth, db, storage } from '@/lib/firebase';

export interface User {
  id: string;
  phone: string;
  name: string;
  email?: string;
  bio?: string;
  photos: string[];
  interests: string[];
  aboutMe?: {
    gender?: string;
    religion?: string;
    zodiac?: string;
    drinking?: string;
    smoking?: string;
  };
  isPremium: boolean;
  coins: number;
  joinedAt: Date;
  lastSeen: Date;
  isOnline: boolean;
  location?: {
    latitude: number;
    longitude: number;
    city?: string;
  };
}

export interface Match {
  id: string;
  users: string[];
  createdAt: Date;
  lastMessage?: {
    text: string;
    senderId: string;
    timestamp: Date;
  };
}

export interface Message {
  id: string;
  matchId: string;
  senderId: string;
  text: string;
  timestamp: Date;
  read: boolean;
}

// Auth Functions
export const createUserAccount = async (email: string, password: string, userData: Partial<User>) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Update display name
    await updateProfile(user, { displayName: userData.name });
    
    // Create user document in Firestore
    const userDoc: User = {
      id: user.uid,
      phone: userData.phone || '',
      name: userData.name || '',
      email: user.email || '',
      bio: userData.bio || '',
      photos: userData.photos || [],
      interests: userData.interests || [],
      aboutMe: userData.aboutMe || {},
      isPremium: false,
      coins: 100, // Starting coins
      joinedAt: new Date(),
      lastSeen: new Date(),
      isOnline: true
    };
    
    await setDoc(doc(db, 'users', user.uid), userDoc);
    return userDoc;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

export const signInUser = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Update online status
    await updateDoc(doc(db, 'users', user.uid), {
      isOnline: true,
      lastSeen: serverTimestamp()
    });
    
    // Get user data
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    return userDoc.data() as User;
  } catch (error) {
    console.error('Error signing in:', error);
    throw error;
  }
};

export const signOutUser = async () => {
  try {
    if (auth.currentUser) {
      // Update offline status
      await updateDoc(doc(db, 'users', auth.currentUser.uid), {
        isOnline: false,
        lastSeen: serverTimestamp()
      });
    }
    await signOut(auth);
  } catch (error) {
    console.error('Error signing out:', error);
    throw error;
  }
};

// User Functions
export const getUserProfile = async (userId: string): Promise<User | null> => {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (userDoc.exists()) {
      const data = userDoc.data();
      return {
        ...data,
        joinedAt: data.joinedAt?.toDate() || new Date(),
        lastSeen: data.lastSeen?.toDate() || new Date()
      } as User;
    }
    return null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
};

export const updateUserProfile = async (userId: string, updates: Partial<User>) => {
  try {
    const updateData = {
      ...updates,
      lastSeen: serverTimestamp()
    };
    await updateDoc(doc(db, 'users', userId), updateData);
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};

export const uploadProfilePhoto = async (userId: string, file: File, index: number): Promise<string> => {
  try {
    const photoRef = ref(storage, `users/${userId}/photos/${index}`);
    await uploadBytes(photoRef, file);
    const downloadURL = await getDownloadURL(photoRef);
    return downloadURL;
  } catch (error) {
    console.error('Error uploading photo:', error);
    throw error;
  }
};

export const deleteProfilePhoto = async (userId: string, photoUrl: string, index: number) => {
  try {
    const photoRef = ref(storage, `users/${userId}/photos/${index}`);
    await deleteObject(photoRef);
  } catch (error) {
    console.error('Error deleting photo:', error);
    throw error;
  }
};

// Discovery Functions
export const getDiscoverProfiles = async (currentUserId: string, limit_count: number = 10): Promise<User[]> => {
  try {
    const usersRef = collection(db, 'users');
    const q = query(
      usersRef,
      where('id', '!=', currentUserId),
      limit(limit_count)
    );
    
    const querySnapshot = await getDocs(q);
    const profiles: User[] = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      profiles.push({
        ...data,
        joinedAt: data.joinedAt?.toDate() || new Date(),
        lastSeen: data.lastSeen?.toDate() || new Date()
      } as User);
    });
    
    return profiles;
  } catch (error) {
    console.error('Error getting discover profiles:', error);
    return [];
  }
};

// Matching Functions
export const createMatch = async (userId1: string, userId2: string): Promise<string> => {
  try {
    const matchData: Omit<Match, 'id'> = {
      users: [userId1, userId2],
      createdAt: new Date()
    };
    
    const matchRef = await addDoc(collection(db, 'matches'), {
      ...matchData,
      createdAt: serverTimestamp()
    });
    
    return matchRef.id;
  } catch (error) {
    console.error('Error creating match:', error);
    throw error;
  }
};

export const getUserMatches = async (userId: string): Promise<Match[]> => {
  try {
    const matchesRef = collection(db, 'matches');
    const q = query(
      matchesRef,
      where('users', 'array-contains', userId),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const matches: Match[] = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      matches.push({
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate() || new Date(),
        lastMessage: data.lastMessage ? {
          ...data.lastMessage,
          timestamp: data.lastMessage.timestamp?.toDate() || new Date()
        } : undefined
      } as Match);
    });
    
    return matches;
  } catch (error) {
    console.error('Error getting user matches:', error);
    return [];
  }
};

// Messaging Functions
export const sendMessage = async (matchId: string, senderId: string, text: string): Promise<string> => {
  try {
    const messageData: Omit<Message, 'id'> = {
      matchId,
      senderId,
      text,
      timestamp: new Date(),
      read: false
    };
    
    const messageRef = await addDoc(collection(db, 'messages'), {
      ...messageData,
      timestamp: serverTimestamp()
    });
    
    // Update match with last message
    await updateDoc(doc(db, 'matches', matchId), {
      lastMessage: {
        text,
        senderId,
        timestamp: serverTimestamp()
      }
    });
    
    return messageRef.id;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};

export const getMatchMessages = async (matchId: string): Promise<Message[]> => {
  try {
    const messagesRef = collection(db, 'messages');
    const q = query(
      messagesRef,
      where('matchId', '==', matchId),
      orderBy('timestamp', 'asc')
    );
    
    const querySnapshot = await getDocs(q);
    const messages: Message[] = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      messages.push({
        id: doc.id,
        ...data,
        timestamp: data.timestamp?.toDate() || new Date()
      } as Message);
    });
    
    return messages;
  } catch (error) {
    console.error('Error getting messages:', error);
    return [];
  }
};

// Coins Functions
export const updateUserCoins = async (userId: string, coinChange: number) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userRef);
    
    if (userDoc.exists()) {
      const currentCoins = userDoc.data().coins || 0;
      await updateDoc(userRef, {
        coins: Math.max(0, currentCoins + coinChange),
        lastSeen: serverTimestamp()
      });
    }
  } catch (error) {
    console.error('Error updating coins:', error);
    throw error;
  }
};

// Premium Functions
export const updatePremiumStatus = async (userId: string, isPremium: boolean) => {
  try {
    await updateDoc(doc(db, 'users', userId), {
      isPremium,
      lastSeen: serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating premium status:', error);
    throw error;
  }
};
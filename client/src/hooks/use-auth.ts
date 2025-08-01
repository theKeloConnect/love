import { useState, useEffect } from "react";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser
} from "firebase/auth";
import { ref, set, get } from "firebase/database";
import { auth, database } from "@/lib/firebase";
import { User, InsertUser } from "@shared/schema";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!mounted) return;
      
      try {
        setFirebaseUser(firebaseUser);
        
        if (firebaseUser) {
          // Get user profile from database
          const userRef = ref(database, `users/${firebaseUser.uid}`);
          const snapshot = await get(userRef);
          
          if (snapshot.exists()) {
            setUser(snapshot.val());
          } else {
            setUser(null);
          }
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Auth state change error:', error);
        setUser(null);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }, (error) => {
      console.error('Firebase auth error:', error);
      if (mounted) {
        setLoading(false);
      }
    });

    // Set a timeout to ensure loading doesn't hang forever
    const timeout = setTimeout(() => {
      if (mounted && loading) {
        console.warn('Auth initialization timeout');
        setLoading(false);
      }
    }, 10000);

    return () => {
      mounted = false;
      unsubscribe();
      clearTimeout(timeout);
    };
  }, []);

  const signUp = async (email: string, password: string, username: string) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      // Create user profile in database
      const userData: User = {
        id: result.user.uid,
        username,
        email,
        bio: "",
        createdAt: new Date().toISOString(),
      };
      
      await set(ref(database, `users/${result.user.uid}`), userData);
      setUser(userData);
      
      return result;
    } catch (error) {
      throw error;
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      return result;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      throw error;
    }
  };

  const updateProfile = async (updates: Partial<InsertUser>) => {
    if (!firebaseUser || !user) return;
    
    try {
      const updatedUser = { ...user, ...updates };
      await set(ref(database, `users/${firebaseUser.uid}`), updatedUser);
      setUser(updatedUser);
    } catch (error) {
      throw error;
    }
  };

  return {
    user,
    firebaseUser,
    loading,
    signUp,
    signIn,
    logout,
    updateProfile,
  };
}

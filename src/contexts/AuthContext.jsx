import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  RecaptchaVerifier,
  signInWithPhoneNumber
} from 'firebase/auth';
import { auth, db } from '../firebase/config';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if we are using dummy config
    const isMock = import.meta.env.VITE_FIREBASE_API_KEY === 'dummy_api_key' || !import.meta.env.VITE_FIREBASE_API_KEY;

    if (isMock) {
      // Mock auth state for testing without real Firebase
      const mockUser = localStorage.getItem('mockUser') ? JSON.parse(localStorage.getItem('mockUser')) : null;
      setCurrentUser(mockUser);
      setLoading(false);
      return () => {};
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const docRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setCurrentUser({ ...user, ...docSnap.data() });
          } else {
            setCurrentUser(user);
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          setCurrentUser(user);
        }
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const isMockEnv = import.meta.env.VITE_FIREBASE_API_KEY === 'dummy_api_key' || !import.meta.env.VITE_FIREBASE_API_KEY;

  const loginWithEmail = async (email, password) => {
    if (isMockEnv) {
      const mockUser = { uid: '123', email, name: 'Demo Farmer' };
      localStorage.setItem('mockUser', JSON.stringify(mockUser));
      setCurrentUser(mockUser);
      return { user: mockUser };
    }
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signupWithEmail = async (email, password, name) => {
    if (isMockEnv) {
      const mockUser = { uid: '123', email, name };
      localStorage.setItem('mockUser', JSON.stringify(mockUser));
      setCurrentUser(mockUser);
      return { user: mockUser };
    }
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, 'users', userCredential.user.uid), {
      name,
      email,
      createdAt: new Date().toISOString()
    });
    return userCredential;
  };

  const setupRecaptcha = (buttonId) => {
    if (isMockEnv) return;
    window.recaptchaVerifier = new RecaptchaVerifier(auth, buttonId, {
      size: 'invisible'
    });
  };

  const loginWithPhone = async (phoneNumber, appVerifier) => {
    if (isMockEnv) {
      window.confirmationResult = {
        confirm: async (otp) => {
          if (otp === '123456') {
             const mockUser = { uid: '123', phoneNumber, name: 'Demo Farmer' };
             localStorage.setItem('mockUser', JSON.stringify(mockUser));
             setCurrentUser(mockUser);
             return { user: mockUser };
          }
          throw new Error('Invalid OTP. Use 123456 for demo.');
        }
      };
      return window.confirmationResult;
    }
    return signInWithPhoneNumber(auth, phoneNumber, appVerifier);
  };

  const logout = async () => {
    if (isMockEnv) {
      localStorage.removeItem('mockUser');
      setCurrentUser(null);
      return;
    }
    return signOut(auth);
  };

  const value = {
    currentUser,
    loginWithEmail,
    signupWithEmail,
    loginWithPhone,
    setupRecaptcha,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

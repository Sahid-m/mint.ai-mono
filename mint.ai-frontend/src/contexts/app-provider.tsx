'use client';

import type { AppState, UserPreferences, User } from '@/lib/types';
import { useRouter } from 'next/navigation';
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [userPreferences, setUserPreferencesState] = useState<UserPreferences | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    try {
      const savedAuth = localStorage.getItem('isAuthenticated');
      const savedUser = localStorage.getItem('user');
      const savedWallet = localStorage.getItem('walletAddress');
      const savedPrefs = localStorage.getItem('userPreferences');

      if (savedAuth === 'true' && savedUser) {
        setIsAuthenticated(true);
        setUser(JSON.parse(savedUser));
        if (savedWallet) setWalletAddress(savedWallet);
        if (savedPrefs) {
          setUserPreferencesState(JSON.parse(savedPrefs));
        }
      }
    } catch (error) {
      console.error("Failed to parse from localStorage", error);
      // Clear corrupted storage
      logout();
    }
  }, []);

  const persistState = useCallback((auth: boolean, usr: User | null, wallet: string | null, prefs: UserPreferences | null) => {
    try {
      if (auth && usr) {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('user', JSON.stringify(usr));
        if(wallet) localStorage.setItem('walletAddress', wallet);
        if(prefs) localStorage.setItem('userPreferences', JSON.stringify(prefs));
      } else {
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('user');
        localStorage.removeItem('walletAddress');
        localStorage.removeItem('userPreferences');
      }
    } catch (error) {
       console.error("Failed to persist state to localStorage", error);
    }
  }, []);


  const login = async (email: string) => {
    try {
      const newUser: User = { email };
      
      // In a real app, we'd fetch preferences. For now, we check local storage.
      const savedPrefs = localStorage.getItem('userPreferences');
      const hasOnboarded = !!savedPrefs;

      if (!hasOnboarded) {
         toast({
          title: "Onboarding Required",
          description: "Please complete the onboarding process first.",
          variant: "destructive",
        });
        // Or redirect to signup/onboarding if they somehow try to log in
        // without an account. For now, we assume login is for onboarded users.
        await signup(email);
        return;
      }
      
      const prefs = JSON.parse(savedPrefs);
      const wallet = localStorage.getItem('walletAddress');

      setIsAuthenticated(true);
      setUser(newUser);
      setWalletAddress(wallet);
      setUserPreferencesState(prefs);
      persistState(true, newUser, wallet, prefs);

      toast({
        title: "Login Successful",
        description: "Welcome back to Mint.ai!",
      });
      router.push('/app');

    } catch (error) {
      console.error(error);
      toast({
        title: "Login Failed",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    }
  };

  const signup = async (email: string) => {
    const newUser: User = { email };
    setIsAuthenticated(true); // Temporarily authenticate to access onboarding
    setUser(newUser);
    // Don't create wallet or set preferences yet
    persistState(true, newUser, null, null);
    router.push('/onboarding');
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setWalletAddress(null);
    setUserPreferencesState(null);
    persistState(false, null, null, null);
    router.push('/auth');
  };

  const setUserPreferences = useCallback((preferences: UserPreferences) => {
      setUserPreferencesState(preferences);
      if (user && isAuthenticated) {
        persistState(true, user, walletAddress, preferences);
      }
  }, [user, walletAddress, isAuthenticated, persistState]);

  const value: AppState = {
    isAuthenticated,
    user,
    walletAddress,
    userPreferences,
    login,
    signup,
    logout,
    setUserPreferences,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

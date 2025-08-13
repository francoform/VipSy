'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AppContextType {
  isDark: boolean;
  setIsDark: (value: boolean) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
  toggleTheme: () => void;
  toggleAuth: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider = ({ children }: AppProviderProps) => {
  const [isDark, setIsDark] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // Marquer comme côté client après le montage
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Charger les préférences depuis localStorage seulement côté client
  useEffect(() => {
    if (isClient) {
      const savedTheme = localStorage.getItem('vipsy-theme');
      const savedAuth = localStorage.getItem('vipsy-auth');
      
      if (savedTheme) {
        setIsDark(savedTheme === 'dark');
      }
      
      if (savedAuth) {
        setIsLoggedIn(savedAuth === 'true');
      }
    }
  }, [isClient]);

  // Sauvegarder les changements dans localStorage seulement côté client
  useEffect(() => {
    if (isClient) {
      localStorage.setItem('vipsy-theme', isDark ? 'dark' : 'light');
    }
  }, [isDark, isClient]);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem('vipsy-auth', isLoggedIn.toString());
    }
  }, [isLoggedIn, isClient]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const toggleAuth = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const value = {
    isDark,
    setIsDark,
    isLoggedIn,
    setIsLoggedIn,
    toggleTheme,
    toggleAuth,
  };

  return (
    <AppContext.Provider value={value}>
      <div className={isDark ? 'dark' : 'light'}>
        {children}
      </div>
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
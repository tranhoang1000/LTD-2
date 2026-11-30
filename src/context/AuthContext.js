import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

const STORAGE_KEYS = {
  USER: 'eventhub_user',
  REMEMBER: 'eventhub_remember_me',
  DARK_MODE: 'eventhub_dark_mode',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const minSplashDelay = new Promise((resolve) => setTimeout(resolve, 1200));

    const loadSession = async () => {
      try {
        const [[, rawUser], [, remembered], [, darkMode]] = await AsyncStorage.multiGet([
          STORAGE_KEYS.USER,
          STORAGE_KEYS.REMEMBER,
          STORAGE_KEYS.DARK_MODE,
        ]);

        if (!active) return;

        if (rawUser && remembered === 'true') {
          try {
            setUser(JSON.parse(rawUser));
          } catch {
            await AsyncStorage.removeItem(STORAGE_KEYS.USER);
          }
        }
        setIsDarkMode(darkMode === 'true');
      } finally {
        await minSplashDelay;
        if (active) setLoading(false);
      }
    };

    loadSession();
    return () => {
      active = false;
    };
  }, []);

  const login = async (email, password, remember = false) => {
    const trimmedEmail = (email || '').trim().toLowerCase();
    if (!trimmedEmail || !password) {
      throw new Error('Please enter both email and password.');
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      throw new Error('Please enter a valid email address.');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    const nextUser = {
      name: trimmedEmail.split('@')[0],
      email: trimmedEmail,
    };
    setUser(nextUser);

    if (remember) {
      await AsyncStorage.multiSet([
        [STORAGE_KEYS.USER, JSON.stringify(nextUser)],
        [STORAGE_KEYS.REMEMBER, 'true'],
      ]);
    } else {
      await AsyncStorage.multiRemove([STORAGE_KEYS.USER, STORAGE_KEYS.REMEMBER]);
    }
    return nextUser;
  };

  const register = async (name, email, password) => {
    const trimmedName = (name || '').trim();
    const trimmedEmail = (email || '').trim().toLowerCase();

    if (!trimmedName || !trimmedEmail || !password) {
      throw new Error('Please fill in all required fields.');
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      throw new Error('Please enter a valid email address.');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    const nextUser = { name: trimmedName, email: trimmedEmail };
    setUser(nextUser);
    await AsyncStorage.multiRemove([STORAGE_KEYS.USER, STORAGE_KEYS.REMEMBER]);
    return nextUser;
  };

  const completeOnboarding = () => {
    setHasOnboarded(true);
  };

  const toggleDarkMode = async (value) => {
    const next = typeof value === 'boolean' ? value : !isDarkMode;
    setIsDarkMode(next);
    await AsyncStorage.setItem(STORAGE_KEYS.DARK_MODE, String(next));
  };

  const updateProfile = async (name) => {
    const trimmedName = (name || '').trim();
    if (!trimmedName) {
      throw new Error('Display name cannot be empty.');
    }
    const nextUser = { ...(user || {}), name: trimmedName };
    setUser(nextUser);
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(nextUser));
    return nextUser;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.multiRemove([STORAGE_KEYS.USER, STORAGE_KEYS.REMEMBER]);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        hasOnboarded,
        isDarkMode,
        login,
        register,
        logout,
        completeOnboarding,
        toggleDarkMode,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

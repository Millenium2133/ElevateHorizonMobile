import React, { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@elevate-horizon/theme-mode';
const THEME_MODES = ['system', 'light', 'dark'];

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Screens and the app navigator read the same theme choice from this provider.
  const [themeMode, setThemeMode] = useState('system');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadThemeMode = async () => {
      try {
        const storedThemeMode = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedThemeMode !== null) {
          if (!THEME_MODES.includes(storedThemeMode)) {
            throw new Error('Saved theme preference has an invalid value.');
          }
          if (isMounted) setThemeMode(storedThemeMode);
        }
      } catch (error) {
        console.error('Unable to load saved theme preference.', error);
      } finally {
        if (isMounted) setIsReady(true);
      }
    };

    loadThemeMode();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isReady) return;

    AsyncStorage.setItem(STORAGE_KEY, themeMode).catch((error) => {
      console.error('Unable to save theme preference.', error);
    });
  }, [isReady, themeMode]);

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        setThemeMode,
        isReady,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

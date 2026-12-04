import React, { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@elevate-horizon/theme-mode';
const FONT_SCALE_STORAGE_KEY = '@elevate-horizon/font-scale';
const THEME_MODES = ['system', 'light', 'dark'];
export const MIN_FONT_SCALE = 0.8;
export const MAX_FONT_SCALE = 1.4;
export const FONT_SCALE_STEP = 0.1;

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Screens and the app navigator read the same theme choice from this provider.
  const [themeMode, setThemeMode] = useState('system');
  const [isReady, setIsReady] = useState(false);
  const [fontScale, setFontScale] = useState(1);
  const [isFontScaleReady, setIsFontScaleReady] = useState(false);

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
    let isMounted = true;

    const loadFontScale = async () => {
      try {
        const storedFontScale = await AsyncStorage.getItem(FONT_SCALE_STORAGE_KEY);
        if (storedFontScale !== null) {
          const parsedFontScale = Number(storedFontScale);
          if (
            !Number.isFinite(parsedFontScale)
            || parsedFontScale < MIN_FONT_SCALE
            || parsedFontScale > MAX_FONT_SCALE
          ) {
            throw new Error('Saved font size preference has an invalid value.');
          }
          if (isMounted) setFontScale(parsedFontScale);
        }
      } catch (error) {
        console.error('Unable to load saved font size preference.', error);
      } finally {
        if (isMounted) setIsFontScaleReady(true);
      }
    };

    loadFontScale();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isFontScaleReady) return;

    AsyncStorage.setItem(FONT_SCALE_STORAGE_KEY, String(fontScale)).catch((error) => {
      console.error('Unable to save font size preference.', error);
    });
  }, [fontScale, isFontScaleReady]);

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
        fontScale,
        setFontScale,
        isFontScaleReady,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

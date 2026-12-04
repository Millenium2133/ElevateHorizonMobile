import { StatusBar } from 'expo-status-bar';
import React, { useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';
import { lightTheme, darkTheme, scaleThemeFonts } from './theme';
import { ThemeContext, ThemeProvider } from './ThemeContext';
import { AccountProvider } from './AccountContext';
import { AudioSettingsProvider } from './AudioSettingsContext';
import { EventsProvider } from './EventsContext';

import AppAudio from './components/AppAudio';
import MainTabs from './navigation/MainTabs';
import AccountRegistrationScreen from './screens/AccountRegistrationScreen';
import AccountScreen from './screens/AccountScreen';
import EventDetailsScreen from './screens/EventDetailsScreen';
import RegistrationScreen from './screens/RegistrationScreen';

const Stack = createNativeStackNavigator();

function AppNavigation() {
  const colorScheme = useColorScheme();
  const { themeMode, fontScale } = useContext(ThemeContext);
  // Follow the device appearance only when the user has not chosen a theme.
  const isDark = themeMode === 'system'
    ? colorScheme === 'dark'
    : themeMode === 'dark';
  const activeTheme = useMemo(
    () => scaleThemeFonts(isDark ? darkTheme : lightTheme, fontScale),
    [fontScale, isDark]
  );

  return (
    <PaperProvider theme={activeTheme}>
      <NavigationContainer theme={activeTheme}>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
          <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
          <Stack.Screen name="Registration" component={RegistrationScreen} />
          <Stack.Screen name="AccountRegistration" component={AccountRegistrationScreen} />
          <Stack.Screen name="Account" component={AccountScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}

export default function App() {
  // Keep app-wide state and audio mounted above navigation so every screen can use them.
  return (
    <ThemeProvider>
      <AccountProvider>
        <AudioSettingsProvider>
          <EventsProvider>
            <AppAudio>
              <AppNavigation />
            </AppAudio>
          </EventsProvider>
        </AudioSettingsProvider>
      </AccountProvider>
    </ThemeProvider>
  );
}

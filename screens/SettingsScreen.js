import React, { useContext } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { Button, Card, RadioButton, Switch, Text, useTheme } from 'react-native-paper';
import { AccountContext } from '../AccountContext';
import { AudioSettingsContext } from '../AudioSettingsContext';
import {
  FONT_SCALE_STEP,
  MAX_FONT_SCALE,
  MIN_FONT_SCALE,
  ThemeContext,
} from '../ThemeContext';
import ScreenHeader from '../components/ScreenHeader';
import useResponsiveLayout from '../hooks/useResponsiveLayout';
import { settingsStyles as styles } from '../styles/screenStyles';

export default function SettingsScreen({ navigation }) {
  const {
    account,
    isReady: accountIsReady,
    error: accountError,
    removeAccount,
  } = useContext(AccountContext);
  const {
    themeMode,
    setThemeMode,
    isReady: themeIsReady,
    fontScale,
    setFontScale,
    isFontScaleReady,
  } = useContext(ThemeContext);
  const { settings, updateSettings, isReady } = useContext(AudioSettingsContext);
  const { colors } = useTheme();
  const { isLargeScreen } = useResponsiveLayout();

  const confirmRemoveAccount = () => {
    Alert.alert(
      'Remove account from this device?',
      'This only removes the saved account details from this device. It does not delete your backend account; inactive backend accounts are removed automatically.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove Account',
          style: 'destructive',
          onPress: async () => {
            try {
              await removeAccount();
            } catch (error) {
              console.error('Unable to remove saved account details.', error);
              Alert.alert(
                'Could not remove account',
                'Saved account details could not be removed from this device. Please try again.'
              );
            }
          },
        },
      ]
    );
  };

  return (
    <>
      <ScreenHeader title="Settings" />
      <ScrollView
        style={[styles.screen, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.container}
      >
        <View style={[styles.settingsRow, isLargeScreen && styles.settingsRowWide]}>
          <Card style={isLargeScreen && styles.settingsColumn}>
            <Card.Content>
              <Text variant="titleLarge">Theme</Text>
              <RadioButton.Group onValueChange={setThemeMode} value={themeMode}>
                <RadioButton.Item
                  accessibilityLabel="System theme"
                  disabled={!themeIsReady}
                  label="System"
                  value="system"
                />
                <RadioButton.Item
                  accessibilityLabel="Light theme"
                  disabled={!themeIsReady}
                  label="Light"
                  value="light"
                />
                <RadioButton.Item
                  accessibilityLabel="Dark theme"
                  disabled={!themeIsReady}
                  label="Dark"
                  value="dark"
                />
              </RadioButton.Group>
              <View style={styles.textSizeControl}>
                <Text variant="titleMedium">Text size: {Math.round(fontScale * 100)}%</Text>
                <Text variant="bodySmall">Adjusts text throughout the app.</Text>
                <Slider
                  accessibilityLabel={`Text size, ${Math.round(fontScale * 100)} percent`}
                  accessibilityHint="Adjusts the size of text throughout the app"
                  disabled={!isFontScaleReady}
                  maximumTrackTintColor={colors.outlineVariant}
                  maximumValue={MAX_FONT_SCALE}
                  minimumTrackTintColor={colors.primary}
                  minimumValue={MIN_FONT_SCALE}
                  onValueChange={setFontScale}
                  step={FONT_SCALE_STEP}
                  style={styles.slider}
                  thumbTintColor={colors.primary}
                  value={fontScale}
                />
              </View>
            </Card.Content>
          </Card>

          <Card style={isLargeScreen && styles.settingsColumn}>
            <Card.Content>
              <Text variant="titleLarge">Audio</Text>

              {/* Wait for saved preferences before enabling controls that could overwrite them. */}
              <View style={styles.audioControl}>
                <View style={styles.audioToggleRow}>
                  <View style={styles.audioLabel}>
                    <Text variant="titleMedium">Background music</Text>
                    <Text variant="bodySmall">Music while you use the app</Text>
                  </View>
                  <Switch
                    accessibilityLabel="Enable background music"
                    accessibilityHint="Turns background music on or off"
                    disabled={!isReady}
                    value={settings.musicEnabled}
                    onValueChange={(musicEnabled) => updateSettings({ musicEnabled })}
                  />
                </View>
                <Text variant="labelLarge" style={styles.volumeLabel}>
                  Volume: {Math.round(settings.musicVolume * 100)}%
                </Text>
                {isReady ? (
                  <Slider
                    accessibilityLabel={`Background music volume, ${Math.round(settings.musicVolume * 100)} percent`}
                    accessibilityHint="Adjusts the background music volume"
                    disabled={!settings.musicEnabled}
                    maximumTrackTintColor={colors.outlineVariant}
                    maximumValue={1}
                    minimumTrackTintColor={colors.primary}
                    minimumValue={0}
                    onValueChange={(musicVolume) => updateSettings({ musicVolume })}
                    step={0.01}
                    style={styles.slider}
                    thumbTintColor={colors.primary}
                    value={settings.musicVolume}
                  />
                ) : (
                  <Text variant="bodySmall">Loading saved audio settings...</Text>
                )}
              </View>

              <View style={styles.audioControl}>
                <View style={styles.audioToggleRow}>
                  <View style={styles.audioLabel}>
                    <Text variant="titleMedium">Tap sounds</Text>
                    <Text variant="bodySmall">Sound when you tap the screen</Text>
                  </View>
                  <Switch
                    accessibilityLabel="Enable tap sounds"
                    accessibilityHint="Turns tap sounds on or off"
                    disabled={!isReady}
                    value={settings.tapEnabled}
                    onValueChange={(tapEnabled) => updateSettings({ tapEnabled })}
                  />
                </View>
                <Text variant="labelLarge" style={styles.volumeLabel}>
                  Volume: {Math.round(settings.tapVolume * 100)}%
                </Text>
                {isReady ? (
                  <Slider
                    accessibilityLabel={`Tap sound volume, ${Math.round(settings.tapVolume * 100)} percent`}
                    accessibilityHint="Adjusts the tap sound volume"
                    disabled={!settings.tapEnabled}
                    maximumTrackTintColor={colors.outlineVariant}
                    maximumValue={1}
                    minimumTrackTintColor={colors.primary}
                    minimumValue={0}
                    onValueChange={(tapVolume) => updateSettings({ tapVolume })}
                    step={0.01}
                    style={styles.slider}
                    thumbTintColor={colors.primary}
                    value={settings.tapVolume}
                  />
                ) : (
                  <Text variant="bodySmall">Loading saved audio settings...</Text>
                )}
              </View>
            </Card.Content>
          </Card>
        </View>

        <Card>
          <Card.Content>
            <Text variant="titleLarge">Account</Text>
            <Text variant="bodyMedium" style={styles.accountDescription}>
              {account
                ? `Saved account: ${account.name}. Event forms will use these details.`
                : 'Create an account to register for community events.'}
            </Text>
            {accountError && (
              <Text accessibilityRole="alert" style={{ color: colors.error }}>
                Could not load saved account details: {accountError.message}
              </Text>
            )}
            <Button
              accessibilityLabel={account ? `Open account for ${account.name}` : 'Create a community account'}
              accessibilityHint={account ? 'Opens account details and registration options' : 'Opens the account creation form'}
              disabled={!accountIsReady}
              onPress={() => navigation.navigate(account ? 'Account' : 'AccountRegistration')}
              mode="contained"
            >
              {account ? account.name : 'Create Account'}
            </Button>
            {account && (
              <Button
                accessibilityLabel="Remove account from this device"
                accessibilityHint="Removes saved account details from this device without deleting the backend account"
                disabled={!accountIsReady}
                mode="outlined"
                onPress={confirmRemoveAccount}
                textColor={colors.error}
              >
                Remove Account from Device
              </Button>
            )}
          </Card.Content>
        </Card>
      </ScrollView>
    </>
  );
}
import React, { useContext, useEffect, useState } from 'react';
import { Alert, ScrollView } from 'react-native';
import { Button, Text, TextInput, useTheme } from 'react-native-paper';
import { AccountContext } from '../AccountContext';
import { EventsContext } from '../EventsContext';
import { createRegistration, createUser } from '../services/apiClient';
import ScreenHeader from '../components/ScreenHeader';
import { playErrorSound } from '../services/audioFeedback';
import { isPastEvent } from '../utils/eventStatus';
import { registrationStyles as styles } from '../styles/screenStyles';

export default function RegistrationScreen({ route, navigation }) {
  const { event: routeEvent } = route.params;
  const { account, isReady: accountIsReady } = useContext(AccountContext);
  const { events } = useContext(EventsContext);
  const event = events.find((item) => String(item.id) === String(routeEvent.id)) ?? routeEvent;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [createdGuestUser, setCreatedGuestUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const { colors } = useTheme();
  const isPast = isPastEvent(event);

  useEffect(() => {
    if (!accountIsReady || !account) return;
    setName(account.name);
    setEmail(account.email);
  }, [account, accountIsReady]);

  const register = async () => {
    // Trim surrounding whitespace before validating and sending the form fields.
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError('Enter your full name.');
      playErrorSound();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Enter a valid email address.');
      playErrorSound();
      return;
    }
    // Keep unavailable events from being submitted even if this handler runs directly.
    if (isPast) {
      setError('This event has already happened and is no longer accepting registrations.');
      playErrorSound();
      return;
    }
    if (event.isCancelled || event.spotsRemaining <= 0) {
      setError('This event is no longer accepting registrations.');
      playErrorSound();
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      if (!account && !createdGuestUser) {
        const profile = {
          name: trimmedName,
          email: trimmedEmail,
          phone: '',
        };
        await createUser(profile);
        setCreatedGuestUser(profile);
      }

      // Call the API helper. It sends POST /registrations to the configured backend
      // with eventId, name, and email in the JSON request body.
      await createRegistration({
        eventId: event.id,
        name: trimmedName,
        email: trimmedEmail,
      });
      Alert.alert(
        'Registration submitted',
        `You are registered for ${event.title}.`,
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <ScreenHeader title="Registration" navigation={navigation} showBack />
      <ScrollView
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text variant="titleMedium">Register for {event.title}</Text>
        {event.spotsRemaining <= 0 && (
          <Text accessibilityRole="alert" style={{ color: colors.error }}>
            This event is full and no longer accepting registrations.
          </Text>
        )}
        {isPast && (
          <Text accessibilityRole="alert" style={{ color: colors.error }}>
            This event has already happened and is no longer accepting registrations.
          </Text>
        )}
        {!accountIsReady ? (
          <Text variant="bodySmall">Loading saved account details...</Text>
        ) : account ? (
          <Text variant="bodySmall">Saved account details are filled in; you can edit them.</Text>
        ) : null}
        {error && (
          <Text accessibilityRole="alert" style={{ color: colors.error }}>
            {error}
          </Text>
        )}
        <TextInput
          accessibilityLabel="Full name"
          accessibilityHint="Enter the name for this event registration"
          disabled={!accountIsReady || Boolean(createdGuestUser)}
          label="Full Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
        <TextInput
          accessibilityLabel="Email address"
          accessibilityHint="Enter your email address"
          label="Email"
          disabled={!accountIsReady || Boolean(createdGuestUser)}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          style={styles.input}
        />
        <Button
          accessibilityLabel={createdGuestUser ? 'Retry event registration' : 'Submit registration'}
          accessibilityHint={createdGuestUser
            ? 'Retries the event registration using the profile that was already created'
            : 'Submits your event registration'}
          mode="contained"
          loading={isSubmitting}
          disabled={!accountIsReady || isSubmitting || isPast || event.isCancelled || event.spotsRemaining <= 0}
          onPress={register}
        >
          {createdGuestUser ? 'Retry Registration' : 'Submit Registration'}
        </Button>
        {createdGuestUser && (
          <Text variant="bodySmall">
            Your profile was created. Retry registration to finish signing up.
          </Text>
        )}
      </ScrollView>
    </>
  );
}
import React, { useContext } from 'react';
import { Alert, ScrollView } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import { EventsContext } from '../EventsContext';
import ScreenHeader from '../components/ScreenHeader';
import { playErrorSound } from '../services/audioFeedback';
import { isPastEvent } from '../utils/eventStatus';
import { eventDetailsStyles as styles } from '../styles/screenStyles';

export default function EventDetailsScreen({ route, navigation }) {
  const { event: routeEvent } = route.params;
  const { events } = useContext(EventsContext);
  const event = events.find((item) => String(item.id) === String(routeEvent.id)) ?? routeEvent;
  const isFull = event.spotsRemaining <= 0;
  const isPast = isPastEvent(event);
  const cannotRegister = isFull || isPast;
  const { colors } = useTheme();

  return (
    <>
      <ScreenHeader title="Event Details" navigation={navigation} showBack />
      <ScrollView
        style={[styles.screen, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.container}
      >
        <Text variant="headlineMedium">{event.title}</Text>
        {/* Use formatted API labels when present, with raw fixture values as fallback. */}
        <Text>Date: {event.displayDate ?? event.date}</Text>
        <Text>Time: {event.displayTime ?? event.time}</Text>
        <Text>Location: {event.location}</Text>
        <Text>Category: {event.category}</Text>
        <Text>Spots Remaining: {event.spotsRemaining}</Text>
        {isFull && (
          <Text accessibilityRole="alert" style={{ color: colors.error }}>
            This event is full and no longer accepting registrations.
          </Text>
        )}
        {isPast && (
          <Text accessibilityRole="alert" style={{ color: colors.error }}>
            This event has already happened and is no longer accepting registrations.
          </Text>
        )}
        <Text style={styles.description}>{event.description}</Text>
        <Button
          accessibilityLabel={
            isPast
              ? `${event.title} has already happened`
              : isFull
                ? `${event.title} is full`
                : `Register for ${event.title}`
          }
          accessibilityHint={
            cannotRegister
              ? 'Shows that registration is unavailable'
              : 'Opens the event registration form'
          }
          disabled={cannotRegister}
          mode="contained"
          onPress={() => {
            if (isPast) {
              playErrorSound();
              Alert.alert(
                'Event has passed',
                `${event.title} has already happened and is no longer accepting registrations.`
              );
              return;
            }
            if (isFull) {
              playErrorSound();
              Alert.alert('Event full', `${event.title} is full and no longer accepting registrations.`);
              return;
            }
            navigation.navigate('Registration', { event });
          }}
        >
          {isPast ? 'Event Has Passed' : isFull ? 'Event Full' : 'Register'}
        </Button>
      </ScrollView>
    </>
  );
}
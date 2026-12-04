import { StyleSheet } from 'react-native';

// Shared style groups keep screen layout definitions out of the rendering components.
export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 1200,
    padding: 16,
    gap: 16,
  },
  eventsGrid: {
    gap: 12,
  },
  eventsGridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  eventGridItem: {
    width: '100%',
  },
  eventGridItemWide: {
    width: '48%',
  },
  introCard: {
    minHeight: 190,
    justifyContent: 'center',
  },
  introCardWide: {
    minHeight: 144,
  },
  logo: {
    alignSelf: 'center',
    width: 168,
    height: 66,
    marginBottom: 12,
  },
  introTitle: {
    marginBottom: 12,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eventCard: {
    marginBottom: 4,
  },
  fullEventCard: {
    opacity: 0.5,
  },
  eventContent: {
    gap: 8,
  },
  eventHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  eventTitle: {
    flex: 1,
    minWidth: 0,
  },
  eventCategory: {
    flexShrink: 0,
  },
  status: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 16,
  },
});

export const eventsStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  filters: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 1120,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    gap: 8,
  },
  categoryFilters: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 4,
  },
  list: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 1120,
    padding: 16,
  },
  gridItem: {
    flex: 1,
  },
  gridColumn: {
    gap: 12,
  },
  card: {
    marginBottom: 12,
  },
  fullCard: {
    opacity: 0.5,
  },
  status: {
    alignItems: 'center',
    gap: 8,
    padding: 16,
  },
});

export const eventCardImageStyles = StyleSheet.create({
  image: {
    width: '100%',
    height: 96,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
});

export const settingsStyles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    padding: 16,
    gap: 16,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 1120,
  },
  settingsRow: {
    gap: 16,
  },
  settingsRowWide: {
    flexDirection: 'row',
  },
  settingsColumn: {
    flex: 1,
  },
  textSizeControl: {
    marginTop: 16,
  },
  audioControl: {
    marginTop: 16,
  },
  audioToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  audioLabel: {
    flex: 1,
    marginRight: 12,
  },
  accountDescription: {
    marginVertical: 12,
  },
  volumeLabel: {
    marginTop: 8,
  },
  slider: {
    width: '100%',
    height: 40,
  },
});

export const eventDetailsStyles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 760,
    padding: 20,
    gap: 10,
  },
  description: {
    marginVertical: 10,
  },
});

export const registrationStyles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 760,
    padding: 20,
    gap: 8,
  },
  input: {
    marginBottom: 15,
  },
});

export const accountRegistrationStyles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 680,
    padding: 20,
    gap: 12,
  },
  input: {
    marginTop: 4,
  },
});

export const accountStyles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 760,
    padding: 16,
    gap: 16,
  },
  cardContent: {
    gap: 12,
  },
});

export const loadingStyles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export const errorStyles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export const screenHeaderStyles = StyleSheet.create({
  header: {
    backgroundColor: '#424754',
  },
});

export const navigationStyles = StyleSheet.create({
  bottomBar: {
    backgroundColor: '#424754',
  },
});

export const appAudioStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

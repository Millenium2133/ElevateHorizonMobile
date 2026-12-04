# Elevate Horizon Mobile

**Author:** Hamish Gordon (Student ID: 881752758)  
**Course:** ICT40120 – Certificate IV in Information Technology  
**Repository:** [ElevateHorizonMobile](https://github.com/Millenium2133/ElevateHorizonMobile.git)  
**Status:** Complete (MVP Handover Ready)

---

## Overview

**Elevate Horizon Mobile** is a Minimum Viable Product (MVP) mobile application built for **Elevate Horizon Connect**, a local council community group that runs programs such as yoga, walking clubs, trivia nights, movie screenings, and live music events.

Previously, event details and registrations were handled manually through spreadsheets and email, causing delays, duplicated data, and heavy administrative overhead for council staff. This application provides residents with a clean, accessible way to discover upcoming events, filter by category or keyword, and register directly from their mobile or tablet devices.

---

## Key Features

- **Event Discovery (Home & Events):** View today's featured events on the Home screen or browse the full schedule on the Events screen.
- **Search & Filtering:** Filter events by keyword, date, or category, complete with a **Clear Filters** button to quickly reset search criteria.
- **Event Details & Registration:** View full descriptions, times, and locations for any event, and submit registrations via a validated form with clear success and error feedback.
- **Remote Data Integration:** Fetches live event data and submits registrations asynchronously (`fetch` + `async/await`), supported by dedicated loading spinners and user-friendly error screens with a **Retry** option.
- **Accessibility & Personalisation (Settings):**
  - **Adjustable Text Size:** Scales typography across the app for improved readability.
  - **Light & Dark Themes:** Full theme switching with WCAG AA contrast compliance.
  - **Sound Toggle:** Enable or disable UI audio feedback.
  - **Persistent Preferences:** All user settings are saved locally via `AsyncStorage` and automatically restored when the app restarts.
- **Responsive Layout:** Adapts seamlessly between mobile (portrait) and tablet (landscape) orientations.

---

## Tech Stack

- **Framework:** React Native (Expo)
- **UI Component Library:** React Native Paper (Material Design + Material Community Icons)
- **Navigation:** React Navigation (Bottom Tabs + Native Stack)
- **Data & Storage:** Fetch API (`async/await`) for remote JSON endpoints, `@react-native-async-storage/async-storage` for local settings persistence
- **Version Control:** Git & GitHub

---

## Getting Started (Running & Testing Locally)

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [Expo Go](https://expo.dev/go) installed on an iOS or Android device, or an Android/iOS emulator set up locally

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Millenium2133/ElevateHorizonMobile.git
   cd ElevateHorizonMobile
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the Expo development server:**
   ```bash
   npx expo start
   ```

4. **Launch the app:**
   - **Physical Device:** Scan the QR code displayed in the terminal using the Expo Go app (Android) or Camera app (iOS).
   - **Emulator:** Press `a` in the terminal to open on an Android Emulator, or `i` for an iOS Simulator.

---

## Testing & Verification Notes

The application has undergone peer review and functional testing across the following core areas:

- **Navigation:** Verified smooth transitions across bottom tabs (`Home`, `Events`, `Settings`) and stack screens (`Event Details`, `Registration`), including back-navigation behaviour.
- **Remote Data & Error Handling:** Confirmed live data fetching, registration submission handling, loading indicators, and error recovery via the Retry action.
- **Settings Persistence:** Verified that theme selection, font scaling, and sound preferences persist across full app restarts.
- **Peer Review Improvements:** Implemented a one-tap **Clear Filters** button, ensured theme persistence on startup via `AsyncStorage`, and refined bottom padding for improved visual spacing when scrolling event lists.

---

## Future Roadmap (Post-MVP)

- **Admin & Volunteer Portal:** Authenticated views for council staff to create, edit, and manage events directly in-app.
- **Push Notifications:** Automated reminders for registered events and schedule updates.
- **Calendar Integration:** Option to export registered events directly to the user's device calendar.
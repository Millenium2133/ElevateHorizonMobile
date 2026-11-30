import { playErrorSound } from './audioFeedback';

// Base address for the REST API. EXPO_PUBLIC_API_URL allows the app to use a
// local, staging, or production backend instead of the hosted default.
const API_BASE_URL = (
  process.env.EXPO_PUBLIC_API_URL ?? 'https://grmobile.onrender.com'
).replace(/\/+$/, '');

// Stop waiting for a slow or unavailable backend after 45 seconds.
const REQUEST_TIMEOUT_MS = 45000;

// Custom error type so screen code can display the backend message or status.
export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// Shared HTTP function for all API calls. Paths are appended to API_BASE_URL.
async function requestJson(path, { method = 'GET', body } = {}) {
  // AbortController lets the timeout cancel the fetch request.
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  // Tell the backend that the app accepts JSON responses.
  const headers = { Accept: 'application/json' };

  // JSON request bodies need a content-type header; GET requests send no body.
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  try {
    // fetch sends the HTTP request to the combined URL and waits for a response.
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });

    // Read the raw text first because a backend may return non-JSON or empty responses.
    const responseText = await response.text();
    let responseBody = null;

    // Parse JSON when a response has content. Invalid JSON is an API error.
    if (responseText) {
      try {
        responseBody = JSON.parse(responseText);
      } catch {
        if (response.ok) {
          throw new ApiError('The server returned an invalid response.', response.status);
        }
      }
    }

    // HTTP 4xx/5xx responses include an error message or a generic status message.
    if (!response.ok) {
      const message = typeof responseBody?.message === 'string'
        ? responseBody.message
        : typeof responseBody?.error === 'string'
          ? responseBody.error
          : `The request failed (${response.status}).`;
      throw new ApiError(message, response.status);
    }

    // A successful request returns the parsed JSON for the caller to use.
    return responseBody;
  } catch (error) {
    playErrorSound();

    // Preserve API errors thrown above instead of replacing them with connection text.
    if (error instanceof ApiError) throw error;

    // Controller.abort() produces an AbortError after the timeout expires.
    if (error.name === 'AbortError') {
      throw new ApiError('The server took too long to respond. Please try again.');
    }

    // Network, DNS, or offline failures reach this fallback.
    throw new ApiError('Unable to connect to the server. Check your connection and try again.');
  } finally {
    // Clear the timer so it cannot abort a request that has already finished.
    clearTimeout(timeout);
  }
}

function formatDate(date) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return date;

  // Format date-only values in UTC so local timezone offsets cannot change the day.
  const [, year, month, day] = match;
  return new Intl.DateTimeFormat('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))));
}

function formatTime(time) {
  const match = /^(\d{2}):(\d{2})$/.exec(time);
  if (!match) return time;

  const [, hours, minutes] = match;
  return new Intl.DateTimeFormat('en-AU', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(2020, 0, 1, Number(hours), Number(minutes))));
}

function normalizeEvent(event, index) {
  if (
    event === null
    || typeof event !== 'object'
    || !['number', 'string'].includes(typeof event.id)
    || typeof event.title !== 'string'
    || typeof event.date !== 'string'
    || typeof event.startTime !== 'string'
  ) {
    throw new ApiError(`The event at position ${index + 1} has an invalid format.`);
  }

  // Preserve the server fields and add display strings for the event cards and details.
  const times = [event.startTime, event.endTime]
    .filter((time) => typeof time === 'string' && time.length > 0)
    .map(formatTime);

  return {
    ...event,
    displayDate: formatDate(event.date),
    displayTime: typeof event.time === 'string'
      ? event.time
      : times.join(' - '),
  };
}

export async function getEvents() {
  // GET /events loads the event list used by EventsContext and the event screens.
  const response = await requestJson('/events');
  if (!Array.isArray(response)) {
    throw new ApiError('The server returned an invalid events list.');
  }

  // Convert raw backend event objects into objects with display date/time strings.
  return response.map(normalizeEvent);
}

// POST /registrations creates an event signup. The object becomes a JSON request body.
export function createRegistration(registration) {
  return requestJson('/registrations', {
    method: 'POST',
    body: registration,
  });
}

// POST /users creates a community member account on the backend.
export function createUser(user) {
  return requestJson('/users', {
    method: 'POST',
    body: user,
  });
}

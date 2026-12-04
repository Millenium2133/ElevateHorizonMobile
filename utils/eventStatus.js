export function isPastEvent(event, now = new Date()) {
  if (!event || typeof event.date !== 'string') return false;

  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(event.date);
  if (!dateMatch) return false;

  const [, year, month, day] = dateMatch;
  const time = event.endTime || event.startTime;
  const timeMatch = typeof time === 'string'
    ? /^(\d{2}):(\d{2})$/.exec(time)
    : null;

  const [hours, minutes] = timeMatch
    ? [Number(timeMatch[1]), Number(timeMatch[2])]
    : [0, 0];

  const eventEnd = new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    hours,
    minutes
  );

  return eventEnd < now;
}

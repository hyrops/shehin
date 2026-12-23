export interface CountdownState {
  days: string;
  hours: string;
  mins: string;
  secs: string;
  isPast: boolean;
  label: string;
}

export interface WishValidationResult {
  valid: boolean;
  nameError: string;
  messageError: string;
}

export interface CalendarEventInput {
  title: string;
  startUtc: string;
  endUtc: string;
  location: string;
  details: string;
}

export function padTwo(value: number): string {
  const safe = Math.max(0, Math.floor(value));
  return safe < 10 ? `0${safe}` : String(safe);
}

export function getCountdown(targetIso: string, nowMs: number = Date.now()): CountdownState {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) {
    return {
      days: '00',
      hours: '00',
      mins: '00',
      secs: '00',
      isPast: false,
      label: 'Counting Down',
    };
  }

  const diffMs = targetMs - nowMs;
  const isPast = diffMs <= 0;
  const absSeconds = Math.floor(Math.abs(diffMs) / 1000);

  const daysNum = Math.floor(absSeconds / 86400);
  const hoursNum = Math.floor((absSeconds % 86400) / 3600);
  const minsNum = Math.floor((absSeconds % 3600) / 60);
  const secsNum = absSeconds % 60;

  return {
    days: padTwo(daysNum),
    hours: padTwo(hoursNum),
    mins: padTwo(minsNum),
    secs: padTwo(secsNum),
    isPast,
    label: isPast ? 'Together For' : 'Counting Down',
  };
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function validateWish(name: string, message: string): WishValidationResult {
  const trimmedName = name.trim();
  const trimmedMsg = message.trim();
  let nameError = '';
  let messageError = '';

  if (!trimmedName) {
    nameError = 'Please enter your name.';
  } else if (trimmedName.length > 60) {
    nameError = 'Name must be 60 characters or fewer.';
  }

  if (!trimmedMsg) {
    messageError = 'Please write a short blessing or message.';
  } else if (trimmedMsg.length > 500) {
    messageError = 'Message must be 500 characters or fewer.';
  }

  return {
    valid: !nameError && !messageError,
    nameError,
    messageError,
  };
}

export function formatWishTimestamp(ts: number): string {
  const date = new Date(ts);
  if (Number.isNaN(date.getTime())) return '';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = date.getDate();
  const month = months[date.getMonth()];
  let hours = date.getHours();
  const minutes = padTwo(date.getMinutes());
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  if (hours === 0) hours = 12;
  return `${day} ${month}, ${hours}:${minutes} ${ampm}`;
}

export function buildGoogleMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query.trim())}`;
}

export function buildGoogleCalendarUrl(event: CalendarEventInput): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${event.startUtc}/${event.endUtc}`,
    location: event.location,
    details: event.details,
  });
  return `https://www.google.com/calendar/render?${params.toString()}`;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export function buildIcsContent(event: CalendarEventInput, uid = 'shehin-sulekha-2027@wedding'): string {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shehin and Sulekha Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTART:${event.startUtc}`,
    `DTEND:${event.endUtc}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    `DESCRIPTION:${escapeIcsText(event.details)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

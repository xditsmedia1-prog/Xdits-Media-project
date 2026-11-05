/**
 * Calendar Invite Generator & Timezone Utilities
 * Supports Google Calendar, Outlook Web, Office 365, Yahoo Calendar, and standard RFC 5545 .ics downloads.
 */

export interface BookingEventDetails {
  title: string;
  description: string;
  location: string;
  dateStr: string; // "YYYY-MM-DD"
  timeStr: string; // "HH:mm" (24-hour)
  timeZone: string; // e.g. "America/New_York"
  durationMinutes?: number;
  attendeeName?: string;
  attendeeEmail?: string;
  organizerName?: string;
  organizerEmail?: string;
}

export interface TimezoneOption {
  value: string;
  label: string;
  region: string;
  offset: string;
}

/**
 * Standard list of popular global timezones with friendly region labels
 */
export const POPULAR_TIMEZONES: TimezoneOption[] = [
  // North & South America
  { value: 'America/New_York', label: 'New York / Eastern Time (ET)', region: 'Americas', offset: 'UTC-5 / UTC-4' },
  { value: 'America/Chicago', label: 'Chicago / Central Time (CT)', region: 'Americas', offset: 'UTC-6 / UTC-5' },
  { value: 'America/Denver', label: 'Denver / Mountain Time (MT)', region: 'Americas', offset: 'UTC-7 / UTC-6' },
  { value: 'America/Los_Angeles', label: 'Los Angeles / Pacific Time (PT)', region: 'Americas', offset: 'UTC-8 / UTC-7' },
  { value: 'America/Toronto', label: 'Toronto / Eastern Time', region: 'Americas', offset: 'UTC-5 / UTC-4' },
  { value: 'America/Vancouver', label: 'Vancouver / Pacific Time', region: 'Americas', offset: 'UTC-8 / UTC-7' },
  { value: 'America/Sao_Paulo', label: 'São Paulo / Brasília Time (BRT)', region: 'Americas', offset: 'UTC-3' },

  // Europe & UK
  { value: 'Europe/London', label: 'London / Dublin / Lisbon (GMT/BST)', region: 'Europe', offset: 'UTC+0 / UTC+1' },
  { value: 'Europe/Paris', label: 'Paris / Berlin / Rome / Madrid (CET/CEST)', region: 'Europe', offset: 'UTC+1 / UTC+2' },
  { value: 'Europe/Amsterdam', label: 'Amsterdam / Brussels (CET)', region: 'Europe', offset: 'UTC+1 / UTC+2' },
  { value: 'Europe/Athens', label: 'Athens / Helsinki / Bucharest (EET)', region: 'Europe', offset: 'UTC+2 / UTC+3' },

  // Middle East & Africa
  { value: 'Asia/Dubai', label: 'Dubai / Abu Dhabi (Gulf Standard Time - GST)', region: 'Middle East', offset: 'UTC+4' },
  { value: 'Asia/Riyadh', label: 'Riyadh / Saudi Arabia (AST)', region: 'Middle East', offset: 'UTC+3' },
  { value: 'Africa/Cairo', label: 'Cairo / Egypt (EEST)', region: 'Africa', offset: 'UTC+2' },
  { value: 'Africa/Johannesburg', label: 'Johannesburg / South Africa (SAST)', region: 'Africa', offset: 'UTC+2' },

  // Asia & Oceania
  { value: 'Asia/Kolkata', label: 'India / Mumbai / Delhi (IST)', region: 'Asia-Pacific', offset: 'UTC+5:30' },
  { value: 'Asia/Singapore', label: 'Singapore / Malaysia / Manila (SGT)', region: 'Asia-Pacific', offset: 'UTC+8' },
  { value: 'Asia/Hong_Kong', label: 'Hong Kong (HKT)', region: 'Asia-Pacific', offset: 'UTC+8' },
  { value: 'Asia/Tokyo', label: 'Tokyo / Seoul (JST/KST)', region: 'Asia-Pacific', offset: 'UTC+9' },
  { value: 'Australia/Sydney', label: 'Sydney / Melbourne (AEST/AEDT)', region: 'Oceania', offset: 'UTC+10 / UTC+11' },
  { value: 'Australia/Perth', label: 'Perth / Western Australia (AWST)', region: 'Oceania', offset: 'UTC+8' },
  { value: 'Pacific/Auckland', label: 'Auckland / New Zealand (NZST/NZDT)', region: 'Oceania', offset: 'UTC+12 / UTC+13' },
];

/**
 * Detect user's current local timezone
 */
export function getDetectedTimezone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && typeof tz === 'string') return tz;
  } catch {
    // Fallback
  }
  return 'America/New_York';
}

/**
 * Format an IANA timezone into a human-readable display string
 */
export function getTimezoneDisplay(timeZone: string): string {
  const match = POPULAR_TIMEZONES.find((t) => t.value === timeZone);
  if (match) return match.label;
  return timeZone.replace(/_/g, ' ');
}

/**
 * Parse a given local Date string ("YYYY-MM-DD") and 24-hr Time string ("HH:mm")
 * in the specified IANA timezone, and return exact UTC Date objects.
 */
export function parseZonedDateTime(
  dateStr: string,
  timeStr: string,
  timeZone: string,
  durationMinutes: number = 30
): { startUtc: Date; endUtc: Date } {
  const [year, month, day] = dateStr.split('-').map(Number);
  const [hour, minute] = timeStr.split(':').map(Number);

  // Initial naive UTC reference
  const utcGuess = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));

  try {
    const dtf = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hour12: false,
    });

    const parts = dtf.formatToParts(utcGuess);
    const getPart = (type: string) => Number(parts.find((p) => p.type === type)?.value || 0);

    const tzYear = getPart('year');
    const tzMonth = getPart('month');
    const tzDay = getPart('day');
    let tzHour = getPart('hour');
    if (tzHour === 24) tzHour = 0;
    const tzMinute = getPart('minute');

    const tzDateAsUtc = Date.UTC(tzYear, tzMonth - 1, tzDay, tzHour, tzMinute, 0);
    const offsetMs = tzDateAsUtc - utcGuess.getTime();

    const startUtc = new Date(utcGuess.getTime() - offsetMs);
    const endUtc = new Date(startUtc.getTime() + durationMinutes * 60 * 1000);

    return { startUtc, endUtc };
  } catch {
    // Graceful fallback to browser local
    const startUtc = new Date(year, month - 1, day, hour, minute);
    const endUtc = new Date(startUtc.getTime() + durationMinutes * 60 * 1000);
    return { startUtc, endUtc };
  }
}

/**
 * Format date for Google Calendar and iCal (YYYYMMDDTHHmmssZ)
 */
function formatUtcForIcal(date: Date): string {
  return date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');
}

/**
 * Generate 1-click Google Calendar URL
 */
export function getGoogleCalendarUrl(details: BookingEventDetails): string {
  const { startUtc, endUtc } = parseZonedDateTime(
    details.dateStr,
    details.timeStr,
    details.timeZone,
    details.durationMinutes || 30
  );

  const start = formatUtcForIcal(startUtc);
  const end = formatUtcForIcal(endUtc);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: details.title,
    dates: `${start}/${end}`,
    details: details.description,
    location: details.location,
    ctz: details.timeZone,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generate 1-click Outlook.com Calendar URL
 */
export function getOutlookCalendarUrl(details: BookingEventDetails): string {
  const { startUtc, endUtc } = parseZonedDateTime(
    details.dateStr,
    details.timeStr,
    details.timeZone,
    details.durationMinutes || 30
  );

  const params = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: details.title,
    startdt: startUtc.toISOString(),
    enddt: endUtc.toISOString(),
    body: details.description,
    location: details.location,
  });

  return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
}

/**
 * Generate 1-click Office 365 Calendar URL
 */
export function getOffice365CalendarUrl(details: BookingEventDetails): string {
  const { startUtc, endUtc } = parseZonedDateTime(
    details.dateStr,
    details.timeStr,
    details.timeZone,
    details.durationMinutes || 30
  );

  const params = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: details.title,
    startdt: startUtc.toISOString(),
    enddt: endUtc.toISOString(),
    body: details.description,
    location: details.location,
  });

  return `https://outlook.office.com/calendar/0/deeplink/compose?${params.toString()}`;
}

/**
 * Generate 1-click Yahoo Calendar URL
 */
export function getYahooCalendarUrl(details: BookingEventDetails): string {
  const { startUtc, endUtc } = parseZonedDateTime(
    details.dateStr,
    details.timeStr,
    details.timeZone,
    details.durationMinutes || 30
  );

  const params = new URLSearchParams({
    v: '60',
    view: 'd',
    type: '20',
    title: details.title,
    st: formatUtcForIcal(startUtc),
    et: formatUtcForIcal(endUtc),
    desc: details.description,
    in_loc: details.location,
  });

  return `https://calendar.yahoo.com/?${params.toString()}`;
}

/**
 * Generate RFC 5545 compliant .ICS content for Apple Calendar, Outlook, and all native devices
 */
export function generateIcsContent(details: BookingEventDetails): string {
  const { startUtc, endUtc } = parseZonedDateTime(
    details.dateStr,
    details.timeStr,
    details.timeZone,
    details.durationMinutes || 30
  );

  const nowFormatted = formatUtcForIcal(new Date());
  const startFormatted = formatUtcForIcal(startUtc);
  const endFormatted = formatUtcForIcal(endUtc);
  const uid = `xdits-call-${startFormatted}-${Math.random().toString(36).substring(2, 9)}@xdits.media`;

  // Escape special characters in text fields
  const safeTitle = details.title.replace(/[,;\\]/g, '\\$&');
  const safeDesc = details.description
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
  const safeLocation = details.location.replace(/[,;\\]/g, '\\$&');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Xdits Media//Strategy Call Booking//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${nowFormatted}`,
    `DTSTART:${startFormatted}`,
    `DTEND:${endFormatted}`,
    `SUMMARY:${safeTitle}`,
    `DESCRIPTION:${safeDesc}`,
    `LOCATION:${safeLocation}`,
    'STATUS:CONFIRMED',
    'SEQUENCE:0',
    details.organizerEmail
      ? `ORGANIZER;CN=${details.organizerName || 'Xdits Media'}:mailto:${details.organizerEmail}`
      : 'ORGANIZER;CN=Xdits Media:mailto:xditsmedia1@gmail.com',
    details.attendeeEmail
      ? `ATTENDEE;CUTYPE=INDIVIDUAL;ROLE=REQ-PARTICIPANT;PARTSTAT=ACCEPTED;CN=${details.attendeeName || 'Founder'}:mailto:${details.attendeeEmail}`
      : '',
    'BEGIN:VALARM',
    'TRIGGER:-PT15M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Reminder: 15 minutes before your Xdits Media Strategy Call',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter(Boolean);

  return lines.join('\r\n');
}

/**
 * Trigger an instant browser download of the .ICS calendar file
 */
export function downloadIcsFile(details: BookingEventDetails, filename: string = 'xdits-strategy-call.ics'): void {
  const icsContent = generateIcsContent(details);
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Format a selected date and time nicely for display
 * e.g. "Thursday, November 5, 2026 at 3:30 PM (ET)"
 */
export function formatCallDateTime(dateStr: string, timeStr: string, timeZone: string): string {
  try {
    const { startUtc } = parseZonedDateTime(dateStr, timeStr, timeZone);
    const dateFormatted = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(startUtc);

    const timeFormatted = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(startUtc);

    return `${dateFormatted} at ${timeFormatted}`;
  } catch {
    return `${dateStr} at ${timeStr}`;
  }
}

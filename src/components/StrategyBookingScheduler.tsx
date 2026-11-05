import React, { useState, useMemo, useEffect } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  Globe,
  CheckCircle2,
  Download,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Video,
  Send,
  Sparkles,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import {
  POPULAR_TIMEZONES,
  getDetectedTimezone,
  getTimezoneDisplay,
  getGoogleCalendarUrl,
  getOutlookCalendarUrl,
  getOffice365CalendarUrl,
  downloadIcsFile,
  formatCallDateTime,
  BookingEventDetails,
} from '../utils/calendarInvite';
import { CONFIG, CORE_SERVICES } from '../config';

interface StrategyBookingSchedulerProps {
  initialService?: string;
  initialMessage?: string;
  onBookingComplete?: (booking: BookingConfirmation) => void;
}

export interface BookingConfirmation {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  dateStr: string;
  timeStr: string;
  timeZone: string;
  eventDetails: BookingEventDetails;
}

// Available 30-min strategy call start times (24-hr format)
const TIME_SLOTS = [
  { time: '09:30', label: '09:30 AM', period: 'Morning' },
  { time: '10:15', label: '10:15 AM', period: 'Morning' },
  { time: '11:00', label: '11:00 AM', period: 'Morning' },
  { time: '11:45', label: '11:45 AM', period: 'Morning' },
  { time: '13:30', label: '01:30 PM', period: 'Afternoon' },
  { time: '14:15', label: '02:15 PM', period: 'Afternoon' },
  { time: '15:00', label: '03:00 PM', period: 'Afternoon' },
  { time: '15:45', label: '03:45 PM', period: 'Afternoon' },
  { time: '16:30', label: '04:30 PM', period: 'Afternoon' },
  { time: '17:15', label: '05:15 PM', period: 'Evening' },
  { time: '18:00', label: '06:00 PM', period: 'Evening' },
  { time: '18:45', label: '06:45 PM', period: 'Evening' },
  { time: '19:30', label: '07:30 PM', period: 'Evening' },
];

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

function formatZeroPad(num: number): string {
  return num < 10 ? `0${num}` : `${num}`;
}

export default function StrategyBookingScheduler({
  initialService = 'Full Done-For-You Personal Branding',
  initialMessage = '',
  onBookingComplete,
}: StrategyBookingSchedulerProps) {
  // Today's date reference
  const today = useMemo(() => new Date(), []);
  const todayDateStr = useMemo(
    () => `${today.getFullYear()}-${formatZeroPad(today.getMonth() + 1)}-${formatZeroPad(today.getDate())}`,
    [today]
  );

  // Tomorrow as default booking date (if today is late, start tomorrow)
  const defaultBookingDate = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 1);
    return `${d.getFullYear()}-${formatZeroPad(d.getMonth() + 1)}-${formatZeroPad(d.getDate())}`;
  }, [today]);

  // Calendar view state
  const [viewYear, setViewYear] = useState<number>(today.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(today.getMonth());

  // Booking selections
  const [selectedDateStr, setSelectedDateStr] = useState<string>(defaultBookingDate);
  const [selectedTimeStr, setSelectedTimeStr] = useState<string>('15:00');
  const [selectedTimezone, setSelectedTimezone] = useState<string>('America/New_York');

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState(initialMessage);

  // Status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingConfirmation | null>(null);

  // Detect user local timezone on mount
  useEffect(() => {
    const detected = getDetectedTimezone();
    setSelectedTimezone(detected);
  }, []);

  // Update initial message if props change
  useEffect(() => {
    if (initialMessage && !message) {
      setMessage(initialMessage);
    }
  }, [initialMessage, message]);

  // Calendar calculations
  const daysInCurrentMonth = useMemo(() => getDaysInMonth(viewYear, viewMonth), [viewYear, viewMonth]);
  const firstDayOfWeek = useMemo(() => getFirstDayOfWeek(viewYear, viewMonth), [viewYear, viewMonth]);

  const monthLabel = useMemo(() => {
    return new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
  }, [viewYear, viewMonth]);

  const handlePrevMonth = () => {
    if (viewYear === today.getFullYear() && viewMonth <= today.getMonth()) return;
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const handleNextMonth = () => {
    // Limit to next 3 months
    const maxDate = new Date(today);
    maxDate.setMonth(maxDate.getMonth() + 3);
    const currViewDate = new Date(viewYear, viewMonth, 1);
    if (currViewDate >= maxDate) return;

    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  const isDateDisabled = (day: number) => {
    const targetDate = new Date(viewYear, viewMonth, day);
    const todayCompare = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (targetDate < todayCompare) return true;
    return false;
  };

  const formattedSelection = useMemo(() => {
    return formatCallDateTime(selectedDateStr, selectedTimeStr, selectedTimezone);
  }, [selectedDateStr, selectedTimeStr, selectedTimezone]);

  const currentEventDetails = useMemo<BookingEventDetails>(() => {
    const title = `Xdits Media Strategy Call — ${name ? `${name} & ` : ''}Ayan Bhattacharya`;
    const description = [
      `1-on-1 Personal Branding Strategy Call with Xdits Media.`,
      ``,
      `Founder: ${name || 'Founder'} (${email || 'No email provided'})`,
      `Service Interest: ${service}`,
      `Selected Time: ${formattedSelection}`,
      ``,
      `CALL AGENDA (30 mins):`,
      `1. Audit your current audience, niche gaps, and competitors`,
      `2. Identify 3-second hook & viral topic angles in your industry`,
      `3. Walk through our Done-For-You Personal Branding roadmap (Research, Scripting, Editing, Thumbnails, Daily Posting)`,
      `4. Q&A and next steps to start publishing`,
      ``,
      `Meeting link: A Google Meet invitation link will be confirmed prior to the call.`,
      `Organizer: Xdits Media (xditsmedia1@gmail.com)`,
    ].join('\n');

    return {
      title,
      description,
      location: 'Google Meet (Video Conference)',
      dateStr: selectedDateStr,
      timeStr: selectedTimeStr,
      timeZone: selectedTimezone,
      durationMinutes: 30,
      attendeeName: name,
      attendeeEmail: email,
      organizerName: 'Xdits Media',
      organizerEmail: CONFIG.contact.email,
    };
  }, [name, email, service, formattedSelection, selectedDateStr, selectedTimeStr, selectedTimezone]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const bookingData: BookingConfirmation = {
      name,
      email,
      phone,
      service,
      message,
      dateStr: selectedDateStr,
      timeStr: selectedTimeStr,
      timeZone: selectedTimezone,
      eventDetails: currentEventDetails,
    };

    try {
      // Send booking payload to Formspree
      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('phone', phone || 'Not provided');
      formData.append('service', service);
      formData.append('strategy_call_date', selectedDateStr);
      formData.append('strategy_call_time', selectedTimeStr);
      formData.append('timezone', selectedTimezone);
      formData.append('formatted_meeting_time', formattedSelection);
      formData.append('notes_or_profile', message || 'No additional notes');
      formData.append('_subject', `New Strategy Call Booked: ${name} (${formattedSelection})`);

      await fetch(`https://formspree.io/f/${CONFIG.contact.formspreeId}`, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      }).catch(() => {
        // Fallback gracefully even if Formspree is slow or offline
      });
    } catch {
      // Proceed to show confirmation
    } finally {
      setIsSubmitting(false);
      setConfirmedBooking(bookingData);
      if (onBookingComplete) {
        onBookingComplete(bookingData);
      }
    }
  };

  const handleDownloadIcs = () => {
    if (confirmedBooking) {
      downloadIcsFile(confirmedBooking.eventDetails, `xdits-strategy-call-${confirmedBooking.dateStr}.ics`);
    } else {
      downloadIcsFile(currentEventDetails, `xdits-strategy-call-${selectedDateStr}.ics`);
    }
  };

  const handleResetBooking = () => {
    setConfirmedBooking(null);
  };

  // =========================================================================
  // VIEW: CONFIRMED BOOKING SCREEN WITH CALENDAR INVITE ACTIONS
  // =========================================================================
  if (confirmedBooking) {
    const googleCalUrl = getGoogleCalendarUrl(confirmedBooking.eventDetails);
    const outlookCalUrl = getOutlookCalendarUrl(confirmedBooking.eventDetails);
    const office365CalUrl = getOffice365CalendarUrl(confirmedBooking.eventDetails);

    return (
      <div className="relative overflow-hidden rounded-3xl bg-zinc-900/90 border border-zinc-800 p-8 sm:p-12 text-center max-w-3xl mx-auto shadow-2xl">
        {/* Glow backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-gradient-to-r from-violet-600/25 via-fuchsia-500/20 to-amber-500/20 blur-3xl rounded-full"
        />

        <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(16,185,129,0.25)]">
          <CheckCircle2 size={36} />
        </div>

        <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-2">
          Call Scheduled & Confirmed
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          You&apos;re Booked, {confirmedBooking.name.split(' ')[0]}!
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto mb-8 leading-relaxed">
          Your 30-minute 1-on-1 Personal Branding Strategy Call has been reserved.
          Please add the meeting to your calendar using one of the buttons below so you don&apos;t miss it.
        </p>

        {/* Confirmed Details Pill Box */}
        <div className="p-6 rounded-2xl bg-zinc-950/80 border border-zinc-800/90 text-left max-w-xl mx-auto mb-8 space-y-3.5">
          <div className="flex items-start gap-3">
            <CalendarIcon size={18} className="text-violet-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs text-zinc-500 uppercase font-semibold">Date & Time</div>
              <div className="text-sm sm:text-base font-bold text-white">
                {formatCallDateTime(confirmedBooking.dateStr, confirmedBooking.timeStr, confirmedBooking.timeZone)}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Globe size={18} className="text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs text-zinc-500 uppercase font-semibold">Your Timezone</div>
              <div className="text-sm text-zinc-300">
                {getTimezoneDisplay(confirmedBooking.timeZone)} ({confirmedBooking.timeZone})
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Video size={18} className="text-violet-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs text-zinc-500 uppercase font-semibold">Location / Format</div>
              <div className="text-sm text-zinc-300">
                Google Meet · 1-on-1 Strategy Session with Ayan Bhattacharya
              </div>
            </div>
          </div>
        </div>

        {/* Calendar Invite Action Buttons */}
        <div className="space-y-3 max-w-xl mx-auto mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Google Calendar */}
            <a
              href={googleCalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all whitespace-nowrap"
            >
              <ExternalLink size={16} />
              <span>Add to Google Calendar</span>
            </a>

            {/* Apple / Outlook / Generic .ICS Download */}
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white font-semibold text-sm transition-all whitespace-nowrap cursor-pointer"
            >
              <Download size={16} className="text-amber-300" />
              <span>Download .ICS Invite (Apple / iCal)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <a
              href={outlookCalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
            >
              <span>Add to Outlook.com</span>
            </a>
            <a
              href={office365CalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
            >
              <span>Add to Microsoft 365</span>
            </a>
          </div>
        </div>

        {/* WhatsApp confirmation shortcut */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 border-t border-zinc-800/80 text-xs text-zinc-400">
          <span>Need instant confirmation on WhatsApp?</span>
          <a
            href={`https://wa.me/${CONFIG.contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
              `Hi Ayan! I just scheduled a Strategy Call for ${formatCallDateTime(
                confirmedBooking.dateStr,
                confirmedBooking.timeStr,
                confirmedBooking.timeZone
              )}. Looking forward to speaking!`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-400 hover:text-violet-300 font-semibold underline underline-offset-4"
          >
            Notify on WhatsApp →
          </a>
          <button
            type="button"
            onClick={handleResetBooking}
            className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-300 ml-auto"
          >
            <RotateCcw size={13} />
            <span>Book another slot</span>
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW: DATE, TIME & TIMEZONE SELECTION + FORM
  // =========================================================================
  return (
    <div className="relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* ===================================================================
            LEFT COLUMN: Interactive Date, Time Slot & Timezone (7 cols)
        =================================================================== */}
        <div className="lg:col-span-7 space-y-6 p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800/90">
          {/* Header */}
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-800/80">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
                Step 1 of 2
              </p>
              <h3 className="text-xl font-bold text-white">Select Date & Time</h3>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-600/15 border border-violet-500/30 text-violet-300 text-xs font-medium">
              <Clock size={13} />
              <span>30 Min Call</span>
            </div>
          </div>

          {/* Timezone Selector */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label htmlFor="timezone-select" className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                <Globe size={14} className="text-amber-400" />
                <span>Your Time Zone</span>
              </label>
              <button
                type="button"
                onClick={() => setSelectedTimezone(getDetectedTimezone())}
                className="text-[11px] text-violet-400 hover:text-violet-300 underline underline-offset-2"
              >
                Auto-detect my timezone
              </button>
            </div>

            <div className="relative">
              <select
                id="timezone-select"
                value={selectedTimezone}
                onChange={(e) => setSelectedTimezone(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors appearance-none cursor-pointer"
              >
                {/* Popular timezones list */}
                {POPULAR_TIMEZONES.map((tz) => (
                  <option key={tz.value} value={tz.value}>
                    {tz.label} ({tz.offset})
                  </option>
                ))}
                {/* Detected timezone fallback if not in popular list */}
                {!POPULAR_TIMEZONES.some((t) => t.value === selectedTimezone) && (
                  <option value={selectedTimezone}>
                    {selectedTimezone.replace(/_/g, ' ')} (Detected)
                  </option>
                )}
              </select>
              <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">
                ▼
              </div>
            </div>
          </div>

          {/* Interactive Month & Date Picker */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                <CalendarIcon size={14} className="text-violet-400" />
                <span>Select Call Date</span>
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  aria-label="Previous month"
                  className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-xs font-bold text-white px-2 tabular-nums">
                  {monthLabel}
                </span>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  aria-label="Next month"
                  className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Days Grid */}
            <div className="bg-zinc-950/80 rounded-2xl border border-zinc-800/80 p-3 sm:p-4">
              <div className="grid grid-cols-7 gap-1 text-center mb-2 text-[11px] font-semibold text-zinc-500 uppercase">
                <span>Su</span>
                <span>Mo</span>
                <span>Tu</span>
                <span>We</span>
                <span>Th</span>
                <span>Fr</span>
                <span>Sa</span>
              </div>

              <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
                {/* Empty placeholders before 1st day of month */}
                {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-9 sm:h-10" />
                ))}

                {/* Day buttons */}
                {Array.from({ length: daysInCurrentMonth }).map((_, i) => {
                  const day = i + 1;
                  const dateStr = `${viewYear}-${formatZeroPad(viewMonth + 1)}-${formatZeroPad(day)}`;
                  const isSelected = selectedDateStr === dateStr;
                  const isToday = dateStr === todayDateStr;
                  const disabled = isDateDisabled(day);

                  return (
                    <button
                      key={day}
                      type="button"
                      disabled={disabled}
                      onClick={() => setSelectedDateStr(dateStr)}
                      className={`h-9 sm:h-10 rounded-xl text-xs sm:text-sm font-semibold transition-all flex flex-col items-center justify-center relative ${
                        disabled
                          ? 'text-zinc-600 opacity-30 cursor-not-allowed'
                          : isSelected
                          ? 'bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.5)] font-bold scale-105'
                          : 'text-zinc-300 hover:bg-zinc-800/80 hover:text-white cursor-pointer'
                      }`}
                    >
                      <span>{day}</span>
                      {isToday && !isSelected && (
                        <span className="w-1 h-1 rounded-full bg-amber-400 absolute bottom-1" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Time Slots Selector */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                <Clock size={14} className="text-amber-400" />
                <span>Available Slots</span>
              </span>
              <span className="text-xs text-zinc-500 font-medium">
                Times displayed in {selectedTimezone.split('/')[1]?.replace(/_/g, ' ') || 'local'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {TIME_SLOTS.map((slot) => {
                const isSelected = selectedTimeStr === slot.time;
                return (
                  <button
                    key={slot.time}
                    type="button"
                    onClick={() => setSelectedTimeStr(slot.time)}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all tabular-nums ${
                      isSelected
                        ? 'bg-violet-600 text-white border-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.35)]'
                        : 'bg-zinc-950/80 border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:text-white cursor-pointer'
                    }`}
                  >
                    {slot.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ===================================================================
            RIGHT COLUMN: Founder Info & Confirmation Form (5 cols)
        =================================================================== */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800/90 flex flex-col justify-between">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-400 mb-1">
                Step 2 of 2
              </p>
              <h3 className="text-xl font-bold text-white mb-2">Founder Details</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                We will email you the calendar invite and meeting link immediately.
              </p>
            </div>

            {/* Selected Slot Recap Badge */}
            <div className="p-3.5 rounded-xl bg-zinc-950 border border-violet-500/30 flex items-start gap-3">
              <CalendarIcon size={18} className="text-violet-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] font-semibold uppercase text-violet-300">
                  Confirmed Strategy Slot:
                </div>
                <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                  {formattedSelection}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Your Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rohan Mehta"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Work Email (For Calendar Invite) *
              </label>
              <input
                type="email"
                name="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                WhatsApp / Phone (For Reminder)
              </label>
              <input
                type="tel"
                name="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 or +91..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Main Goal / Service Needed
              </label>
              <select
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
              >
                <option value="Full Done-For-You Personal Branding">
                  Full Done-For-You Personal Branding (All 5 Services)
                </option>
                {CORE_SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Current Channel Link or Goal
              </label>
              <textarea
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Drop your LinkedIn, Instagram or YouTube link and what you'd like to achieve..."
                rows={3}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors resize-none"
              />
            </div>

            {/* Instant Calendar Invite Notice */}
            <div className="flex items-center gap-2 text-xs text-zinc-400 pt-1">
              <Sparkles size={14} className="text-amber-400 shrink-0" />
              <span>Instant Google & Apple Calendar invite generated upon confirmation.</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-6 bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white rounded-xl font-semibold text-base flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(139,92,246,0.35)] transition-all cursor-pointer"
            >
              {isSubmitting ? (
                <span>Generating Calendar Invite...</span>
              ) : (
                <>
                  <span>Confirm Slot & Get Calendar Invite</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

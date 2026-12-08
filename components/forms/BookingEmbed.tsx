"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Loader2,
  RotateCcw,
  Video,
  X,
} from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/contact-schema";
import { trackBookingClick, trackFormSubmission } from "@/lib/analytics";
import { usePrefersReducedMotion } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import {
  TurnstileWidget,
  resetTurnstileWidget,
} from "@/components/forms/TurnstileWidget";
import { cn } from "@/lib/utils";

const BOOKING_TURNSTILE_ID = "google-calendar-booking-turnstile";
const DAYS_PER_PAGE = 7;

const BOOKING_STEPS = [
  { step: 1, title: "Pick a time" },
  { step: 2, title: "Your details" },
] as const;

export interface BookingEmbedProps {
  className?: string;
  prefill?: {
    name?: string;
    email?: string;
    service?: string;
  };
}

interface DayOption {
  dateStr: string;
  weekdayShort: string;
  dayNumber: string;
  monthShort: string;
  fullLabel: string;
}

interface SlotItem {
  time: string;
  label: string;
  startIso: string;
  endIso: string;
  available: boolean;
}

interface BookingConfirmation {
  name: string;
  email: string;
  formattedDate: string;
  formattedTimeIst: string;
  meetLink: string | null;
  calendarEventUrl: string | null;
  addToGoogleCalendarUrl: string;
  googleCalendarSynced: boolean;
  /** true only when a Google Calendar event was really created. */
  confirmed: boolean;
  userEmailSent: boolean;
}

function buildUpcomingBusinessDays(count = 18): DayOption[] {
  const days: DayOption[] = [];
  const now = new Date();
  let cursor = new Date(now.getTime());

  while (days.length < count) {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      weekday: "short",
    }).formatToParts(cursor);

    const year = parts.find((p) => p.type === "year")?.value ?? "";
    const month = parts.find((p) => p.type === "month")?.value ?? "";
    const day = parts.find((p) => p.type === "day")?.value ?? "";
    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";

    const dateStr = `${year}-${month}-${day}`;
    const isSunday = weekday.toLowerCase().startsWith("sun");

    if (!isSunday && !days.some((d) => d.dateStr === dateStr)) {
      const monthShort = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        month: "short",
      }).format(cursor);

      days.push({
        dateStr,
        weekdayShort: weekday,
        dayNumber: day,
        monthShort,
        fullLabel: `${weekday}, ${day} ${monthShort}`,
      });
    }

    cursor = new Date(cursor.getTime() + 24 * 60 * 60 * 1000);
  }

  return days;
}

function formatDayOptionFromDateStr(dateStr: string): DayOption {
  const dt = new Date(`${dateStr}T12:00:00+05:30`);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  }).formatToParts(dt);

  const day = parts.find((p) => p.type === "day")?.value ?? dateStr.slice(8, 10);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  const monthShort = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    month: "short",
  }).format(dt);
  const year = parts.find((p) => p.type === "year")?.value ?? dateStr.slice(0, 4);

  return {
    dateStr,
    weekdayShort: weekday,
    dayNumber: day,
    monthShort,
    fullLabel: `${weekday}, ${day} ${monthShort} ${year}`,
  };
}

function getTodayIstInfo() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const yearStr = parts.find((p) => p.type === "year")?.value ?? "2026";
  const monthStr = parts.find((p) => p.type === "month")?.value ?? "01";
  const dayStr = parts.find((p) => p.type === "day")?.value ?? "01";

  return {
    year: Number(yearStr),
    month0: Number(monthStr) - 1,
    dateStr: `${yearStr}-${monthStr}-${dayStr}`,
  };
}

interface CalendarCell {
  dateStr: string;
  dayNumber: number;
  isPast: boolean;
  isSunday: boolean;
  isToday: boolean;
  disabled: boolean;
}

function buildCalendarMonthGrid(
  year: number,
  month0: number,
  todayDateStr: string
): {
  monthTitle: string;
  leadingEmptyCount: number;
  cells: CalendarCell[];
} {
  const firstDayUtc = new Date(Date.UTC(year, month0, 1, 12, 0, 0));
  const monthTitle = new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(firstDayUtc);

  const leadingEmptyCount = firstDayUtc.getUTCDay(); // 0 (Sun) .. 6 (Sat)
  const daysInMonth = new Date(Date.UTC(year, month0 + 1, 0)).getUTCDate();
  const monthPadded = String(month0 + 1).padStart(2, "0");

  const cells: CalendarCell[] = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const dayPadded = String(d).padStart(2, "0");
    const dateStr = `${year}-${monthPadded}-${dayPadded}`;
    const dow = new Date(Date.UTC(year, month0, d, 12, 0, 0)).getUTCDay();
    const isPast = dateStr < todayDateStr;
    const isSunday = dow === 0;
    const isToday = dateStr === todayDateStr;

    cells.push({
      dateStr,
      dayNumber: d,
      isPast,
      isSunday,
      isToday,
      disabled: isPast || isSunday,
    });
  }

  return { monthTitle, leadingEmptyCount, cells };
}

export function BookingEmbed({ className, prefill }: BookingEmbedProps) {
  const reduced = usePrefersReducedMotion();
  const todayIst = React.useMemo(() => getTodayIstInfo(), []);
  const days = React.useMemo(() => buildUpcomingBusinessDays(30), []);
  const [step, setStep] = React.useState<1 | 2>(1);
  const [dayPage, setDayPage] = React.useState(0);
  const [selectedDate, setSelectedDate] = React.useState<string>(
    () => days[0]?.dateStr ?? ""
  );
  const [calendarOpen, setCalendarOpen] = React.useState(false);
  const [viewYear, setViewYear] = React.useState<number>(() => todayIst.year);
  const [viewMonth0, setViewMonth0] = React.useState<number>(
    () => todayIst.month0
  );
  const [monthDir, setMonthDir] = React.useState<1 | -1>(1);
  const [slots, setSlots] = React.useState<SlotItem[]>([]);
  const [loadingSlots, setLoadingSlots] = React.useState<boolean>(true);
  const [slotsError, setSlotsError] = React.useState<string | null>(null);
  // false when Google Calendar is not connected: times are then requests, not bookings.
  const [availabilityVerified, setAvailabilityVerified] = React.useState(true);
  const [selectedSlotTime, setSelectedSlotTime] = React.useState<string>("");

  const [name, setName] = React.useState(() => prefill?.name ?? "");
  const [email, setEmail] = React.useState(() => prefill?.email ?? "");
  const [phone, setPhone] = React.useState("");
  const [service, setService] = React.useState(() =>
    prefill?.service && SERVICE_OPTIONS.some((o) => o.value === prefill.service)
      ? prefill.service
      : "web-development"
  );
  const [notes, setNotes] = React.useState("");
  const [turnstileToken, setTurnstileToken] = React.useState("");
  const [fieldErrors, setFieldErrors] = React.useState<{
    name?: string;
    email?: string;
  }>({});

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [confirmed, setConfirmed] = React.useState<BookingConfirmation | null>(
    null
  );
  const [copiedMeet, setCopiedMeet] = React.useState(false);

  const stepHeadingRef = React.useRef<HTMLHeadingElement | null>(null);
  const nameInputRef = React.useRef<HTMLInputElement | null>(null);
  const emailInputRef = React.useRef<HTMLInputElement | null>(null);
  const didMountRef = React.useRef(false);

  React.useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    stepHeadingRef.current?.focus();
  }, [step]);

  const fetchSlotsForDate = React.useCallback(async (dateStr: string) => {
    if (!dateStr) return;

    try {
      const res = await fetch(
        `/api/booking/slots?date=${encodeURIComponent(dateStr)}`,
        { cache: "no-store" }
      );
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        slots?: SlotItem[];
        googleConnected?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setSlotsError(
          data?.error || "Could not load available slots for this date."
        );
        setSlots([]);
        setSelectedSlotTime("");
      } else {
        const list = data.slots ?? [];
        setAvailabilityVerified(data.googleConnected !== false);
        setSlots(list);
        setSlotsError(null);
        // Do NOT auto-select the first free slot; keep choice deliberate.
        setSelectedSlotTime("");
      }
    } catch {
      setSlotsError("Network error while checking calendar availability.");
      setSlots([]);
      setSelectedSlotTime("");
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  const handleSelectDate = (dateStr: string) => {
    if (dateStr === selectedDate) return;
    setSelectedDate(dateStr);
    setLoadingSlots(true);
    setSlotsError(null);
    setSelectedSlotTime("");
  };

  React.useEffect(() => {
    if (!selectedDate) return;
    let cancelled = false;
    void (async () => {
      if (cancelled) return;
      await fetchSlotsForDate(selectedDate);
    })();
    return () => {
      cancelled = true;
    };
  }, [selectedDate, fetchSlotsForDate]);


  React.useEffect(() => {
    if (!calendarOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCalendarOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [calendarOpen]);

  const handleBookingSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!selectedDate || !selectedSlotTime) {
      setSubmitError("Please select an available date and 30-minute time slot.");
      setStep(1);
      return;
    }

    const nextFieldErrors: { name?: string; email?: string } = {};
    if (name.trim().length < 2) {
      nextFieldErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextFieldErrors.email = "Please enter a valid email address.";
    }
    if (nextFieldErrors.name || nextFieldErrors.email) {
      setFieldErrors(nextFieldErrors);
      if (nextFieldErrors.name) {
        nameInputRef.current?.focus();
      } else {
        emailInputRef.current?.focus();
      }
      return;
    }

    setFieldErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: selectedDate,
          slotTime: selectedSlotTime,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          notes: notes.trim(),
          website: "",
          turnstileToken,
        }),
      });

      const payload = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string[] | undefined>;
        formattedDate?: string;
        formattedTimeIst?: string;
        meetLink?: string | null;
        calendarEventUrl?: string | null;
        addToGoogleCalendarUrl?: string;
        googleCalendarSynced?: boolean;
        confirmed?: boolean;
        userEmailSent?: boolean;
      } | null;

      if (!res.ok || !payload?.ok) {
        const firstFieldErr = payload?.fieldErrors
          ? Object.values(payload.fieldErrors).flat().find(Boolean)
          : undefined;
        setSubmitError(
          firstFieldErr ||
            payload?.error ||
            "Could not complete your booking right now. Please try another slot."
        );
        setTurnstileToken("");
        resetTurnstileWidget(BOOKING_TURNSTILE_ID);
        if (res.status === 409) {
          setSelectedSlotTime("");
          setStep(1);
          void fetchSlotsForDate(selectedDate);
        }
        setIsSubmitting(false);
        return;
      }

      trackFormSubmission("google_calendar_booking", service);
      trackBookingClick(`${selectedDate} ${selectedSlotTime}`);

      setConfirmed({
        name: name.trim(),
        email: email.trim(),
        formattedDate: payload.formattedDate || selectedDate,
        formattedTimeIst: payload.formattedTimeIst || selectedSlotTime,
        meetLink: payload.meetLink ?? null,
        calendarEventUrl: payload.calendarEventUrl ?? null,
        addToGoogleCalendarUrl:
          payload.addToGoogleCalendarUrl || "https://calendar.google.com",
        googleCalendarSynced: payload.googleCalendarSynced === true,
        confirmed: payload.confirmed === true,
        userEmailSent: payload.userEmailSent === true,
      });
      setIsSubmitting(false);
    } catch {
      setSubmitError(
        "Network error while scheduling your Google Meet call. Please check your connection and try again."
      );
      setTurnstileToken("");
      resetTurnstileWidget(BOOKING_TURNSTILE_ID);
      setIsSubmitting(false);
    }
  };

  const handleCopyMeetLink = async (link: string) => {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedMeet(true);
      window.setTimeout(() => setCopiedMeet(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  if (confirmed) {
    return (
      <Card
        variant="default"
        padding="lg"
        className={cn("border-success/50 space-y-5", className)}
      >
        <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
              <CheckCircle2 strokeWidth={1.5} className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-success">
                {confirmed.confirmed
                  ? "Google Calendar & Google Meet Scheduled"
                  : "Request Received"}
              </p>
              <h2 className="font-heading text-xl font-semibold text-text">
                {confirmed.confirmed
                  ? "Discovery Call Confirmed"
                  : "Discovery Call Requested"}
              </h2>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            leftIcon={<RotateCcw strokeWidth={1.5} className="h-3.5 w-3.5" />}
            onClick={() => {
              setConfirmed(null);
              setStep(1);
              void fetchSlotsForDate(selectedDate);
            }}
          >
            Book Another
          </Button>
        </div>

        <div className="divide-y divide-border/60 border-b border-border/60 text-small">
          <div className="flex flex-wrap items-center justify-between gap-2 py-3">
            <span className="text-text-muted">Date</span>
            <span className="font-medium tabular-nums text-text">
              {confirmed.formattedDate}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 py-3">
            <span className="text-text-muted">Time (IST)</span>
            <span className="font-medium tabular-nums text-text">
              {confirmed.formattedTimeIst}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 py-3">
            <span className="text-text-muted">Attendee</span>
            <span className="font-medium text-text">
              {confirmed.name} ({confirmed.email})
            </span>
          </div>
          {confirmed.confirmed && confirmed.meetLink && (
            <div className="flex flex-wrap items-center justify-between gap-2 py-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-primary">
                <Video strokeWidth={1.5} className="h-4 w-4" />
                <span>{confirmed.meetLink}</span>
              </span>
              <button
                type="button"
                onClick={() => handleCopyMeetLink(confirmed.meetLink!)}
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-2 px-2.5 py-1 text-xs font-medium text-text hover:border-primary/50"
              >
                {copiedMeet ? (
                  <>
                    <Check strokeWidth={1.5} className="h-3.5 w-3.5 text-success" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy strokeWidth={1.5} className="h-3.5 w-3.5 text-text-muted" />
                    <span>Copy Meet Link</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <p className="text-xs text-text-muted leading-relaxed">
          {confirmed.confirmed
            ? confirmed.userEmailSent
              ? `A Google Calendar invitation and confirmation email with the Google Meet link have been sent to ${confirmed.email} and the EliavaTech team.`
              : `Your slot is booked for ${confirmed.formattedDate} at ${confirmed.formattedTimeIst}. We could not send a confirmation email, so please save the details above or add it to your Google Calendar.`
            : `We have received your request for ${confirmed.formattedDate} at ${confirmed.formattedTimeIst}. This time is not confirmed yet. A co-founder will check availability and email ${confirmed.email} within one business day to confirm it or suggest another time.`}
        </p>

        {confirmed.confirmed && (
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {confirmed.meetLink && (
            <a
              href={confirmed.meetLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                type="button"
                variant="primary"
                size="md"
                leftIcon={<Video strokeWidth={1.5} className="h-4 w-4" />}
              >
                Join Google Meet
              </Button>
            </a>
          )}
          <a
            href={
              confirmed.calendarEventUrl || confirmed.addToGoogleCalendarUrl
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              type="button"
              variant="secondary"
              size="md"
              rightIcon={<ExternalLink strokeWidth={1.5} className="h-3.5 w-3.5" />}
            >
              Open in Google Calendar
            </Button>
          </a>
        </div>
        )}
      </Card>
    );
  }

  const availableSlots = slots.filter((s) => s.available);
  const selectedDayObj =
    days.find((d) => d.dateStr === selectedDate) ??
    (selectedDate ? formatDayOptionFromDateStr(selectedDate) : undefined);
  const selectedSlotObj = slots.find((s) => s.time === selectedSlotTime);

  const totalPages = Math.max(1, Math.ceil(days.length / DAYS_PER_PAGE));
  const pageSlice = days.slice(
    dayPage * DAYS_PER_PAGE,
    (dayPage + 1) * DAYS_PER_PAGE
  );
  const visibleDays =
    selectedDayObj && !pageSlice.some((d) => d.dateStr === selectedDate)
      ? [selectedDayObj, ...pageSlice.slice(0, DAYS_PER_PAGE - 1)]
      : pageSlice;

  const isCurrentOrPastMonth =
    viewYear < todayIst.year ||
    (viewYear === todayIst.year && viewMonth0 <= todayIst.month0);

  const calendarGrid = buildCalendarMonthGrid(
    viewYear,
    viewMonth0,
    todayIst.dateStr
  );
  const totalCalendarCells =
    calendarGrid.leadingEmptyCount + calendarGrid.cells.length;
  const calendarRowCount = Math.max(4, Math.ceil(totalCalendarCells / 7));
  const calendarGridHeightPx =
    calendarRowCount * 36 + (calendarRowCount - 1) * 6 + 4;

  const handlePrevMonth = () => {
    if (isCurrentOrPastMonth) return;
    setMonthDir(-1);
    if (viewMonth0 === 0) {
      setViewYear((y) => y - 1);
      setViewMonth0(11);
    } else {
      setViewMonth0((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    setMonthDir(1);
    if (viewMonth0 === 11) {
      setViewYear((y) => y + 1);
      setViewMonth0(0);
    } else {
      setViewMonth0((m) => m + 1);
    }
  };

  const handlePickFromModal = (dateStr: string) => {
    handleSelectDate(dateStr);
    const idx = days.findIndex((d) => d.dateStr === dateStr);
    if (idx !== -1) {
      setDayPage(Math.floor(idx / DAYS_PER_PAGE));
    }
    setCalendarOpen(false);
  };

  const morningSlots = availableSlots.filter(
    (s) => Number(s.time.split(":")[0]) < 12
  );
  const afternoonSlots = availableSlots.filter(
    (s) => Number(s.time.split(":")[0]) >= 12
  );

  const currentStepMeta = BOOKING_STEPS[step - 1];

  return (
    <Card variant="default" padding="lg" className={cn("space-y-6", className)}>
      {/* Progress Header & Title */}
      <div className="space-y-3 border-b border-border pb-4">
        <div className="flex items-center justify-between gap-2">
          <p
            aria-live="polite"
            className="text-xs font-medium text-text-muted tabular-nums"
          >
            Step {step} of 2
          </p>
          <p className="text-xs font-medium text-text">
            {currentStepMeta.title}
          </p>
        </div>
        <div aria-hidden="true" className="grid grid-cols-2 gap-1.5">
          {BOOKING_STEPS.map((s) => (
            <span
              key={s.step}
              className={cn(
                "h-1 rounded-full transition-colors duration-150",
                step >= s.step ? "bg-primary" : "bg-border"
              )}
            />
          ))}
        </div>

        <div className="pt-1 space-y-1">
          <h2
            ref={stepHeadingRef}
            tabIndex={-1}
            className="font-heading text-xl font-semibold text-text focus:outline-none"
          >
            Book a 30-minute discovery call
          </h2>
          <p className="text-small text-text-muted">
            Google Meet · IST (UTC+5:30) · 30 minutes
          </p>
        </div>
      </div>

      {/* STEP 1: Pick a time */}
      <motion.fieldset
        key="booking-step-1"
        initial={false}
        animate={{ opacity: step === 1 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.15 }}
        className={cn("space-y-6 border-0 p-0 m-0", step !== 1 && "hidden")}
      >
        <legend className="sr-only">Pick a time</legend>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-small font-medium text-text">
              Select a date
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (selectedDate) {
                    const [y, m] = selectedDate.split("-").map(Number);
                    if (y && m) {
                      setViewYear(y);
                      setViewMonth0(m - 1);
                    }
                  }
                  setCalendarOpen(true);
                }}
                className="text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
              >
                Full calendar
              </button>
              <button
                type="button"
                onClick={() => setDayPage((p) => Math.max(0, p - 1))}
                disabled={dayPage === 0}
                aria-label="Previous dates"
                className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-text-muted transition-colors hover:border-text-muted/50 hover:text-text disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ChevronLeft strokeWidth={1.5} className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setDayPage((p) => Math.min(totalPages - 1, p + 1))
                }
                disabled={dayPage >= totalPages - 1}
                aria-label="Next dates"
                className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-text-muted transition-colors hover:border-text-muted/50 hover:text-text disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ChevronRight strokeWidth={1.5} className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            role="radiogroup"
            aria-label="Available consultation dates"
            className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-7 sm:overflow-visible sm:pb-0"
          >
            {visibleDays.map((day) => {
              const active = day.dateStr === selectedDate;
              return (
                <button
                  key={day.dateStr}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => handleSelectDate(day.dateStr)}
                  className={cn(
                    "snap-start shrink-0 min-w-[68px] sm:min-w-0 flex flex-col items-center justify-center rounded-lg border py-2.5 px-2 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    active
                      ? "border-primary/40 bg-surface-2/60 text-text"
                      : "border-border bg-surface text-text hover:border-primary/40"
                  )}
                >
                  <span
                    className={cn(
                      "text-xs",
                      active ? "text-primary font-medium" : "text-text-muted"
                    )}
                  >
                    {day.weekdayShort}
                  </span>
                  <span className="font-heading text-lg font-semibold tabular-nums leading-snug">
                    {day.dayNumber}
                  </span>
                  <span
                    className={cn(
                      "text-xs",
                      active ? "text-primary font-medium" : "text-text-muted"
                    )}
                  >
                    {day.monthShort}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

      {/* Full Month Calendar Screen Popup Modal */}
      {calendarOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Choose a consultation date"
            onClick={() => setCalendarOpen(false)}
            className="fixed inset-0 z-[70] flex items-start justify-center bg-bg/75 px-4 pt-[16vh] sm:pt-[20vh] backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-card border border-border bg-surface p-5 text-text space-y-4"
            >
              <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                <div className="flex items-center gap-2 overflow-hidden">
                  <Calendar strokeWidth={1.5} className="h-4 w-4 text-primary shrink-0" />
                  <AnimatePresence mode="popLayout" initial={false} custom={monthDir}>
                    <motion.h3
                      key={`${viewYear}-${viewMonth0}-title`}
                      custom={monthDir}
                      initial={{ opacity: 0, x: monthDir * 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -monthDir * 16 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="font-heading text-base font-semibold text-text whitespace-nowrap"
                    >
                      {calendarGrid.monthTitle}
                    </motion.h3>
                  </AnimatePresence>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    disabled={isCurrentOrPastMonth}
                    aria-label="Previous month"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-input border border-border bg-surface-2 text-text-muted transition-colors hover:border-primary/40 hover:text-text disabled:opacity-35 disabled:pointer-events-none"
                  >
                    <ChevronLeft strokeWidth={1.5} className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    aria-label="Next month"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-input border border-border bg-surface-2 text-text-muted transition-colors hover:border-primary/40 hover:text-text"
                  >
                    <ChevronRight strokeWidth={1.5} className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalendarOpen(false)}
                    aria-label="Close calendar"
                    className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-input text-text-muted transition-colors hover:bg-surface-2 hover:text-text"
                  >
                    <X strokeWidth={1.5} className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-xs text-text-muted">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((w) => (
                  <span key={w} className="py-1">
                    {w}
                  </span>
                ))}
              </div>

              <motion.div
                initial={false}
                animate={{ height: calendarGridHeightPx }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden py-[2px]"
              >
                <AnimatePresence mode="popLayout" initial={false} custom={monthDir}>
                  <motion.div
                    key={`${viewYear}-${viewMonth0}-grid`}
                    custom={monthDir}
                    initial={{ opacity: 0, x: monthDir * 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -monthDir * 32 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-7 gap-[6px] w-full"
                  >
                    {Array.from({ length: calendarGrid.leadingEmptyCount }).map(
                      (_, idx) => (
                        <span key={`empty-${idx}`} className="h-[36px]" aria-hidden="true" />
                      )
                    )}

                    {calendarGrid.cells.map((cell) => {
                      const isSelected = cell.dateStr === selectedDate;
                      return (
                        <button
                          key={cell.dateStr}
                          type="button"
                          disabled={cell.disabled}
                          onClick={() => handlePickFromModal(cell.dateStr)}
                          aria-label={cell.dateStr}
                          aria-pressed={isSelected}
                          className={cn(
                            "relative flex h-[36px] w-full items-center justify-center rounded-input border text-xs font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                            cell.disabled
                              ? "border-transparent bg-transparent text-text-muted/35 cursor-not-allowed"
                              : isSelected
                              ? "border-primary bg-primary text-white"
                              : cell.isToday
                              ? "border-primary/60 bg-primary/10 text-primary hover:bg-primary hover:text-white"
                              : "border-border/70 bg-surface-2/50 text-text hover:border-primary/40 hover:bg-surface-2"
                          )}
                        >
                          {cell.dayNumber}
                        </button>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              <div className="flex items-center justify-between gap-2 border-t border-border pt-3 text-xs">
                <span className="text-text-muted">
                  Monday to Saturday, past dates disabled
                </span>
                <button
                  type="button"
                  onClick={() => setCalendarOpen(false)}
                  className="rounded-input border border-border bg-surface-2 px-3 py-1.5 text-xs font-medium text-text hover:border-primary/40"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>,
          document.body
        )}

        {/* Step 1: Flat 30-Minute Time Slots Grid (No outer bordered box) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-small font-medium text-text">
              Available 30-minute slots
            </span>
            <span className="text-xs tabular-nums text-text-muted">
              {availableSlots.length} {availableSlots.length === 1 ? "slot" : "slots"} open
            </span>
          </div>

          {!availabilityVerified && !loadingSlots && (
            <p className="border-l-2 border-border pl-3.5 py-1 text-xs text-text-muted">
              These times are requests. We confirm each one by email within one business day.
            </p>
          )}

          {loadingSlots ? (
            <div className="flex items-center justify-center gap-2 py-8 text-xs text-text-muted">
              <Loader2 strokeWidth={1.5} className="h-4 w-4 animate-spin text-primary" />
              <span>Checking free slots on EliavaTech&apos;s Google Calendar</span>
            </div>
          ) : slotsError ? (
            <div role="alert" className="rounded-lg border border-danger/40 bg-danger/10 p-4 text-xs text-danger">
              {slotsError}
            </div>
          ) : availableSlots.length === 0 ? (
            <div className="py-6 text-center text-small text-text-muted">
              No slots for this day, try another date
            </div>
          ) : (
            <div
              role="radiogroup"
              aria-label="Available 30-minute time slots in IST"
              className="space-y-4"
            >
              {morningSlots.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-text-muted">
                    Morning
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {morningSlots.map((slot) => {
                      const isSelected = slot.time === selectedSlotTime;
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => {
                            setSelectedSlotTime(slot.time);
                            setSubmitError(null);
                          }}
                          className={cn(
                            "inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium tabular-nums whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                            isSelected
                              ? "border-primary/40 bg-surface-2/60 text-text"
                              : "border-border bg-surface text-text hover:border-primary/40"
                          )}
                        >
                          <span>{slot.label}</span>
                          {isSelected && (
                            <Check
                              strokeWidth={1.75}
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-primary shrink-0"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {afternoonSlots.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-text-muted">
                    Afternoon
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {afternoonSlots.map((slot) => {
                      const isSelected = slot.time === selectedSlotTime;
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => {
                            setSelectedSlotTime(slot.time);
                            setSubmitError(null);
                          }}
                          className={cn(
                            "inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium tabular-nums whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                            isSelected
                              ? "border-primary/40 bg-surface-2/60 text-text"
                              : "border-border bg-surface text-text hover:border-primary/40"
                          )}
                        >
                          <span>{slot.label}</span>
                          {isSelected && (
                            <Check
                              strokeWidth={1.75}
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-primary shrink-0"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {submitError && (
          <p role="alert" className="text-xs text-danger">
            {submitError}
          </p>
        )}

        <div className="flex justify-end pt-1">
          <Button
            type="button"
            variant="primary"
            size="md"
            disabled={!selectedDate || !selectedSlotTime}
            withArrow
            className="w-full sm:w-auto whitespace-nowrap"
            onClick={() => {
              setSubmitError(null);
              setStep(2);
            }}
          >
            Continue
          </Button>
        </div>
      </motion.fieldset>

      {/* STEP 2: Your details */}
      <form
        onSubmit={handleBookingSubmit}
        noValidate
        className={cn(step !== 2 && "hidden")}
      >
        <motion.fieldset
          key="booking-step-2"
          initial={false}
          animate={{ opacity: step === 2 ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.15 }}
          className="space-y-5 border-0 p-0 m-0"
        >
          <legend className="sr-only">Your details</legend>

          <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface-2/50 px-3.5 py-2.5 text-small">
            <span className="inline-flex items-center gap-2 font-medium tabular-nums text-text">
              <Calendar strokeWidth={1.5} className="h-4 w-4 text-primary shrink-0" />
              <span>
                {selectedDayObj?.fullLabel} · {selectedSlotObj?.label} IST
              </span>
            </span>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="shrink-0 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
            >
              Change
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              ref={nameInputRef}
              label="Your Name"
              required
              autoComplete="name"
              placeholder="Full name"
              value={name}
              error={fieldErrors.name}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) {
                  setFieldErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
            />
            <Input
              ref={emailInputRef}
              label="Business Email"
              type="email"
              required
              autoComplete="email"
              placeholder="name@company.com"
              helperText="Your Google Meet invite will be sent here"
              value={email}
              error={fieldErrors.email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Phone / WhatsApp (Optional)"
              type="tel"
              autoComplete="tel"
              placeholder="+91"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <Select
              label="Topic"
              value={service}
              onChange={(e) => setService(e.target.value)}
              options={[...SERVICE_OPTIONS]}
            />
          </div>

          <Textarea
            label="Notes (Optional)"
            rows={4}
            placeholder="Topics or questions you would like to cover"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <TurnstileWidget
            id={BOOKING_TURNSTILE_ID}
            onToken={setTurnstileToken}
          />

          {submitError && (
            <p role="alert" className="text-xs text-danger">
              {submitError}
            </p>
          )}

          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <Button
              type="button"
              variant="ghost"
              size="md"
              className="w-full sm:w-auto"
              onClick={() => setStep(1)}
            >
              Back
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isSubmitting}
              disabled={!selectedDate || !selectedSlotTime || isSubmitting}
              leftIcon={<Video strokeWidth={1.5} className="h-4 w-4" />}
              className="w-full sm:w-auto shrink-0 whitespace-nowrap"
            >
              Confirm booking
            </Button>
          </div>
        </motion.fieldset>
      </form>
    </Card>
  );
}
export default BookingEmbed;


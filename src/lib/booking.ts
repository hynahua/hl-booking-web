import type { Venue } from "./venues";

export type BookingInput = Record<string, string>;

export type Booking = {
  ref: string;
  venueSlug: string;
  name: string;
  email: string;
  phone: string;
  guests: number;
  notes: string;
  /** restaurant / venue */
  date?: string;
  time?: string;
  eventType?: string;
  /** hotel */
  checkIn?: string;
  checkOut?: string;
  rooms?: number;
  createdAt: string;
};

export type FieldErrors = Partial<Record<string, string>>;

export type ValidationResult =
  | { ok: true; data: Omit<Booking, "ref" | "createdAt"> }
  | { ok: false; errors: FieldErrors };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

export const GUEST_LIMITS = {
  restaurant: { min: 1, max: 20 },
  hotel: { min: 1, max: 8 },
  venue: { min: 10, max: 400 },
} as const;

export const EVENT_TYPES = [
  "Wedding",
  "Birthday",
  "Corporate event",
  "Cocktail party",
  "Other",
];

function int(value: string | undefined): number {
  if (!value || !/^\d+$/.test(value.trim())) return NaN;
  return Number(value.trim());
}

/**
 * Validates a booking request for a venue. `today` is an ISO date
 * (YYYY-MM-DD) so the check is deterministic in tests.
 */
export function validateBooking(
  venue: Venue,
  input: BookingInput,
  today: string,
): ValidationResult {
  const errors: FieldErrors = {};
  const get = (k: string) => (input[k] ?? "").trim();

  const name = get("name");
  const email = get("email");
  const phone = get("phone");
  const notes = get("notes");

  if (name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email.";
  if (phone && !/^[+\d][\d\s()-]{5,}$/.test(phone))
    errors.phone = "Please enter a valid phone number.";
  if (notes.length > 500) errors.notes = "Notes must be 500 characters or fewer.";

  const limits = GUEST_LIMITS[venue.type];
  const guests = int(get("guests"));
  if (Number.isNaN(guests) || guests < limits.min || guests > limits.max)
    errors.guests = `Guests must be between ${limits.min} and ${limits.max}.`;

  const base = { venueSlug: venue.slug, name, email, phone, notes, guests };

  if (venue.type === "hotel") {
    const checkIn = get("checkIn");
    const checkOut = get("checkOut");
    const rooms = int(get("rooms"));
    if (!DATE_RE.test(checkIn)) errors.checkIn = "Choose a check-in date.";
    else if (checkIn < today) errors.checkIn = "Check-in can't be in the past.";
    if (!DATE_RE.test(checkOut)) errors.checkOut = "Choose a check-out date.";
    else if (DATE_RE.test(checkIn) && checkOut <= checkIn)
      errors.checkOut = "Check-out must be after check-in.";
    if (Number.isNaN(rooms) || rooms < 1 || rooms > 5)
      errors.rooms = "Rooms must be between 1 and 5.";

    if (Object.keys(errors).length) return { ok: false, errors };
    return { ok: true, data: { ...base, checkIn, checkOut, rooms } };
  }

  const date = get("date");
  const time = get("time");
  if (!DATE_RE.test(date)) errors.date = "Choose a date.";
  else if (date < today) errors.date = "The date can't be in the past.";
  if (!TIME_RE.test(time)) errors.time = "Choose a time.";

  let eventType: string | undefined;
  if (venue.type === "venue") {
    eventType = get("eventType");
    if (!EVENT_TYPES.includes(eventType))
      errors.eventType = "Choose the type of event.";
  }

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { ...base, date, time, eventType } };
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  const ms = Date.parse(checkOut) - Date.parse(checkIn);
  return Math.round(ms / 86_400_000);
}

/**
 * Practice project: bookings aren't stored anywhere. The confirmed booking is
 * encoded into the confirmation URL so it works on any host (e.g. Vercel's
 * serverless functions) without a database.
 */
export function encodeBooking(b: Booking): string {
  return Buffer.from(JSON.stringify(b), "utf8").toString("base64url");
}

export function decodeBooking(token: string | undefined): Booking | undefined {
  if (!token) return undefined;
  try {
    const b = JSON.parse(Buffer.from(token, "base64url").toString("utf8"));
    if (b && typeof b.ref === "string" && typeof b.venueSlug === "string" && typeof b.name === "string") {
      return b as Booking;
    }
  } catch {
    // fall through
  }
  return undefined;
}

export function newRef(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "HL-";
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

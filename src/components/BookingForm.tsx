"use client";

import { useActionState } from "react";
import { submitBooking, type BookingFormState } from "@/app/actions";
import { EVENT_TYPES, GUEST_LIMITS } from "@/lib/booking";
import type { VenueType } from "@/lib/venues";

const initialState: BookingFormState = { errors: {}, values: {} };

const TIMES = Array.from({ length: 27 }, (_, i) => {
  const mins = 11 * 60 + i * 30; // 11:00 to 24:00
  const h = Math.floor(mins / 60) % 24;
  return `${String(h).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
}).filter((t, i, a) => a.indexOf(t) === i);

export function BookingForm({ venueSlug, type }: { venueSlug: string; type: VenueType }) {
  const [state, action, pending] = useActionState(submitBooking, initialState);
  const v = state.values;
  const e = state.errors;
  const limits = GUEST_LIMITS[type];

  return (
    <form action={action} className="space-y-3" noValidate>
      <input type="hidden" name="venueSlug" value={venueSlug} />

      {type === "hotel" ? (
        <div className="grid grid-cols-2 gap-3">
          <Field label="Check-in" name="checkIn" error={e.checkIn}>
            <input type="date" name="checkIn" defaultValue={v.checkIn} className="field" aria-invalid={!!e.checkIn} />
          </Field>
          <Field label="Check-out" name="checkOut" error={e.checkOut}>
            <input type="date" name="checkOut" defaultValue={v.checkOut} className="field" aria-invalid={!!e.checkOut} />
          </Field>
          <Field label="Guests" name="guests" error={e.guests}>
            <input type="number" name="guests" min={limits.min} max={limits.max} defaultValue={v.guests ?? "2"} className="field" aria-invalid={!!e.guests} />
          </Field>
          <Field label="Rooms" name="rooms" error={e.rooms}>
            <input type="number" name="rooms" min={1} max={5} defaultValue={v.rooms ?? "1"} className="field" aria-invalid={!!e.rooms} />
          </Field>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <Field label="Date" name="date" error={e.date}>
            <input type="date" name="date" defaultValue={v.date} className="field" aria-invalid={!!e.date} />
          </Field>
          <Field label="Time" name="time" error={e.time}>
            <select name="time" defaultValue={v.time ?? (type === "venue" ? "18:00" : "19:00")} className="field" aria-invalid={!!e.time}>
              {TIMES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
          <Field label={type === "venue" ? "Expected guests" : "Guests"} name="guests" error={e.guests}>
            <input
              type="number"
              name="guests"
              min={limits.min}
              max={limits.max}
              defaultValue={v.guests ?? (type === "venue" ? "50" : "2")}
              className="field"
              aria-invalid={!!e.guests}
            />
          </Field>
          {type === "venue" && (
            <Field label="Event type" name="eventType" error={e.eventType}>
              <select name="eventType" defaultValue={v.eventType ?? ""} className="field" aria-invalid={!!e.eventType}>
                <option value="" disabled>
                  Choose…
                </option>
                {EVENT_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
          )}
        </div>
      )}

      <Field label="Full name" name="name" error={e.name}>
        <input name="name" autoComplete="name" defaultValue={v.name} className="field" aria-invalid={!!e.name} />
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Email" name="email" error={e.email}>
          <input type="email" name="email" autoComplete="email" defaultValue={v.email} className="field" aria-invalid={!!e.email} />
        </Field>
        <Field label="Phone (optional)" name="phone" error={e.phone}>
          <input type="tel" name="phone" autoComplete="tel" defaultValue={v.phone} className="field" aria-invalid={!!e.phone} />
        </Field>
      </div>
      <Field label="Notes (optional)" name="notes" error={e.notes}>
        <textarea
          name="notes"
          rows={3}
          defaultValue={v.notes}
          placeholder={type === "hotel" ? "Arrival time, bed preference…" : "Dietary needs, occasion, accessibility…"}
          className="field resize-none"
          aria-invalid={!!e.notes}
        />
      </Field>

      {state.message && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(31,123,255,0.35)] transition hover:brightness-110 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send booking request"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block" data-field={name}>
      <span className="mb-1 block text-xs font-semibold text-slate-600">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

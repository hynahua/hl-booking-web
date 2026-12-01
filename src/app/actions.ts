"use server";

import { redirect } from "next/navigation";
import { encodeBooking, newRef, validateBooking, type FieldErrors } from "@/lib/booking";
import { todayInMelbourne } from "@/lib/dates";
import { getVenue } from "@/lib/venues";

export type BookingFormState = {
  errors: FieldErrors;
  values: Record<string, string>;
  message?: string;
};


export async function submitBooking(
  _prev: BookingFormState,
  formData: FormData,
): Promise<BookingFormState> {
  const values: Record<string, string> = {};
  for (const [k, v] of formData.entries()) {
    if (!k.startsWith("$") && typeof v === "string") values[k] = v;
  }

  const venue = getVenue(values.venueSlug ?? "");
  if (!venue) {
    return { errors: {}, values, message: "That venue no longer exists." };
  }

  const result = validateBooking(venue, values, todayInMelbourne());
  if (!result.ok) {
    return { errors: result.errors, values, message: "Please check the highlighted fields." };
  }

  const token = encodeBooking({ ...result.data, ref: newRef(), createdAt: new Date().toISOString() });
  redirect(`/bookings/confirmed?b=${token}`);
}

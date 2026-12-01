import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { DemoNotice } from "@/components/DemoNotice";
import { decodeBooking, nightsBetween } from "@/lib/booking";
import { getVenue } from "@/lib/venues";

function fmtDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-AU", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function ConfirmedPage({ searchParams }: PageProps<"/bookings/confirmed">) {
  return (
    <Suspense fallback={<p className="py-16 text-center text-sm text-slate-500">Loading your booking…</p>}>
      <BookingDetails searchParams={searchParams} />
    </Suspense>
  );
}

async function BookingDetails({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { b } = await searchParams;
  const booking = decodeBooking(typeof b === "string" ? b : undefined);
  if (!booking) notFound();
  const venue = getVenue(booking.venueSlug);

  const rows: [string, string][] = [
    ["Reference", booking.ref],
    ["Place", venue?.name ?? booking.venueSlug],
  ];
  if (booking.checkIn && booking.checkOut) {
    const n = nightsBetween(booking.checkIn, booking.checkOut);
    rows.push(["Stay", `${fmtDate(booking.checkIn)} → ${fmtDate(booking.checkOut)} (${n} night${n === 1 ? "" : "s"})`]);
    rows.push(["Rooms", String(booking.rooms)]);
  } else if (booking.date) {
    rows.push(["When", `${fmtDate(booking.date)} at ${booking.time}`]);
  }
  if (booking.eventType) rows.push(["Event", booking.eventType]);
  rows.push(["Guests", String(booking.guests)]);
  rows.push(["Name", booking.name]);
  rows.push(["Email", booking.email]);
  if (booking.phone) rows.push(["Phone", booking.phone]);
  if (booking.notes) rows.push(["Notes", booking.notes]);

  return (
    <div className="mx-auto max-w-xl space-y-5 py-4">
      <div className="card p-6 text-center">
        <span className="icon-tile mx-auto size-14">
          <CheckCircle2 className="size-7" />
        </span>
        <h2 className="mt-4 text-2xl font-bold text-navy-900">Booking request received</h2>
        <p className="mt-1 text-sm text-slate-600">
          Thanks, {booking.name.split(" ")[0]}. Here are your details. This is a practice
          booking, so no email is sent.
        </p>
      </div>
      <dl className="card divide-y divide-slate-100 text-sm">
        {rows.map(([k, val]) => (
          <div key={k} className="flex gap-4 px-5 py-3">
            <dt className="w-24 shrink-0 font-medium text-slate-500">{k}</dt>
            <dd className="min-w-0 break-words text-navy-900">{val}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap justify-center gap-3">
        {venue && (
          <Link href={`/venues/${venue.slug}`} className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-navy-800 hover:bg-slate-50">
            Back to {venue.name}
          </Link>
        )}
        <Link href="/" className="rounded-xl bg-navy-800 px-4 py-2 text-sm font-medium text-white hover:bg-navy-700">
          Explore more
        </Link>
      </div>
      <DemoNotice />
    </div>
  );
}

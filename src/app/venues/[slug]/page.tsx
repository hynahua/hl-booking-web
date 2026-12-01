import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { ChevronLeft, MapPin } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { DemoNotice } from "@/components/DemoNotice";
import { TYPE_ICON } from "@/components/icons";
import { VenueImage } from "@/components/VenueImage";
import { todayInMelbourne } from "@/lib/dates";
import { CATEGORIES, VENUES, getVenue, type VenueType } from "@/lib/venues";

export function generateStaticParams() {
  return VENUES.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/venues/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const venue = getVenue(slug);
  return { title: venue ? `Book ${venue.name} · H&L Bookings` : "H&L Bookings" };
}

export default async function VenuePage({ params }: PageProps<"/venues/[slug]">) {
  const { slug } = await params;
  const venue = getVenue(slug);
  if (!venue) notFound();
  const c = CATEGORIES[venue.type];
  const Icon = TYPE_ICON[venue.type];

  return (
    <div className="space-y-5">
      <Link
        href={`/category/${venue.type}`}
        className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-navy-800"
      >
        <ChevronLeft className="size-4" /> {c.plural}
      </Link>

      <div className="grid gap-5 lg:grid-cols-5">
        <section className="card h-fit overflow-hidden lg:col-span-3">
          <div className="relative aspect-[16/9]">
            <VenueImage venue={venue} className="size-full" />
          </div>
          <div className="space-y-4 p-5">
            <div className="flex items-start gap-3">
              <span className="icon-tile size-10 shrink-0">
                <Icon className="size-5" />
              </span>
              <div>
                <h2 className="font-display text-3xl font-semibold text-navy-900">{venue.name}</h2>
                <p className="flex items-center gap-1 text-sm text-slate-500">
                  <MapPin className="size-3.5" /> {venue.suburb} · {"$".repeat(venue.priceLevel)}
                </p>
              </div>
            </div>
            <p className="text-slate-700">{venue.description}</p>
            <ul className="flex flex-wrap gap-2">
              {venue.features.map((f) => (
                <li key={f} className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 ring-1 ring-sky-100">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="card h-fit p-5 lg:col-span-2">
          <h3 className="text-lg font-semibold text-navy-900">
            {venue.type === "hotel" ? "Request a stay" : venue.type === "venue" ? "Enquire about an event" : "Book a table"}
          </h3>
          <p className="mb-4 text-sm text-slate-500">Fill in your details to send a practice booking request.</p>
          <Suspense fallback={<p className="py-10 text-center text-sm text-slate-500">Loading booking form…</p>}>
            <BookingFormToday venueSlug={venue.slug} type={venue.type} />
          </Suspense>
          <DemoNotice className="mt-4" />
        </section>
      </div>
    </div>
  );
}

/** Works out today's date at request time, so the date list is never stale. */
async function BookingFormToday({ venueSlug, type }: { venueSlug: string; type: VenueType }) {
  await connection();
  return <BookingForm venueSlug={venueSlug} type={type} today={todayInMelbourne()} />;
}

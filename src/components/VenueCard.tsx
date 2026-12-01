import Link from "next/link";
import { MapPin } from "lucide-react";
import { CATEGORIES, type Venue } from "@/lib/venues";
import { VenueImage } from "./VenueImage";

export function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Link
      href={`/venues/${venue.slug}`}
      className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="relative aspect-[5/3] overflow-hidden">
        <VenueImage venue={venue} className="size-full transition duration-500 group-hover:scale-105" />
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-navy-800">
          {CATEGORIES[venue.type].label}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="font-semibold text-navy-900">{venue.name}</h3>
        <p className="text-sm text-slate-600">{venue.tagline}</p>
        <div className="mt-auto flex items-center justify-between pt-2 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <MapPin className="size-3.5" />
            {venue.suburb}
          </span>
          <span className="font-medium text-slate-600">{"$".repeat(venue.priceLevel)}</span>
        </div>
      </div>
    </Link>
  );
}

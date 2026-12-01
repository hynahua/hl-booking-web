import Image from "next/image";
import type { Venue } from "@/lib/venues";
import { VenueArt } from "./VenueArt";

/** Shows the venue's photo if it has one, otherwise its SVG illustration. */
export function VenueImage({ venue, className = "" }: { venue: Venue; className?: string }) {
  if (venue.image) {
    return (
      <Image
        src={venue.image}
        alt={venue.name}
        fill
        sizes="(min-width: 1024px) 33vw, 100vw"
        className={`object-cover ${className}`}
      />
    );
  }
  return <VenueArt kind={venue.art} title={venue.name} className={`block ${className}`} />;
}

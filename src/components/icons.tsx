import { BedDouble, CalendarCheck, LayoutGrid, PartyPopper, UtensilsCrossed } from "lucide-react";
import type { VenueType } from "@/lib/venues";

export const TYPE_ICON: Record<VenueType, typeof BedDouble> = {
  restaurant: UtensilsCrossed,
  hotel: BedDouble,
  venue: PartyPopper,
};

export { CalendarCheck, LayoutGrid };

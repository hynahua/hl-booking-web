import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TYPE_ICON } from "@/components/icons";
import { VenueCard } from "@/components/VenueCard";
import { CATEGORIES, VENUE_TYPES, isVenueType, venuesOfType } from "@/lib/venues";

export function generateStaticParams() {
  return VENUE_TYPES.map((type) => ({ type }));
}

export async function generateMetadata({ params }: PageProps<"/category/[type]">): Promise<Metadata> {
  const { type } = await params;
  return { title: isVenueType(type) ? `${CATEGORIES[type].plural} · H&L Bookings` : "H&L Bookings" };
}

export default async function CategoryPage({ params }: PageProps<"/category/[type]">) {
  const { type } = await params;
  if (!isVenueType(type)) notFound();
  const c = CATEGORIES[type];
  const Icon = TYPE_ICON[type];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="icon-tile size-11">
          <Icon className="size-5" />
        </span>
        <div>
          <h2 className="font-display text-3xl font-semibold text-navy-900">{c.plural}</h2>
          <p className="text-sm text-slate-600">{c.blurb}</p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {venuesOfType(type).map((v) => (
          <VenueCard key={v.slug} venue={v} />
        ))}
      </div>
    </div>
  );
}

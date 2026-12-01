import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DemoNotice } from "@/components/DemoNotice";
import { TYPE_ICON } from "@/components/icons";
import { VenueArt } from "@/components/VenueArt";
import { VenueCard } from "@/components/VenueCard";
import { CATEGORIES, VENUES, VENUE_TYPES, venuesOfType } from "@/lib/venues";

export default function Home() {
  const featured = VENUE_TYPES.map((t) => venuesOfType(t)[2] ?? venuesOfType(t)[0]);

  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl font-semibold text-navy-900">What would you like to book?</h2>
          <p className="mt-1 text-sm text-slate-600">
            {VENUES.length} places across Melbourne · choose a category to get started
          </p>
        </div>
        <span className="w-fit rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
          Demo view
        </span>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {VENUE_TYPES.map((t) => {
          const c = CATEGORIES[t];
          const Icon = TYPE_ICON[t];
          return (
            <Link
              key={t}
              href={`/category/${t}`}
              className="card group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="relative h-32 overflow-hidden">
                <VenueArt kind={c.art} title={c.plural} className="block size-full" />
              </div>
              <div className="flex items-start gap-3 p-4">
                <span className="icon-tile size-10 shrink-0">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="flex items-center gap-1 font-semibold text-navy-900">
                    {c.plural}
                    <ArrowRight className="size-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </h3>
                  <p className="text-sm text-slate-600">{c.blurb}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </section>

      <section>
        <h2 className="font-display mb-3 text-2xl font-semibold text-navy-900">Featured</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((v) => (
            <VenueCard key={v.slug} venue={v} />
          ))}
        </div>
      </section>

      <DemoNotice />
    </div>
  );
}

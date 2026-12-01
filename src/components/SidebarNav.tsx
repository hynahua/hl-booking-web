"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATEGORIES, VENUE_TYPES, getVenue, venuesOfType } from "@/lib/venues";
import { LayoutGrid, TYPE_ICON } from "./icons";

export function SidebarNavActive() {
  return <SidebarNav pathname={usePathname()} />;
}

export function SidebarNav({ pathname }: { pathname: string }) {
  // On a venue page, highlight that venue's category.
  const venueMatch = pathname.match(/^\/venues\/([^/]+)/);
  const venueType = venueMatch ? getVenue(venueMatch[1])?.type : undefined;
  const items = [
    { href: "/", label: "Explore", Icon: LayoutGrid, count: undefined as number | undefined },
    ...VENUE_TYPES.map((t) => ({
      href: `/category/${t}`,
      label: CATEGORIES[t].plural,
      Icon: TYPE_ICON[t],
      count: venuesOfType(t).length,
    })),
  ];

  return (
    <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:pb-6">
      {items.map(({ href, label, Icon, count }) => {
        const active =
            href === "/"
              ? pathname === "/"
              : pathname.startsWith(href) || href === `/category/${venueType}`;
        return (
          <Link
            key={href}
            href={href}
            className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
              active
                ? "bg-white/10 font-semibold text-white ring-1 ring-cyan-300/40"
                : "text-white/75 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icon className="size-4" />
            <span>{label}</span>
            {count !== undefined && (
              <span className="ml-auto hidden rounded-full bg-cyan-400/90 px-2 text-xs font-semibold text-navy-900 md:inline">
                {count}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

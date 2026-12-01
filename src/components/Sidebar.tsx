import { Suspense } from "react";
import { SidebarNav, SidebarNavActive } from "./SidebarNav";

export function Sidebar() {
  return (
    <aside className="shrink-0 bg-navy-900 text-white md:w-60">
      <div className="flex items-center gap-2 px-5 pt-5 pb-4">
        <span className="text-lg font-extrabold tracking-tight">H&amp;L</span>
        <span className="h-5 w-px bg-white/30" />
        <span className="text-sm font-medium text-white/80">Bookings</span>
      </div>
      <Suspense fallback={<SidebarNav pathname="" />}>
        <SidebarNavActive />
      </Suspense>
      <div className="mx-4 mb-5 hidden rounded-xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-white/70 md:block">
        Pick a category, choose a place and send your booking request. You&apos;ll get a
        reference number straight away.
      </div>
    </aside>
  );
}

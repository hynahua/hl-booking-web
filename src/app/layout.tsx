import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Sidebar } from "@/components/Sidebar";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
});

export const metadata: Metadata = {
  title: "H&L Bookings",
  description: "Book restaurants, hotels and event venues.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <header className="px-4 pt-10 pb-8 text-center text-white sm:pt-14">
          <p className="text-sm font-semibold tracking-wide text-cyan-200/90">
            H&amp;L <span className="mx-2 text-white/40">|</span> Bookings
          </p>
          <h1 className="font-display mx-auto mt-3 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Book your next{" "}
            <em className="bg-gradient-to-r from-cyan-200 via-sky-300 to-cyan-100 bg-clip-text font-medium text-transparent italic">
              table, stay or event
            </em>
          </h1>
          <p className="mt-3 text-base text-white/80 sm:text-lg">
            Restaurants, hotels and venues, all in one place.
          </p>
          <div className="mx-auto mt-5 h-0.5 w-24 rounded-full bg-cyan-300 shadow-[0_0_12px_#38d9ff]" />
        </header>

        <div className="mx-auto max-w-7xl px-3 pb-16 sm:px-6">
          <div className="glow-frame flex flex-col overflow-hidden rounded-3xl bg-panel md:flex-row">
            <Sidebar />
            <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
          </div>
        </div>

        <footer className="pb-10 text-center text-sm text-white/60">
          <span className="rounded-full border border-cyan-300/40 px-4 py-1.5">
            H&amp;L Bookings · demo site
          </span>
        </footer>
      </body>
    </html>
  );
}

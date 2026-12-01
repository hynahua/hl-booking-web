import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h2 className="font-display text-3xl font-semibold text-navy-900">Page not found</h2>
      <p className="mt-2 text-sm text-slate-600">
        That page doesn&apos;t exist.
      </p>
      <Link href="/" className="mt-6 inline-block rounded-xl bg-navy-800 px-4 py-2 text-sm font-medium text-white">
        Back to explore
      </Link>
    </div>
  );
}

import { Info } from "lucide-react";

export function DemoNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-start gap-2 rounded-xl bg-violet-50 px-3 py-2 text-xs text-violet-800 ${className}`}>
      <Info className="mt-0.5 size-3.5 shrink-0" />
      <span>
        Demo site. Venue names are real Melbourne businesses used as examples only. Requests
        made here are not sent to them, and H&amp;L is not affiliated with them.
      </span>
    </p>
  );
}

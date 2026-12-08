import { Zap } from "lucide-react";

export default function FastShipping() {
  return (
    <span className="flex items-center gap-1 text-sm font-emberThin font-bold">
      <Zap size={14} className="text-[var(--amazonLink)]" aria-hidden />
      Two-Day
    </span>
  );
}

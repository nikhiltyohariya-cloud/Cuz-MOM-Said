import { X } from "lucide-react";
import type { Hotspot } from "../types/history";

interface HotspotPopupProps {
  hotspot: Hotspot;
  onClose: () => void;
}

export function HotspotPopup({ hotspot, onClose }: HotspotPopupProps) {
  return (
    <aside
      aria-label={`Details for ${hotspot.label}`}
      className="archival-scroll z-20 max-h-60 sm:max-h-80 w-full max-w-md overflow-y-auto rounded-lg border border-[#2c221e]/20 bg-[#faf6ed] p-3.5 sm:p-4 shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono-archival text-[11px] font-medium text-[#b55239]">
            {hotspot.dateOrPeriod}
          </p>
          <h3 className="font-serif-display text-base font-bold text-[#2c221e] leading-snug">
            {hotspot.label}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${hotspot.label} details`}
          className="rounded p-1 text-[#5a4a42] hover:bg-[#2c221e]/8 hover:text-[#2c221e] focus-visible:outline-2 focus-visible:outline-[#b55239]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {hotspot.keywords.length > 0 && (
        <p className="mt-2 text-xs font-medium text-[#3d4f5c]">
          {hotspot.keywords.join(" · ")}
        </p>
      )}

      <p className="mt-2.5 text-sm leading-relaxed text-[#2c221e]">
        {hotspot.examSummary}
      </p>

      <div className="mt-3 border-t border-[#2c221e]/10 pt-2.5 text-xs text-[#5a4a42]">
        <span className="font-semibold text-[#2c221e]">Source: </span>
        <span>{hotspot.primarySource}</span>
      </div>

      {hotspot.hinglishHook && (
        <div className="mt-2 rounded border border-[#c29b48]/35 bg-[#f5efe2] px-2.5 py-2 text-xs text-[#2c221e]">
          <span className="font-semibold text-[#943d27]">Memory Hook: </span>
          <span>{hotspot.hinglishHook}</span>
        </div>
      )}
    </aside>
  );
}

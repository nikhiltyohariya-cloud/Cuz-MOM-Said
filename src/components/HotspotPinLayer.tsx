import type { Hotspot } from "../types/history";

interface HotspotPinLayerProps {
  hotspots: Hotspot[];
  activeHotspotId: string | null;
  syncedHotspotId: string | null;
  compact?: boolean;
  onSelectHotspot: (hotspot: Hotspot) => void;
}

export function HotspotPinLayer({
  hotspots,
  activeHotspotId,
  syncedHotspotId,
  compact = false,
  onSelectHotspot,
}: HotspotPinLayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {hotspots.map((hs, index) => {
        const isSelected = activeHotspotId === hs.id;
        const isSynced = syncedHotspotId === hs.id;
        const isActive = isSelected || isSynced;

        return (
          <button
            key={hs.id}
            type="button"
            onClick={() => onSelectHotspot(hs)}
            aria-label={`Inspect ${hs.label}`}
            aria-pressed={isSelected}
            style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
            className="pointer-events-auto group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b55239]"
          >
            <span className="relative flex h-5 w-5 sm:h-7 sm:w-7 shrink-0 items-center justify-center">
              {isActive && (
                <span
                  aria-hidden="true"
                  className="anim-pulse-ring absolute inset-0 rounded-full bg-[#b55239]/40"
                />
              )}
              <span
                className={`relative flex h-5 w-5 sm:h-7 sm:w-7 items-center justify-center rounded-full border text-[10px] sm:text-xs font-semibold font-mono-archival transition-transform duration-150 group-hover:scale-110 ${
                  isActive
                    ? "border-[#faf6ed] bg-[#b55239] text-[#faf6ed] shadow-md scale-110"
                    : "border-[#2c221e]/35 bg-[#faf6ed]/95 text-[#2c221e] shadow-sm"
                }`}
              >
                {index + 1}
              </span>
            </span>

            {!compact && (
              <span
                className={`hidden sm:inline-block max-w-[135px] lg:max-w-[165px] truncate rounded border px-2 py-0.5 text-[11px] font-semibold tracking-tight transition-colors duration-150 ${
                  isActive
                    ? "border-[#b55239] bg-[#2c221e] text-[#faf6ed] shadow-sm"
                    : "border-[#2c221e]/20 bg-[#faf6ed]/92 text-[#2c221e] group-hover:border-[#b55239]"
                }`}
              >
                {hs.label}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}


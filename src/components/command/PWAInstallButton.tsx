import React, { useState } from "react";
import { Smartphone } from "lucide-react";
import { usePWAInstall } from "../../hooks/usePWAInstall";

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={`inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] font-bold text-[#0A0B0F] transition-colors hover:bg-[#34D399] cursor-pointer whitespace-nowrap ${
          compact ? "min-h-[36px] px-2.5 py-1.5 text-xs" : "min-h-[40px] px-3.5 py-2 text-xs"
        }`}
      >
        <Smartphone className="h-3.5 w-3.5 shrink-0" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#12141C] font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer whitespace-nowrap ${
            compact ? "min-h-[36px] px-2.5 py-1.5 text-xs" : "min-h-[40px] px-3.5 py-2 text-xs"
          }`}
        >
          <Smartphone className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
          <span>Install</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Install on iPhone or iPad"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          >
            <div className="cc-card w-full max-w-sm rounded-2xl p-5 space-y-3">
              <h3 className="text-base font-bold text-[#F4F5F7]">Install on iPhone / iPad</h3>
              <p className="text-xs leading-relaxed text-[#9BA1B0]">
                1. Tap the <strong className="text-[#F4F5F7]">Share</strong> icon in Safari.
                <br />
                2. Tap <strong className="text-[#F4F5F7]">Add to Home Screen</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="min-h-[38px] w-full rounded-lg bg-[#D4AF37] text-xs font-bold text-[#0A0B0F] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

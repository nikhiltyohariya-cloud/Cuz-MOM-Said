import { createContext, useContext, type ReactNode } from "react";
import type { Hotspot, StageViewMode } from "../types/history";
import type { CameraFocusTransform } from "../utils/videoTimeline";
import { HotspotPinLayer } from "./HotspotPinLayer";

interface VideoStageContextValue {
  stageMode: StageViewMode;
  cameraFocus: CameraFocusTransform;
  spotlightHotspot: Hotspot | null;
}

const DEFAULT_VIDEO_STAGE_CONTEXT: VideoStageContextValue = {
  stageMode: "interactive",
  cameraFocus: { scale: 1, translateXPercent: 0, translateYPercent: 0 },
  spotlightHotspot: null,
};

const VideoStageContext = createContext<VideoStageContextValue>(DEFAULT_VIDEO_STAGE_CONTEXT);

export function VideoStageProvider({
  value,
  children,
}: {
  value: VideoStageContextValue;
  children: ReactNode;
}) {
  return <VideoStageContext.Provider value={value}>{children}</VideoStageContext.Provider>;
}

export function useVideoStage() {
  return useContext(VideoStageContext);
}

interface SceneStageFrameProps {
  toolbar?: ReactNode;
  hotspots: Hotspot[];
  activeHotspotId: string | null;
  syncedHotspotId: string | null;
  compactPins?: boolean;
  onSelectHotspot: (hotspot: Hotspot) => void;
  children: ReactNode;
}

export function SceneStageFrame({
  toolbar,
  hotspots,
  activeHotspotId,
  syncedHotspotId,
  compactPins = false,
  onSelectHotspot,
  children,
}: SceneStageFrameProps) {
  const { stageMode, cameraFocus, spotlightHotspot } = useVideoStage();
  const isVideo = stageMode === "video";

  return (
    <div className="flex h-full w-full flex-col">
      {!isVideo && toolbar && (
        <div className="z-20 flex shrink-0 flex-wrap items-center justify-end gap-2 border-b border-[#2c221e]/10 bg-[#faf6ed] px-3 py-1.5">
          {toolbar}
        </div>
      )}

      <div className={`flex flex-1 min-h-0 ${isVideo ? "p-0" : "p-1 sm:p-2"}`}>
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ containerType: "size" }}
        >
          <div
            className={`relative overflow-hidden ${isVideo ? "bg-[#f5efe2]" : ""}`}
            style={{
              width: "min(100cqw, calc(100cqh * 1000 / 540))",
              height: "min(100cqh, calc(100cqw * 540 / 1000))",
            }}
          >
            <div
              className="relative h-full w-full transition-transform duration-700 ease-out will-change-transform"
              style={
                isVideo
                  ? {
                      transform: `scale(${cameraFocus.scale}) translate(${cameraFocus.translateXPercent}%, ${cameraFocus.translateYPercent}%)`,
                    }
                  : undefined
              }
            >
              {children}

              {/* Interactive Hotspot Pins */}
              {!isVideo && hotspots.length > 0 && (
                <HotspotPinLayer
                  hotspots={hotspots}
                  activeHotspotId={activeHotspotId}
                  syncedHotspotId={syncedHotspotId}
                  compact={compactPins}
                  onSelectHotspot={onSelectHotspot}
                />
              )}

              {/* Video Mode Spotlight Focal Indicator */}
              {isVideo && spotlightHotspot && (
                <div
                  className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${spotlightHotspot.x}%`, top: `${spotlightHotspot.y}%` }}
                  aria-hidden="true"
                >
                  <span className="absolute -inset-3 rounded-full border-2 border-[#b55239]/75 anim-pulse-ring" />
                  <span className="relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#faf6ed] bg-[#b55239] shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#faf6ed]" />
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

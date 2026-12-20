import React, { useMemo, useState } from "react";
import { CheckCircle2, ChevronDown, ChevronRight, GitBranch, ZoomIn, ZoomOut } from "lucide-react";
import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type BoardsSubjectId,
  type ChapterMindMap,
  type MindMapNode,
} from "../../types/command";

interface MindMapViewProps {
  mindMaps: ChapterMindMap[];
  masteredChapterIds: string[];
  onToggleChapterMastered: (chapterId: string) => void;
}

export const MindMapView: React.FC<MindMapViewProps> = ({
  mindMaps,
  masteredChapterIds,
  onToggleChapterMastered,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<BoardsSubjectId | "all">("all");
  const [selectedId, setSelectedId] = useState<string>(mindMaps[0]?.chapterId ?? "");
  const [collapsedBranchIds, setCollapsedBranchIds] = useState<string[]>([]);
  const [selectedNode, setSelectedNode] = useState<MindMapNode | null>(null);
  const [zoom, setZoom] = useState(1);

  const filtered = useMemo(
    () => mindMaps.filter((m) => (subjectFilter === "all" ? true : m.subjectId === subjectFilter)),
    [mindMaps, subjectFilter]
  );

  const activeMap = useMemo(
    () => filtered.find((m) => m.chapterId === selectedId) ?? filtered[0] ?? mindMaps[0],
    [filtered, selectedId, mindMaps]
  );

  const cfg = activeMap ? SUBJECT_MAP[activeMap.subjectId] : SUBJECT_CONFIGS[0];
  const isMastered = activeMap ? masteredChapterIds.includes(activeMap.chapterId) : false;

  const toggleBranch = (id: string) => {
    setCollapsedBranchIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#F4F5F7]">
            2D Mind Maps
          </h1>
          <p className="text-sm text-[#9BA1B0]">
            Interactive concept trees for all 71 NCERT chapters across 5 subjects.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.1).toFixed(1))))}
            aria-label="Zoom out mind map"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#12141C] text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="font-mono-data text-xs text-[#9BA1B0] w-11 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(1))))}
            aria-label="Zoom in mind map"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#12141C] text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSubjectFilter("all")}
          className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
            subjectFilter === "all"
              ? "bg-[#D4AF37] text-[#0A0B0F]"
              : "border border-white/[0.08] bg-[#12141C] text-[#9BA1B0] hover:text-[#F4F5F7]"
          }`}
        >
          All ({mindMaps.length})
        </button>
        {SUBJECT_CONFIGS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSubjectFilter(c.id)}
            className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
              subjectFilter === c.id
                ? "border border-[#D4AF37]/45 bg-[#191C27] text-[#F4F5F7]"
                : "border border-white/[0.08] bg-[#12141C] text-[#9BA1B0] hover:text-[#F4F5F7]"
            }`}
          >
            {c.shortName}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <aside className="cc-card rounded-2xl p-3 xl:col-span-4">
          <ul className="cc-scroll max-h-[560px] space-y-1.5 overflow-y-auto pr-1">
            {filtered.map((m) => {
              const sCfg = SUBJECT_MAP[m.subjectId];
              const active = activeMap?.chapterId === m.chapterId;
              const done = masteredChapterIds.includes(m.chapterId);
              return (
                <li key={m.chapterId}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(m.chapterId);
                      setSelectedNode(m.root);
                      setCollapsedBranchIds([]);
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-[#D4AF37]/65 bg-[#191C27]"
                        : "border-white/[0.06] bg-[#0A0B0F] hover:border-white/[0.2]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-mono-data text-[10px] font-semibold" style={{ color: sCfg.accentHex }}>
                        {sCfg.shortName} · Ch. {m.chapterNumber}
                      </span>
                      <p className="truncate text-xs font-semibold text-[#F4F5F7]">{m.title}</p>
                    </div>
                    {done && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <section className="cc-card flex flex-col rounded-2xl p-5 xl:col-span-8">
          {activeMap && (
            <>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
                <div>
                  <div className="flex items-center gap-1.5 font-mono-data text-xs" style={{ color: cfg.accentHex }}>
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>{cfg.name} ({cfg.code}) · Ch. {activeMap.chapterNumber}</span>
                  </div>
                  <h2 className="mt-0.5 text-lg font-bold text-[#F4F5F7]">{activeMap.title}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleChapterMastered(activeMap.chapterId)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                    isMastered
                      ? "border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981]"
                      : "border-white/[0.1] bg-[#191C27] text-[#F4F5F7] hover:border-[#D4AF37]/45"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isMastered ? "Mastered" : "Mark Mastered"}
                </button>
              </div>

              <div className="cc-scroll min-h-[340px] flex-1 overflow-auto rounded-xl border border-white/[0.08] bg-[#0A0B0F] p-5">
                <div
                  style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }}
                  className="space-y-4 transition-transform duration-150"
                >
                  {/* Root Node */}
                  <button
                    type="button"
                    onClick={() => setSelectedNode(activeMap.root)}
                    style={{ borderColor: cfg.accentHex }}
                    className="rounded-xl border bg-[#191C27] px-4 py-3 text-left cursor-pointer"
                  >
                    <p className="font-mono-data text-[10px]" style={{ color: cfg.accentHex }}>
                      Central Concept
                    </p>
                    <p className="text-base font-extrabold text-[#F4F5F7]">{activeMap.root.label}</p>
                  </button>

                  {/* Branches */}
                  <div className="ml-6 space-y-3 border-l border-white/[0.12] pl-5">
                    {activeMap.root.children?.map((branch) => {
                      const collapsed = collapsedBranchIds.includes(branch.id);
                      return (
                        <div key={branch.id} className="space-y-2">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleBranch(branch.id)}
                              aria-label={collapsed ? `Expand ${branch.label}` : `Collapse ${branch.label}`}
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/[0.1] bg-[#12141C] text-[#9BA1B0] hover:text-[#F4F5F7] cursor-pointer"
                            >
                              {collapsed ? (
                                <ChevronRight className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => setSelectedNode(branch)}
                              className="rounded-lg border border-white/[0.1] bg-[#12141C] px-3.5 py-2 text-left hover:border-[#D4AF37]/50 cursor-pointer"
                            >
                              <p className="text-sm font-bold text-[#F4F5F7]">{branch.label}</p>
                            </button>
                          </div>

                          {!collapsed && branch.children && (
                            <div className="ml-9 flex flex-wrap gap-2">
                              {branch.children.map((leaf) => (
                                <button
                                  key={leaf.id}
                                  type="button"
                                  onClick={() => setSelectedNode(leaf)}
                                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium text-left transition-colors cursor-pointer ${
                                    selectedNode?.id === leaf.id
                                      ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#F4F5F7]"
                                      : "border-white/[0.08] bg-[#191C27] text-[#CBD5E1] hover:border-white/[0.2]"
                                  }`}
                                >
                                  {leaf.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Inspector */}
              <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#191C27] p-4">
                <p className="font-mono-data text-[11px]" style={{ color: cfg.accentHex }}>
                  Node Inspector
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#F4F5F7]">
                  {(selectedNode ?? activeMap.root).label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#9BA1B0]">
                  {(selectedNode ?? activeMap.root).detail}
                </p>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};

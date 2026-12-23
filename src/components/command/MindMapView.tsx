import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Focus,
  GitBranch,
  ListTree,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  SUBJECT_CONFIGS,
  SUBJECT_MAP,
  type BoardsSubjectId,
  type ChapterMindMap,
  type MindMapNode,
} from "../../types/command";
import {
  buildCircularMindMapLayout,
  type CircleLayoutNode,
} from "../../utils/mindMapLayout";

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
  const [viewMode, setViewMode] = useState<"circle" | "outline">("circle");
  const [isolateBranch, setIsolateBranch] = useState<boolean>(false);
  const [collapsedBranchIds, setCollapsedBranchIds] = useState<string[]>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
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

  // Map flat lookup of raw MindMapNode by id so Node Inspector always resolves cleanly
  const nodeLookup = useMemo(() => {
    const map = new Map<string, { node: MindMapNode; branchId: string; level: 0 | 1 | 2 }>();
    if (!activeMap) return map;
    map.set(activeMap.root.id, { node: activeMap.root, branchId: activeMap.root.id, level: 0 });
    for (const branch of activeMap.root.children ?? []) {
      map.set(branch.id, { node: branch, branchId: branch.id, level: 1 });
      for (const leaf of branch.children ?? []) {
        map.set(leaf.id, { node: leaf, branchId: branch.id, level: 2 });
      }
    }
    return map;
  }, [activeMap]);

  const activeSelection = useMemo(() => {
    if (!activeMap) return null;
    if (selectedNodeId && nodeLookup.has(selectedNodeId)) {
      return nodeLookup.get(selectedNodeId)!;
    }
    return nodeLookup.get(activeMap.root.id) ?? null;
  }, [activeMap, selectedNodeId, nodeLookup]);

  const activeBranchId = useMemo(() => {
    if (!activeSelection || activeSelection.level === 0) return null;
    return activeSelection.branchId;
  }, [activeSelection]);

  const layout = useMemo(() => {
    if (!activeMap) return null;
    return buildCircularMindMapLayout(
      activeMap,
      isolateBranch && activeBranchId ? activeBranchId : null
    );
  }, [activeMap, isolateBranch, activeBranchId]);

  useEffect(() => {
    if (activeMap && (!selectedNodeId || !nodeLookup.has(selectedNodeId))) {
      setSelectedNodeId(activeMap.root.id);
    }
  }, [activeMap, selectedNodeId, nodeLookup]);

  const orderedNodeIds = useMemo(
    () => (layout ? layout.orderedNodes.map((n) => n.id) : []),
    [layout]
  );

  const currentStepIdx = useMemo(() => {
    if (!activeSelection || orderedNodeIds.length === 0) return 0;
    const idx = orderedNodeIds.indexOf(activeSelection.node.id);
    return idx >= 0 ? idx : 0;
  }, [activeSelection, orderedNodeIds]);

  const handleSelectChapter = (chapterId: string, rootId: string) => {
    setSelectedId(chapterId);
    setSelectedNodeId(rootId);
    setCollapsedBranchIds([]);
    setIsolateBranch(false);
    setZoom(1);
  };

  const handleStepNode = (delta: -1 | 1) => {
    if (orderedNodeIds.length === 0) return;
    const nextIdx = (currentStepIdx + delta + orderedNodeIds.length) % orderedNodeIds.length;
    setSelectedNodeId(orderedNodeIds[nextIdx]);
  };

  const toggleBranch = (id: string) => {
    setCollapsedBranchIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const renderWrappedSvgText = (
    node: CircleLayoutNode,
    fillColor: string,
    fontSize: number,
    fontWeight: number,
    yShift = 0
  ) => {
    const lineHeight = fontSize + 3;
    const totalHeight = (node.lines.length - 1) * lineHeight;
    const startY = node.y + yShift - totalHeight / 2;
    return (
      <text
        x={node.x}
        y={startY}
        textAnchor="middle"
        dominantBaseline="central"
        fill={fillColor}
        fontSize={fontSize}
        fontWeight={fontWeight}
        style={{ pointerEvents: "none", userSelect: "none" }}
      >
        {node.lines.map((line, idx) => (
          <tspan key={idx} x={node.x} dy={idx === 0 ? 0 : lineHeight}>
            {line}
          </tspan>
        ))}
      </text>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#F4F5F7]">
            Circular Mind Map Flow Charts
          </h1>
          <p className="text-sm text-[#9BA1B0]">
            Interactive concentric circle flow diagrams for all {mindMaps.length} NCERT chapters across 5 subjects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#12141C] p-1">
            <button
              type="button"
              onClick={() => setViewMode("circle")}
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                viewMode === "circle"
                  ? "bg-[#D4AF37] text-[#0A0B0F]"
                  : "text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              <CircleDot className="h-3.5 w-3.5" />
              Circle Flow
            </button>
            <button
              type="button"
              onClick={() => setViewMode("outline")}
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                viewMode === "outline"
                  ? "bg-[#D4AF37] text-[#0A0B0F]"
                  : "text-[#9BA1B0] hover:text-[#F4F5F7]"
              }`}
            >
              <ListTree className="h-3.5 w-3.5" />
              Outline
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.1).toFixed(1))))}
              aria-label="Zoom out mind map"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#12141C] text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="font-mono-data text-xs text-[#9BA1B0] w-11 text-center tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(1))))}
              aria-label="Zoom in mind map"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#12141C] text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setIsolateBranch(false);
                if (activeMap) setSelectedNodeId(activeMap.root.id);
              }}
              aria-label="Reset mind map view"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#12141C] text-[#9BA1B0] hover:border-[#D4AF37]/50 hover:text-[#F4F5F7] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Subject Filter Strip */}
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
        {/* Chapter Picker Sidebar */}
        <aside className="cc-card rounded-2xl p-3 xl:col-span-3">
          <ul className="cc-scroll max-h-[680px] space-y-1.5 overflow-y-auto pr-1">
            {filtered.map((m) => {
              const sCfg = SUBJECT_MAP[m.subjectId];
              const active = activeMap?.chapterId === m.chapterId;
              const done = masteredChapterIds.includes(m.chapterId);
              return (
                <li key={m.chapterId}>
                  <button
                    type="button"
                    onClick={() => handleSelectChapter(m.chapterId, m.root.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-[#D4AF37]/65 bg-[#191C27]"
                        : "border-white/[0.06] bg-[#0A0B0F] hover:border-white/[0.2]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className="font-mono-data text-[10px] font-semibold"
                        style={{ color: sCfg.accentHex }}
                      >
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

        {/* Main Circular Flowchart Stage + Node Inspector */}
        <section className="cc-card flex flex-col rounded-2xl p-5 xl:col-span-9">
          {activeMap && layout && (
            <>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
                <div>
                  <div
                    className="flex items-center gap-1.5 font-mono-data text-xs"
                    style={{ color: cfg.accentHex }}
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>
                      {cfg.name} ({cfg.code}) · Ch. {activeMap.chapterNumber}
                    </span>
                  </div>
                  <h2 className="mt-0.5 text-lg font-bold text-[#F4F5F7]">{activeMap.title}</h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {viewMode === "circle" && activeBranchId && (
                    <button
                      type="button"
                      onClick={() => setIsolateBranch((v) => !v)}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                        isolateBranch
                          ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]"
                          : "border-white/[0.1] bg-[#12141C] text-[#9BA1B0] hover:text-[#F4F5F7]"
                      }`}
                    >
                      <Focus className="h-3.5 w-3.5" />
                      {isolateBranch ? "Show Full Circle" : "Focus Selected Branch"}
                    </button>
                  )}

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
              </div>

              {/* Topic Stage Quick Jump Strip */}
              <div className="mb-3 flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedNodeId(activeMap.root.id);
                    setIsolateBranch(false);
                  }}
                  className={`min-h-[28px] rounded-md px-2.5 text-[11px] font-semibold cursor-pointer ${
                    activeSelection?.level === 0
                      ? "bg-[#D4AF37] text-[#0A0B0F]"
                      : "border border-white/[0.08] bg-[#0A0B0F] text-[#9BA1B0] hover:text-[#F4F5F7]"
                  }`}
                >
                  Center Hub
                </button>
                {(activeMap.root.children ?? []).map((b, idx) => {
                  const isBranchActive = activeBranchId === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSelectedNodeId(b.id)}
                      className={`min-h-[28px] rounded-md px-2.5 text-[11px] font-semibold cursor-pointer ${
                        isBranchActive
                          ? "border border-[#D4AF37]/60 bg-[#191C27] text-[#F4F5F7]"
                          : "border border-white/[0.08] bg-[#0A0B0F] text-[#9BA1B0] hover:text-[#F4F5F7]"
                      }`}
                    >
                      <span className="font-mono-data mr-1" style={{ color: cfg.accentHex }}>
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      {b.label}
                    </button>
                  );
                })}
              </div>

              {viewMode === "circle" ? (
                <div className="cc-scroll relative min-h-[480px] flex-1 overflow-auto rounded-xl border border-white/[0.08] bg-[#0A0B0F] p-2">
                  <div
                    className="mx-auto flex items-center justify-center transition-transform duration-150"
                    style={{
                      width: `${Math.round(zoom * 100)}%`,
                      minWidth: "680px",
                    }}
                  >
                    <svg
                      viewBox={`0 0 ${layout.width} ${layout.height}`}
                      className="h-auto w-full max-h-[560px]"
                      role="img"
                      aria-label={`Circular flow chart mind map for ${activeMap.title}`}
                    >
                      <defs>
                        <marker
                          id="mm-arrow-accent"
                          viewBox="0 0 10 10"
                          refX="8"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 1 L 10 5 L 0 9 z" fill={cfg.accentHex} />
                        </marker>
                        <marker
                          id="mm-arrow-muted"
                          viewBox="0 0 10 10"
                          refX="8"
                          refY="5"
                          markerWidth="5.5"
                          markerHeight="5.5"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
                        </marker>
                        <marker
                          id="mm-arrow-ring"
                          viewBox="0 0 10 10"
                          refX="8"
                          refY="5"
                          markerWidth="5.5"
                          markerHeight="5.5"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#D4AF37" />
                        </marker>
                      </defs>

                      {/* Concentric guide rings for visual clarity */}
                      {!isolateBranch && (
                        <>
                          <circle
                            cx={layout.cx}
                            cy={layout.cy}
                            r={210}
                            fill="none"
                            stroke="rgba(255,255,255,0.05)"
                            strokeDasharray="6 6"
                          />
                          <circle
                            cx={layout.cx}
                            cy={layout.cy}
                            r={388}
                            fill="none"
                            stroke="rgba(255,255,255,0.04)"
                            strokeDasharray="4 8"
                          />
                        </>
                      )}

                      {/* Directional Flowchart Connectors */}
                      {layout.edges.map((edge) => {
                        const isFocusedEdge =
                          !activeBranchId ||
                          edge.branchId === activeBranchId ||
                          edge.kind === "ring-flow";
                        const isActiveBranchEdge =
                          Boolean(activeBranchId) &&
                          edge.branchId === activeBranchId &&
                          edge.kind !== "ring-flow";

                        if (edge.kind === "ring-flow") {
                          return (
                            <path
                              key={edge.id}
                              d={edge.d}
                              fill="none"
                              stroke="rgba(212, 175, 55, 0.42)"
                              strokeWidth={2}
                              strokeDasharray="5 5"
                              markerEnd="url(#mm-arrow-ring)"
                            />
                          );
                        }

                        return (
                          <path
                            key={edge.id}
                            d={edge.d}
                            fill="none"
                            stroke={
                              isActiveBranchEdge
                                ? cfg.accentHex
                                : isFocusedEdge
                                ? "rgba(148, 163, 184, 0.55)"
                                : "rgba(148, 163, 184, 0.18)"
                            }
                            strokeWidth={isActiveBranchEdge ? 2.6 : 1.7}
                            markerEnd={
                              isActiveBranchEdge ? "url(#mm-arrow-accent)" : "url(#mm-arrow-muted)"
                            }
                          />
                        );
                      })}

                      {/* Outer Ring: Leaf Sub-Point Circles */}
                      {layout.leaves.map((leaf) => {
                        const isSelected = activeSelection?.node.id === leaf.id;
                        const isHighlighted =
                          !activeBranchId || leaf.branchId === activeBranchId;
                        return (
                          <g
                            key={leaf.id}
                            role="button"
                            tabIndex={0}
                            aria-label={`${leaf.label}. ${leaf.detail}`}
                            onClick={() => setSelectedNodeId(leaf.id)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelectedNodeId(leaf.id);
                              }
                            }}
                            style={{
                              cursor: "pointer",
                              opacity: isHighlighted ? 1 : 0.3,
                              transition: "opacity 150ms ease",
                            }}
                          >
                            <circle
                              cx={leaf.x}
                              cy={leaf.y}
                              r={leaf.r}
                              fill={isSelected ? "#1E2433" : "#12151F"}
                              stroke={
                                isSelected
                                  ? "#D4AF37"
                                  : isHighlighted && activeBranchId === leaf.branchId
                                  ? cfg.accentHex
                                  : "rgba(255,255,255,0.18)"
                              }
                              strokeWidth={isSelected ? 3 : 1.6}
                            />
                            {renderWrappedSvgText(leaf, "#E2E8F0", 10.5, 600)}
                          </g>
                        );
                      })}

                      {/* Ring 1: Topic Stage Circles */}
                      {layout.branches.map((branch) => {
                        const isSelected = activeSelection?.node.id === branch.id;
                        const isBranchActive = activeBranchId === branch.id;
                        const isDimmed = Boolean(activeBranchId) && !isBranchActive;
                        return (
                          <g
                            key={branch.id}
                            role="button"
                            tabIndex={0}
                            aria-label={`Stage ${branch.stepIndex}: ${branch.label}`}
                            onClick={() => setSelectedNodeId(branch.id)}
                            onDoubleClick={() => {
                              setSelectedNodeId(branch.id);
                              setIsolateBranch((v) => !v);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelectedNodeId(branch.id);
                              }
                            }}
                            style={{
                              cursor: "pointer",
                              opacity: isDimmed ? 0.35 : 1,
                              transition: "opacity 150ms ease",
                            }}
                          >
                            <circle
                              cx={branch.x}
                              cy={branch.y}
                              r={branch.r}
                              fill={isSelected || isBranchActive ? "#1D2232" : "#151822"}
                              stroke={isSelected ? "#D4AF37" : cfg.accentHex}
                              strokeWidth={isSelected ? 3.5 : 2.2}
                            />
                            <text
                              x={branch.x}
                              y={branch.y - branch.r + 16}
                              textAnchor="middle"
                              fill={cfg.accentHex}
                              fontSize={10.5}
                              fontWeight={700}
                              style={{ pointerEvents: "none", userSelect: "none" }}
                            >
                              {String(branch.stepIndex ?? 1).padStart(2, "0")}
                            </text>
                            {renderWrappedSvgText(branch, "#F4F5F7", 11, 700, 6)}
                          </g>
                        );
                      })}

                      {/* Center Hub Circle */}
                      <g
                        role="button"
                        tabIndex={0}
                        aria-label={`Central Concept: ${layout.center.label}`}
                        onClick={() => {
                          setSelectedNodeId(layout.center.id);
                          setIsolateBranch(false);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedNodeId(layout.center.id);
                            setIsolateBranch(false);
                          }
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        <circle
                          cx={layout.center.x}
                          cy={layout.center.y}
                          r={layout.center.r + 6}
                          fill="none"
                          stroke={cfg.accentHex}
                          strokeOpacity={0.25}
                          strokeWidth={2}
                        />
                        <circle
                          cx={layout.center.x}
                          cy={layout.center.y}
                          r={layout.center.r}
                          fill="#191C27"
                          stroke={
                            activeSelection?.level === 0 ? "#D4AF37" : cfg.accentHex
                          }
                          strokeWidth={activeSelection?.level === 0 ? 3.5 : 2.5}
                        />
                        <text
                          x={layout.center.x}
                          y={layout.center.y - layout.center.r + 22}
                          textAnchor="middle"
                          fill={cfg.accentHex}
                          fontSize={10}
                          fontWeight={700}
                          style={{ pointerEvents: "none", userSelect: "none" }}
                        >
                          CHAPTER HUB
                        </text>
                        {renderWrappedSvgText(layout.center, "#F4F5F7", 13.5, 800, 7)}
                      </g>
                    </svg>
                  </div>
                </div>
              ) : (
                /* Clean Outline Mode */
                <div className="cc-scroll min-h-[420px] flex-1 overflow-auto rounded-xl border border-white/[0.08] bg-[#0A0B0F] p-5">
                  <div
                    style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }}
                    className="space-y-4 transition-transform duration-150"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedNodeId(activeMap.root.id)}
                      style={{ borderColor: cfg.accentHex }}
                      className="rounded-xl border bg-[#191C27] px-4 py-3 text-left cursor-pointer"
                    >
                      <p className="font-mono-data text-[10px]" style={{ color: cfg.accentHex }}>
                        Central Concept
                      </p>
                      <p className="text-base font-extrabold text-[#F4F5F7]">
                        {activeMap.root.label}
                      </p>
                    </button>

                    <div className="ml-6 space-y-3 border-l border-white/[0.12] pl-5">
                      {activeMap.root.children?.map((branch, idx) => {
                        const collapsed = collapsedBranchIds.includes(branch.id);
                        return (
                          <div key={branch.id} className="space-y-2">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => toggleBranch(branch.id)}
                                aria-label={
                                  collapsed ? `Expand ${branch.label}` : `Collapse ${branch.label}`
                                }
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
                                onClick={() => setSelectedNodeId(branch.id)}
                                className="rounded-lg border border-white/[0.1] bg-[#12141C] px-3.5 py-2 text-left hover:border-[#D4AF37]/50 cursor-pointer"
                              >
                                <p className="text-sm font-bold text-[#F4F5F7]">
                                  <span className="font-mono-data mr-1.5" style={{ color: cfg.accentHex }}>
                                    {String(idx + 1).padStart(2, "0")}.
                                  </span>
                                  {branch.label}
                                </p>
                              </button>
                            </div>

                            {!collapsed && branch.children && (
                              <div className="ml-9 flex flex-wrap gap-2">
                                {branch.children.map((leaf) => (
                                  <button
                                    key={leaf.id}
                                    type="button"
                                    onClick={() => setSelectedNodeId(leaf.id)}
                                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium text-left transition-colors cursor-pointer ${
                                      activeSelection?.node.id === leaf.id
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
              )}

              {/* Node Inspector & Circular Walkthrough Stepper */}
              <div className="mt-4 flex flex-col gap-3 rounded-xl border border-white/[0.08] bg-[#191C27] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono-data text-[11px]">
                    <span style={{ color: cfg.accentHex }}>
                      {activeSelection?.level === 0
                        ? "Center Hub"
                        : activeSelection?.level === 1
                        ? "Topic Stage Circle"
                        : "Key Sub-Point"}
                    </span>
                    <span aria-hidden="true" className="text-[#9BA1B0]">
                      ·
                    </span>
                    <span className="text-[#9BA1B0] tabular-nums">
                      Node {currentStepIdx + 1} / {Math.max(1, orderedNodeIds.length)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-bold text-[#F4F5F7]">
                    {(activeSelection?.node ?? activeMap.root).label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#9BA1B0]">
                    {(activeSelection?.node ?? activeMap.root).detail}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleStepNode(-1)}
                    aria-label="Previous mind map node"
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-white/[0.1] bg-[#0A0B0F] px-2.5 text-xs font-semibold text-[#F4F5F7] hover:border-[#D4AF37]/50 cursor-pointer whitespace-nowrap"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStepNode(1)}
                    aria-label="Next mind map node"
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#D4AF37] px-3 text-xs font-bold text-[#0A0B0F] hover:bg-[#E2BF4E] cursor-pointer whitespace-nowrap"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};

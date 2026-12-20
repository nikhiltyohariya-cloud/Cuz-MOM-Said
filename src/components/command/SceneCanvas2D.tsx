import React, { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import type { ExplainerScene } from "../../types/command";

interface SceneCanvas2DProps {
  scene: ExplainerScene;
  accentHex: string;
}

export const SceneCanvas2D: React.FC<SceneCanvas2DProps> = ({ scene, accentHex }) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const { visualType, visualData } = scene;
  const nodes = visualData.nodes ?? [];
  const edges = visualData.edges ?? [];
  const items = visualData.items ?? [];
  const highlights = visualData.highlightTerms ?? [];

  const renderDiagramOrMap = (isMap: boolean) => {
    const safeNodes =
      nodes.length > 0
        ? nodes.map((n, idx) => ({
            ...n,
            x: nodes.length === 4 ? [26, 74, 26, 74][idx % 4] : typeof n.x === "number" ? n.x : [25, 75, 25, 75, 50][idx % 5],
            y: nodes.length === 4 ? [27, 27, 73, 73][idx % 4] : typeof n.y === "number" ? n.y : [30, 30, 72, 72, 52][idx % 5],
          }))
        : items.slice(0, 4).map((it, idx) => ({
            id: `auto-${idx}`,
            label: it.title,
            sublabel: it.detail.slice(0, 42),
            x: [26, 74, 26, 74][idx % 4],
            y: [27, 27, 73, 73][idx % 4],
          }));

    const selected = safeNodes.find((n) => n.id === selectedNodeId) ?? safeNodes[0];

    return (
      <div className="space-y-3">
        <div className="relative h-[235px] w-full overflow-hidden rounded-lg border border-white/[0.08] bg-[#0A0B0F]">
          <svg viewBox="0 0 800 320" className="h-full w-full" role="img" aria-label={scene.title}>
            <defs>
              <pattern id="cc-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="800" height="320" fill="url(#cc-grid)" />

            {isMap && (
              <path
                d="M 80 250 Q 220 90 420 175 T 730 110"
                fill="none"
                stroke={accentHex}
                strokeOpacity="0.28"
                strokeWidth="3"
                strokeDasharray="8 6"
                className="anim-dash-flow"
              />
            )}

            {edges.map((edge, idx) => {
              const from = safeNodes.find((n) => n.id === edge.from);
              const to = safeNodes.find((n) => n.id === edge.to);
              if (!from || !to) return null;
              const x1 = (from.x / 100) * 800;
              const y1 = (from.y / 100) * 320;
              const x2 = (to.x / 100) * 800;
              const y2 = (to.y / 100) * 320;
              return (
                <g key={`${edge.from}-${edge.to}-${idx}`}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={accentHex}
                    strokeOpacity="0.65"
                    strokeWidth="2"
                    strokeDasharray="7 5"
                    className="anim-dash-flow"
                  />
                  {edge.label && (
                    <text
                      x={(x1 + x2) / 2}
                      y={(y1 + y2) / 2 - 8}
                      textAnchor="middle"
                      fill="#9BA1B0"
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {safeNodes.map((node, idx) => {
            const active = selected?.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  borderColor: active ? accentHex : "rgba(255,255,255,0.12)",
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 max-w-[215px] rounded-lg border bg-[#12141C]/95 px-2.5 py-1.5 text-left transition-transform duration-150 hover:scale-[1.03] cursor-pointer"
              >
                <div className="flex items-start gap-1.5">
                  {isMap ? (
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accentHex }} />
                  ) : (
                    <span className="mt-0.5 font-mono-data text-[10px] font-bold shrink-0" style={{ color: accentHex }}>
                      0{idx + 1}
                    </span>
                  )}
                  <span className="text-xs font-semibold leading-tight line-clamp-2 text-[#F4F5F7]">
                    {node.label}
                  </span>
                </div>
                {node.sublabel && (
                  <p className="mt-0.5 truncate text-[11px] text-[#9BA1B0]">{node.sublabel}</p>
                )}
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 rounded-lg border border-white/[0.08] bg-[#12141C] px-3.5 py-2 text-xs">
            <span className="font-mono-data text-[11px] font-semibold" style={{ color: accentHex }}>
              Selected:
            </span>
            <span className="font-semibold text-[#F4F5F7]">{selected.label}</span>
            {selected.sublabel && <span className="text-[#9BA1B0]">— {selected.sublabel}</span>}
          </div>
        )}
      </div>
    );
  };

  const renderTimeline = () => (
    <div className="space-y-2.5 py-1">
      {(items.length > 0 ? items : [{ title: scene.title, detail: scene.keyTakeaway }]).map((item, idx) => (
        <div
          key={`${item.title}-${idx}`}
          style={{ animationDelay: `${idx * 60}ms` }}
          className="anim-scene-enter flex items-start gap-3.5 rounded-lg border border-white/[0.08] bg-[#0A0B0F] p-3.5"
        >
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono-data text-xs font-bold"
            style={{ borderColor: accentHex, color: accentHex }}
          >
            {idx + 1}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-mono-data text-xs font-semibold" style={{ color: accentHex }}>
              {item.title}
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-[#F4F5F7]">{item.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const renderFlowchart = () => {
    const steps =
      nodes.length > 0
        ? nodes.map((n) => ({ label: n.label, sublabel: n.sublabel ?? "" }))
        : items.map((i) => ({ label: i.title, sublabel: i.detail }));
    return (
      <div className="flex flex-col items-stretch gap-3 py-3 md:flex-row md:flex-wrap md:items-center md:justify-center">
        {steps.map((st, idx) => (
          <React.Fragment key={`${st.label}-${idx}`}>
            <div className="anim-scene-enter min-w-[160px] max-w-[220px] flex-1 rounded-xl border border-white/[0.08] bg-[#0A0B0F] p-3.5">
              <p className="font-mono-data text-[11px]" style={{ color: accentHex }}>
                Step {idx + 1}
              </p>
              <p className="mt-1 text-sm font-bold text-[#F4F5F7]">{st.label}</p>
              {st.sublabel && <p className="mt-0.5 text-xs text-[#9BA1B0]">{st.sublabel}</p>}
            </div>
            {idx < steps.length - 1 && (
              <ArrowRight className="mx-auto h-4 w-4 shrink-0 rotate-90 md:rotate-0" style={{ color: accentHex }} />
            )}
          </React.Fragment>
        ))}
      </div>
    );
  };

  const renderComparison = () => {
    const left = items.filter((i, idx) => i.side === "left" || (!i.side && idx % 2 === 0));
    const right = items.filter((i, idx) => i.side === "right" || (!i.side && idx % 2 === 1));
    return (
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="space-y-2 rounded-xl border border-white/[0.08] bg-[#0A0B0F] p-3.5">
          <p className="font-mono-data text-xs font-semibold" style={{ color: accentHex }}>
            Dimension A
          </p>
          {left.map((it, idx) => (
            <div key={idx} className="border-t border-white/[0.08] pt-2 first:border-t-0 first:pt-0">
              <p className="text-sm font-semibold text-[#F4F5F7]">{it.title}</p>
              <p className="mt-0.5 text-xs text-[#9BA1B0]">{it.detail}</p>
            </div>
          ))}
        </div>
        <div className="space-y-2 rounded-xl border border-white/[0.08] bg-[#0A0B0F] p-3.5">
          <p className="font-mono-data text-xs font-semibold text-[#818CF8]">Dimension B</p>
          {right.map((it, idx) => (
            <div key={idx} className="border-t border-white/[0.08] pt-2 first:border-t-0 first:pt-0">
              <p className="text-sm font-semibold text-[#F4F5F7]">{it.title}</p>
              <p className="mt-0.5 text-xs text-[#9BA1B0]">{it.detail}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderBullets = () => (
    <ul className="space-y-2">
      {(items.length > 0 ? items : [{ title: "Core Concept", detail: scene.keyTakeaway }]).map((it, idx) => (
        <li
          key={idx}
          style={{ animationDelay: `${idx * 55}ms` }}
          className="anim-scene-enter flex items-start gap-3 rounded-lg border border-white/[0.08] bg-[#0A0B0F] p-3"
        >
          <span className="mt-0.5 font-mono-data text-xs font-bold shrink-0" style={{ color: accentHex }}>
            0{idx + 1}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#F4F5F7]">{it.title}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#9BA1B0]">{it.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <div key={scene.sceneId} className="anim-scene-enter space-y-3">
      {visualType === "diagram" && renderDiagramOrMap(false)}
      {visualType === "map-pins" && renderDiagramOrMap(true)}
      {visualType === "timeline" && renderTimeline()}
      {visualType === "flowchart" && renderFlowchart()}
      {visualType === "comparison" && renderComparison()}
      {(visualType === "key-term" || visualType === "bullet-reveal") && renderBullets()}

      {highlights.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/[0.08] pt-2.5 text-xs text-[#9BA1B0]">
          <span className="font-semibold text-[#F4F5F7]">Exam Keywords:</span>
          {highlights.map((kw, idx) => (
            <React.Fragment key={kw}>
              <span className="font-mono-data" style={{ color: accentHex }}>
                {kw}
              </span>
              {idx < highlights.length - 1 && <span aria-hidden="true">·</span>}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};

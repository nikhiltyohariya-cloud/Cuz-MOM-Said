import type { ChapterMindMap, MindMapNode } from "../types/command";

export const MINDMAP_CANVAS_WIDTH = 1240;
export const MINDMAP_CANVAS_HEIGHT = 1040;
export const MINDMAP_CENTER_X = MINDMAP_CANVAS_WIDTH / 2;
export const MINDMAP_CENTER_Y = MINDMAP_CANVAS_HEIGHT / 2;

export interface CircleLayoutNode {
  id: string;
  label: string;
  lines: string[];
  detail: string;
  level: 0 | 1 | 2;
  branchId: string;
  stepIndex?: number;
  x: number;
  y: number;
  r: number;
  angleRad: number;
}

export interface FlowEdge {
  id: string;
  kind: "hub-to-branch" | "branch-to-leaf" | "ring-flow";
  branchId: string;
  fromId: string;
  toId: string;
  d: string;
}

export interface CircularMindMapLayout {
  width: number;
  height: number;
  cx: number;
  cy: number;
  center: CircleLayoutNode;
  branches: CircleLayoutNode[];
  leaves: CircleLayoutNode[];
  edges: FlowEdge[];
  orderedNodes: CircleLayoutNode[];
}

export function wrapCircleLabel(label: string, maxCharsPerLine: number, maxLines: number): string[] {
  const clean = label.trim().replace(/\s+/g, " ");
  if (!clean) return [""];

  const words = clean.split(" ");
  const lines: string[] = [];
  let current = "";

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
      if (lines.length >= maxLines) {
        const prev = lines[maxLines - 1];
        lines[maxLines - 1] =
          prev.length > maxCharsPerLine - 1
            ? `${prev.slice(0, maxCharsPerLine - 1).trimEnd()}…`
            : `${prev}…`;
        return lines;
      }
      current = word.length > maxCharsPerLine ? `${word.slice(0, maxCharsPerLine - 1)}…` : word;
    } else {
      lines.push(`${word.slice(0, maxCharsPerLine - 1)}…`);
      if (lines.length >= maxLines) return lines;
      current = "";
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function edgeEndpointsOnCircles(
  x1: number,
  y1: number,
  r1: number,
  x2: number,
  y2: number,
  r2: number,
  gapStart = 4,
  gapEnd = 8
): { sx: number; sy: number; ex: number; ey: number; dx: number; dy: number } {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  return {
    sx: x1 + ux * (r1 + gapStart),
    sy: y1 + uy * (r1 + gapStart),
    ex: x2 - ux * (r2 + gapEnd),
    ey: y2 - uy * (r2 + gapEnd),
    dx,
    dy,
  };
}

function buildCurvedArrowPath(
  x1: number,
  y1: number,
  r1: number,
  x2: number,
  y2: number,
  r2: number,
  curveOffset = 18
): string {
  const { sx, sy, ex, ey, dx, dy } = edgeEndpointsOnCircles(x1, y1, r1, x2, y2, r2);
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;
  const mx = (sx + ex) / 2 + nx * curveOffset;
  const my = (sy + ey) / 2 + ny * curveOffset;
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
}

function buildArcFlowPath(
  cx: number,
  cy: number,
  ringRadius: number,
  fromNode: CircleLayoutNode,
  toNode: CircleLayoutNode
): string {
  let a1 = fromNode.angleRad;
  let a2 = toNode.angleRad;
  while (a2 <= a1) a2 += Math.PI * 2;
  const angularMargin = (fromNode.r + 12) / ringRadius;
  const endMargin = (toNode.r + 14) / ringRadius;
  const startA = a1 + angularMargin;
  const endA = a2 - endMargin;
  if (endA <= startA) {
    return buildCurvedArrowPath(
      fromNode.x,
      fromNode.y,
      fromNode.r,
      toNode.x,
      toNode.y,
      toNode.r,
      24
    );
  }
  const sx = cx + Math.cos(startA) * ringRadius;
  const sy = cy + Math.sin(startA) * ringRadius;
  const ex = cx + Math.cos(endA) * ringRadius;
  const ey = cy + Math.sin(endA) * ringRadius;
  const largeArc = endA - startA > Math.PI ? 1 : 0;
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${ringRadius.toFixed(1)} ${ringRadius.toFixed(1)} 0 ${largeArc} 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
}

export function buildCircularMindMapLayout(
  map: ChapterMindMap,
  focusedBranchId?: string | null
): CircularMindMapLayout {
  const cx = MINDMAP_CENTER_X;
  const cy = MINDMAP_CENTER_Y;
  const rawBranches = map.root.children ?? [];

  const centerNode: CircleLayoutNode = {
    id: map.root.id,
    label: map.root.label,
    lines: wrapCircleLabel(map.root.label, 14, 3),
    detail: map.root.detail,
    level: 0,
    branchId: map.root.id,
    x: cx,
    y: cy,
    r: 76,
    angleRad: 0,
  };

  const activeBranches = focusedBranchId
    ? rawBranches.filter((b) => b.id === focusedBranchId)
    : rawBranches;

  const isSingleFocus = Boolean(focusedBranchId && activeBranches.length === 1);
  const branchCount = Math.max(1, rawBranches.length);
  const ring1Radius = branchCount >= 6 ? 218 : 205;
  const branchCircleR = branchCount >= 7 ? 52 : 56;

  // Allocate sectors proportionally to leaf count so dense branches get wider arcs
  const weights = rawBranches.map((b) => Math.max(2, b.children?.length ?? 1));
  const totalWeight = weights.reduce((s, w) => s + w, 0) || 1;

  const branches: CircleLayoutNode[] = [];
  const leaves: CircleLayoutNode[] = [];
  const edges: FlowEdge[] = [];

  if (isSingleFocus) {
    const branch = activeBranches[0];
    const branchIdx = Math.max(0, rawBranches.findIndex((b) => b.id === branch.id));
    const focusedCenterNode: CircleLayoutNode = {
      ...centerNode,
      y: cy + 160,
    };
    const branchX = cx;
    const branchY = cy - 35;
    const branchNode: CircleLayoutNode = {
      id: branch.id,
      label: branch.label,
      lines: wrapCircleLabel(branch.label, 15, 3),
      detail: branch.detail,
      level: 1,
      branchId: branch.id,
      stepIndex: branchIdx + 1,
      x: branchX,
      y: branchY,
      r: 64,
      angleRad: -Math.PI / 2,
    };
    branches.push(branchNode);
    edges.push({
      id: `edge-${focusedCenterNode.id}-${branchNode.id}`,
      kind: "hub-to-branch",
      branchId: branch.id,
      fromId: focusedCenterNode.id,
      toId: branchNode.id,
      d: buildCurvedArrowPath(
        focusedCenterNode.x,
        focusedCenterNode.y,
        focusedCenterNode.r,
        branchNode.x,
        branchNode.y,
        branchNode.r,
        0
      ),
    });

    const branchLeaves = branch.children ?? [];
    const span = Math.PI * 1.15;
    const startAngle = -Math.PI / 2 - span / 2;
    const leafCount = Math.max(1, branchLeaves.length);
    branchLeaves.forEach((leaf: MindMapNode, lIdx: number) => {
      const t = leafCount === 1 ? 0.5 : lIdx / (leafCount - 1);
      const angle = startAngle + t * span;
      const dist = 215;
      const lx = branchX + Math.cos(angle) * dist;
      const ly = branchY + Math.sin(angle) * dist;
      const leafNode: CircleLayoutNode = {
        id: leaf.id,
        label: leaf.label,
        lines: wrapCircleLabel(leaf.label, 14, 3),
        detail: leaf.detail,
        level: 2,
        branchId: branch.id,
        x: lx,
        y: ly,
        r: 50,
        angleRad: angle,
      };
      leaves.push(leafNode);
      edges.push({
        id: `edge-${branchNode.id}-${leafNode.id}`,
        kind: "branch-to-leaf",
        branchId: branch.id,
        fromId: branchNode.id,
        toId: leafNode.id,
        d: buildCurvedArrowPath(
          branchNode.x,
          branchNode.y,
          branchNode.r,
          leafNode.x,
          leafNode.y,
          leafNode.r,
          10
        ),
      });
    });

    return {
      width: MINDMAP_CANVAS_WIDTH,
      height: MINDMAP_CANVAS_HEIGHT,
      cx,
      cy,
      center: focusedCenterNode,
      branches,
      leaves,
      edges,
      orderedNodes: [focusedCenterNode, ...branches, ...leaves],
    };
  }

  let globalLeafIdx = 0;
  const totalLeaves = Math.max(
    1,
    rawBranches.reduce((s, b) => s + Math.max(1, b.children?.length ?? 0), 0)
  );
  const leafCircleR = totalLeaves > 20 ? 38 : 41;
  const startTop = -Math.PI / 2;

  rawBranches.forEach((branch, bIdx) => {
    const branchLeaves = branch.children ?? [];
    const branchLeafCount = Math.max(1, branchLeaves.length);
    const firstLeafAngle = startTop + ((globalLeafIdx + 0.5) / totalLeaves) * Math.PI * 2;
    const lastLeafAngle =
      startTop + ((globalLeafIdx + branchLeafCount - 0.5) / totalLeaves) * Math.PI * 2;
    const midAngle = (firstLeafAngle + lastLeafAngle) / 2;

    const bx = cx + Math.cos(midAngle) * ring1Radius;
    const by = cy + Math.sin(midAngle) * ring1Radius;

    const branchNode: CircleLayoutNode = {
      id: branch.id,
      label: branch.label,
      lines: wrapCircleLabel(branch.label, 14, 3),
      detail: branch.detail,
      level: 1,
      branchId: branch.id,
      stepIndex: bIdx + 1,
      x: bx,
      y: by,
      r: branchCircleR,
      angleRad: midAngle,
    };
    branches.push(branchNode);

    edges.push({
      id: `edge-${centerNode.id}-${branchNode.id}`,
      kind: "hub-to-branch",
      branchId: branch.id,
      fromId: centerNode.id,
      toId: branchNode.id,
      d: buildCurvedArrowPath(
        centerNode.x,
        centerNode.y,
        centerNode.r,
        branchNode.x,
        branchNode.y,
        branchNode.r,
        14
      ),
    });

    if (branchLeaves.length === 0) {
      globalLeafIdx += 1;
    } else {
      branchLeaves.forEach((leaf, lIdx) => {
        const leafAngle = startTop + ((globalLeafIdx + 0.5) / totalLeaves) * Math.PI * 2;
        // 88px radial stagger alternates inner & outer leaf rings cleanly inside 1040px height
        const staggeredRadius = globalLeafIdx % 2 === 0 ? 360 : 450;

        const lx = cx + Math.cos(leafAngle) * staggeredRadius;
        const ly = cy + Math.sin(leafAngle) * staggeredRadius;

        const leafNode: CircleLayoutNode = {
          id: leaf.id,
          label: leaf.label,
          lines: wrapCircleLabel(leaf.label, 13, 3),
          detail: leaf.detail,
          level: 2,
          branchId: branch.id,
          x: lx,
          y: ly,
          r: leafCircleR,
          angleRad: leafAngle,
        };
        leaves.push(leafNode);
        edges.push({
          id: `edge-${branchNode.id}-${leafNode.id}`,
          kind: "branch-to-leaf",
          branchId: branch.id,
          fromId: branchNode.id,
          toId: leafNode.id,
          d: buildCurvedArrowPath(
            branchNode.x,
            branchNode.y,
            branchNode.r,
            leafNode.x,
            leafNode.y,
            leafNode.r,
            lIdx % 2 === 0 ? -10 : 10
          ),
        });
        globalLeafIdx += 1;
      });
    }
  });

  // Connect Ring-1 topic circles in clockwise sequential study order
  if (branches.length >= 2) {
    for (let i = 0; i < branches.length; i += 1) {
      const from = branches[i];
      const to = branches[(i + 1) % branches.length];
      edges.push({
        id: `ring-${from.id}-${to.id}`,
        kind: "ring-flow",
        branchId: from.id,
        fromId: from.id,
        toId: to.id,
        d: buildArcFlowPath(cx, cy, ring1Radius, from, to),
      });
    }
  }

  return {
    width: MINDMAP_CANVAS_WIDTH,
    height: MINDMAP_CANVAS_HEIGHT,
    cx,
    cy,
    center: centerNode,
    branches,
    leaves,
    edges,
    orderedNodes: [centerNode, ...branches, ...leaves],
  };
}

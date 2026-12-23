import test from "node:test";
import assert from "node:assert/strict";
import { ALL_CHAPTER_MIND_MAPS } from "../data/commandData";
import { buildCircularMindMapLayout, wrapCircleLabel } from "./mindMapLayout";

test("wrapCircleLabel splits cleanly within char and line limits", () => {
  const lines = wrapCircleLabel("Bricks, Beads and Bones of Harappa", 14, 3);
  assert.ok(lines.length >= 2 && lines.length <= 3);
  assert.ok(lines.every((l) => l.length <= 15));
});

test("buildCircularMindMapLayout lays out all 71 chapters without circle overlap or canvas clipping", () => {
  assert.equal(ALL_CHAPTER_MIND_MAPS.length, 71);

  for (const map of ALL_CHAPTER_MIND_MAPS) {
    const layout = buildCircularMindMapLayout(map);
    const allNodes = [layout.center, ...layout.branches, ...layout.leaves];

    // All nodes must stay inside SVG bounds
    for (const node of allNodes) {
      assert.ok(
        node.x - node.r >= 0 && node.x + node.r <= layout.width,
        `${map.chapterId} node "${node.label}" clipped horizontally (x=${node.x}, r=${node.r})`
      );
      assert.ok(
        node.y - node.r >= 0 && node.y + node.r <= layout.height,
        `${map.chapterId} node "${node.label}" clipped vertically (y=${node.y}, r=${node.r})`
      );
      assert.ok(node.lines.length >= 1 && node.lines.length <= 3);
    }

    // Pairwise non-overlap check across center, branches, and leaves
    for (let i = 0; i < allNodes.length; i += 1) {
      for (let j = i + 1; j < allNodes.length; j += 1) {
        const a = allNodes[i];
        const b = allNodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        assert.ok(
          dist >= a.r + b.r + 2,
          `${map.chapterId} overlap between "${a.label}" and "${b.label}": dist=${dist.toFixed(1)} < min=${a.r + b.r + 2}`
        );
      }
    }

    // Ring flow connects all topic branches in circular order
    const ringEdges = layout.edges.filter((e) => e.kind === "ring-flow");
    if (layout.branches.length >= 2) {
      assert.equal(ringEdges.length, layout.branches.length);
    }
  }
});

test("buildCircularMindMapLayout branch isolation isolates focused branch and its leaves cleanly", () => {
  const ch1 = ALL_CHAPTER_MIND_MAPS[0];
  const firstBranch = ch1.root.children![0];
  const isolated = buildCircularMindMapLayout(ch1, firstBranch.id);

  assert.equal(isolated.branches.length, 1);
  assert.equal(isolated.branches[0].id, firstBranch.id);
  assert.equal(isolated.leaves.length, firstBranch.children?.length ?? 0);

  const allNodes = [isolated.center, ...isolated.branches, ...isolated.leaves];
  for (let i = 0; i < allNodes.length; i += 1) {
    for (let j = i + 1; j < allNodes.length; j += 1) {
      const a = allNodes[i];
      const b = allNodes[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      assert.ok(dist >= a.r + b.r + 2, `Isolated overlap: ${a.label} vs ${b.label}`);
    }
  }
});

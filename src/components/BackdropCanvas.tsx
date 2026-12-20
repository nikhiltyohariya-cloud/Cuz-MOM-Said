import { useEffect, useRef } from "react";

export function BackdropCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motes = Array.from({ length: 28 }, (_, idx) => ({
      x: ((idx * 97 + 13) % 100) / 100,
      y: ((idx * 53 + 29) % 100) / 100,
      r: 0.9 + (idx % 3) * 0.55,
      alpha: 0.08 + (idx % 4) * 0.035,
    }));

    const drawGrid = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.clearRect(0, 0, width, height);

      // Subtle archival blueprint drafting grid
      const step = 40;
      ctx.strokeStyle = "rgba(61, 79, 92, 0.065)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // Corner archival registration crosshairs
      ctx.strokeStyle = "rgba(181, 82, 57, 0.18)";
      ctx.lineWidth = 1;
      const pad = 16;
      const arm = 10;
      const corners = [
        [pad, pad],
        [width - pad, pad],
        [pad, height - pad],
        [width - pad, height - pad],
      ];
      ctx.beginPath();
      for (const [cx, cy] of corners) {
        ctx.moveTo(cx - arm, cy);
        ctx.lineTo(cx + arm, cy);
        ctx.moveTo(cx, cy - arm);
        ctx.lineTo(cx, cy + arm);
      }
      ctx.stroke();

      // Archival parchment specks
      for (const m of motes) {
        ctx.fillStyle = `rgba(194, 155, 72, ${m.alpha})`;
        ctx.beginPath();
        ctx.arc(m.x * width, m.y * height, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    drawGrid();

    const observer = new ResizeObserver(drawGrid);
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

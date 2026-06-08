import { useEffect, useRef } from "react";

/**
 * The opening "living intelligence universe".
 * A custom canvas neural network — nodes orbit, edges form when nodes are close.
 * Strict monochrome style in line with the Titan token system.
 */
export function IntelligenceField({
  density = 110,
  className = "",
}: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    let w = 0, h = 0, dpr = 1;
    const mouse = { x: -9999, y: -9999, active: false };

    type N = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean; phase: number };
    let nodes: N[] = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      
      const count = Math.floor((w * h) / 14000) + density;
      nodes = Array.from({ length: count }, (_, i) => {
        const hub = i % 14 === 0;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          r: hub ? 1.8 + Math.random() * 1.2 : 0.6 + Math.random() * 0.8,
          hub,
          phase: Math.random() * Math.PI * 2,
        };
      });
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = true;
    };
    const onLeave = () => { mouse.active = false; mouse.x = -9999; mouse.y = -9999; };
    window.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    const linkDist = 130;
    let t = 0;

    const tick = () => {
      t += 0.006;
      const pulse = 0.5 + 0.5 * Math.sin(t * 0.9);
      ctx.clearRect(0, 0, w, h);

      // background wash
      ctx.fillStyle = "rgba(255, 255, 255, 1)";
      ctx.fillRect(0, 0, w, h);

      // update positions
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < -20) n.x = w + 20; if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20; if (n.y > h + 20) n.y = -20;
        
        if (mouse.active) {
          const dx = mouse.x - n.x, dy = mouse.y - n.y;
          const d2 = dx*dx + dy*dy;
          if (d2 < 200*200) {
            const f = (1 - Math.sqrt(d2)/200) * 0.02;
            n.vx += dx * f * 0.002; n.vy += dy * f * 0.002;
          }
        }
        n.vx *= 0.985; n.vy *= 0.985;
      }

      // edges - Obsidian thin links
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.sqrt(dx*dx + dy*dy);
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * 0.12 * (0.7 + pulse * 0.3);
            ctx.strokeStyle = `rgba(17, 17, 17, ${alpha.toFixed(3)})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }

      // nodes
      for (const n of nodes) {
        const breath = 0.85 + 0.3 * Math.sin(t * 1.2 + n.phase);
        if (n.hub) {
          // Obsidian hub nodes
          ctx.fillStyle = `rgba(17, 17, 17, ${0.85 * breath})`;
          ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 1.6, 0, Math.PI * 2); ctx.fill();
        } else {
          // Graphite regular nodes
          ctx.fillStyle = `rgba(97, 94, 91, ${0.45 * breath})`;
          ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
        }
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [density]);

  return <canvas ref={ref} className={"size-full block " + className} />;
}

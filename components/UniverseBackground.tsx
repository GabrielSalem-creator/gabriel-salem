
import { useEffect, useRef } from 'react';

interface Star {
  x: number; y: number; z: number;
  baseSize: number; brightness: number;
  r: number; g: number; b: number;
  twinkleSpeed: number; twinkleOffset: number;
  isAccent: boolean;
}

export const UniverseBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef   = useRef<number>(0);
  const starsRef  = useRef<Star[]>([]);
  const yawRef    = useRef(0);
  const scrollRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // ── Generate stars on a sphere ────────────────────────────────────────
    const COUNT = 2800;
    const stars: Star[] = [];

    for (let i = 0; i < COUNT; i++) {
      const isAccent = Math.random() < 0.04;  // 4% lime accent stars
      const isWarm   = !isAccent && Math.random() < 0.15;
      const isCool   = !isAccent && !isWarm && Math.random() < 0.2;

      // Fibonacci sphere distribution
      const phi   = Math.acos(1 - 2 * (i + 0.5) / COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r     = 350 + Math.random() * 300;

      stars.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        baseSize:    Math.random() < 0.02 ? Math.random() * 2 + 1.5 : Math.random() * 1.2 + 0.3,
        brightness:  Math.random() * 0.65 + 0.35,
        r: isAccent ? 200 : isWarm ? 255 : isCool ? 200 : 240,
        g: isAccent ? 255 : isWarm ? 220 : isCool ? 210 : 240,
        b: isAccent ? 0   : isWarm ? 200 : isCool ? 255 : 240,
        twinkleSpeed:  Math.random() * 0.025 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
        isAccent,
      });
    }
    starsRef.current = stars;

    // ── Resize ────────────────────────────────────────────────────────────
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // ── Scroll tracking ───────────────────────────────────────────────────
    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      scrollRef.current = max > 0 ? window.scrollY / max : 0;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // ── Render loop ───────────────────────────────────────────────────────
    const FOV = 480;

    const draw = (ts: number) => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Deep space gradient
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.38, 0, W * 0.5, H * 0.5, Math.max(W, H));
      bg.addColorStop(0,   '#0f061e');
      bg.addColorStop(0.4, '#080810');
      bg.addColorStop(1,   '#060606');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Nebula haze
      const neb = ctx.createRadialGradient(W * 0.45, H * 0.35, 0, W * 0.45, H * 0.35, W * 0.45);
      neb.addColorStop(0,   'rgba(50,20,100,0.12)');
      neb.addColorStop(0.6, 'rgba(20,10,60,0.05)');
      neb.addColorStop(1,   'transparent');
      ctx.fillStyle = neb;
      ctx.fillRect(0, 0, W, H);

      // Second nebula cloud offset
      const neb2 = ctx.createRadialGradient(W * 0.7, H * 0.6, 0, W * 0.7, H * 0.6, W * 0.35);
      neb2.addColorStop(0,   'rgba(0,40,80,0.08)');
      neb2.addColorStop(1,   'transparent');
      ctx.fillStyle = neb2;
      ctx.fillRect(0, 0, W, H);

      // Auto-spin + scroll tilt
      yawRef.current  += 0.00028;
      const pitch = scrollRef.current * 0.4;

      const cosY = Math.cos(yawRef.current);
      const sinY = Math.sin(yawRef.current);
      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);

      // Project + sort
      const visible: { px: number; py: number; size: number; alpha: number; star: Star }[] = [];

      for (const star of starsRef.current) {
        // Yaw rotation
        const rx = star.x * cosY - star.z * sinY;
        const rz = star.x * sinY + star.z * cosY;
        // Pitch rotation
        const ry = star.y * cosX - rz * sinX;
        const fz = star.y * sinX + rz * cosX;

        if (fz < -FOV * 0.9) continue; // behind camera

        const scale = FOV / (FOV + fz);
        const px = rx * scale + W / 2;
        const py = ry * scale + H / 2;

        if (px < -20 || px > W + 20 || py < -20 || py > H + 20) continue;

        const twinkle = 0.75 + 0.25 * Math.sin(ts * star.twinkleSpeed + star.twinkleOffset);
        const alpha   = star.brightness * twinkle * Math.min(1, scale * 1.8);

        visible.push({ px, py, size: star.baseSize * scale, alpha, star });
      }

      // Draw back→front
      visible.sort((a, b) => b.size - a.size);

      for (const { px, py, size, alpha, star } of visible) {
        ctx.globalAlpha = alpha;

        // Glow for bright/accent stars
        if (size > 1.2 && alpha > 0.5) {
          ctx.shadowBlur  = star.isAccent ? 14 : 8;
          ctx.shadowColor = `rgb(${star.r},${star.g},${star.b})`;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillStyle = `rgb(${star.r},${star.g},${star.b})`;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.35, size), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha  = 1;
      ctx.shadowBlur   = 0;
      animRef.current  = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    />
  );
};

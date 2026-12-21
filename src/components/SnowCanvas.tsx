import { useEffect, useRef } from 'react';
import { cx, prefersReducedMotion } from '../lib/utils';

interface SnowCanvasProps {
  density?: number;
  fixed?: boolean;
  className?: string;
}

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  sway: number;
  alpha: number;
  gold: boolean;
}

export function SnowCanvas({ density = 1, fixed = true, className }: SnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes: Flake[] = [];
    let raf = 0;
    let time = 0;
    let last = performance.now();
    let disposed = false;
    const reduced = prefersReducedMotion();

    const makeFlake = (initial: boolean): Flake => ({
      x: Math.random(),
      y: initial ? Math.random() : -0.03 - Math.random() * 0.08,
      r: 0.7 + Math.random() * 2.1,
      speed: 0.012 + Math.random() * 0.036,
      drift: 8 + Math.random() * 24,
      phase: Math.random() * Math.PI * 2,
      sway: 0.35 + Math.random() * 0.8,
      alpha: 0.24 + Math.random() * 0.58,
      gold: Math.random() < 0.16,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(64, Math.max(20, width / 13)) * density);
      if (flakes.length === 0) {
        flakes = Array.from({ length: target }, () => makeFlake(true));
      } else if (flakes.length > target) {
        flakes = flakes.slice(0, target);
      } else {
        while (flakes.length < target) flakes.push(makeFlake(true));
      }
      if (reduced) draw(0);
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        if (!reduced) {
          flake.y += flake.speed * dt;
          if (flake.y > 1.04) {
            Object.assign(flake, makeFlake(false));
          }
        }
        const x = flake.x * width + Math.sin(time * flake.sway + flake.phase) * flake.drift;
        const y = flake.y * height;
        ctx.beginPath();
        ctx.fillStyle = flake.gold
          ? `rgba(240, 208, 148, ${flake.alpha})`
          : `rgba(255, 250, 240, ${flake.alpha})`;
        if (flake.r > 2.35) {
          ctx.shadowColor = flake.gold ? 'rgba(240,208,148,.65)' : 'rgba(255,250,240,.55)';
          ctx.shadowBlur = 6;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.arc(x, y, flake.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    const loop = (now: number) => {
      if (disposed) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;
      draw(dt);
      raf = window.requestAnimationFrame(loop);
    };

    const onVisibility = () => {
      if (reduced) return;
      if (document.hidden) {
        window.cancelAnimationFrame(raf);
      } else {
        last = performance.now();
        raf = window.requestAnimationFrame(loop);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    if (!reduced) raf = window.requestAnimationFrame(loop);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [density]);

  return <canvas ref={canvasRef} className={cx('snow-canvas', fixed && 'snow-canvas--fixed', className)} aria-hidden="true" />;
}

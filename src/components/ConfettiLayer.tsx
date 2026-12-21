import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { onConfettiBurst, prefersReducedMotion } from '../lib/utils';

interface Piece {
  tx: number;
  ty: number;
  lift: number;
  rot: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
  shape: 'rect' | 'circle' | 'star' | 'ribbon';
}

interface Burst {
  id: number;
  x: number;
  y: number;
  pieces: Piece[];
}

const COLORS = ['#e8bf78', '#d7a45b', '#c84a3b', '#f7efdf', '#a8bfa8', '#f0d59c', '#e9b7a6'];

function makeBurst(id: number, x: number, y: number, strong: boolean): Burst {
  const reduced = prefersReducedMotion();
  const count = reduced ? 14 : strong ? 64 : 44;
  const pieces: Piece[] = Array.from({ length: count }, (_, i) => {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const radius = (strong ? 100 : 70) + Math.random() * (strong ? 190 : 140);
    return {
      tx: Math.cos(angle) * radius,
      ty: Math.sin(angle) * radius * 0.82 - (strong ? 40 : 20),
      lift: 30 + Math.random() * 60,
      rot: (Math.random() - 0.5) * 900,
      size: 6 + Math.random() * 8,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      delay: Math.random() * 0.12,
      duration: (reduced ? 1.1 : 1.6) + Math.random() * 0.7,
      shape: (['rect', 'circle', 'star', 'ribbon', 'rect'] as const)[Math.floor(Math.random() * 5)],
    };
  });
  return { id, x, y, pieces };
}

export function ConfettiLayer() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    const timers = new Set<number>();
    const unsubscribe = onConfettiBurst((origin) => {
      const id = ++idRef.current;
      const strong = !origin;
      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? window.innerHeight * 0.36;
      setBursts((prev) => [...prev.slice(-2), makeBurst(id, x, y, strong)]);
      const timer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
        timers.delete(timer);
      }, 2800);
      timers.add(timer);
    });
    return () => {
      unsubscribe();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  if (bursts.length === 0) return null;

  return (
    <div className="confetti-layer" aria-hidden="true">
      {bursts.map((burst) =>
        burst.pieces.map((piece, index) => {
          const style = {
            left: `${burst.x}px`,
            top: `${burst.y}px`,
            width: `${piece.size}px`,
            height: `${piece.shape === 'ribbon' ? piece.size * 1.9 : piece.size}px`,
            background: piece.color,
            '--tx': `${piece.tx}px`,
            '--ty': `${piece.ty}px`,
            '--lift': `${piece.lift}px`,
            '--rot': `${piece.rot}deg`,
            '--delay': `${piece.delay}s`,
            '--dur': `${piece.duration}s`,
          } as CSSProperties;
          return (
            <span
              key={`${burst.id}-${index}`}
              className={`confetti confetti--${piece.shape}`}
              style={style}
            />
          );
        }),
      )}
    </div>
  );
}

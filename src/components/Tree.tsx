import { useId, type CSSProperties } from 'react';
import { cx } from '../lib/utils';

interface TreeProps {
  lit: number;
  celebrate?: boolean;
  className?: string;
}

const ORNAMENTS: Array<{ x: number; y: number; color: string }> = [
  { x: 72, y: 66, color: '#d85747' },
  { x: 90, y: 70, color: '#f0d08c' },
  { x: 64, y: 101, color: '#f0d08c' },
  { x: 82, y: 96, color: '#d85747' },
  { x: 100, y: 105, color: '#fbf2df' },
  { x: 76, y: 118, color: '#a9c3a4' },
  { x: 53, y: 144, color: '#d85747' },
  { x: 73, y: 138, color: '#f0d08c' },
  { x: 93, y: 135, color: '#fbf2df' },
  { x: 113, y: 148, color: '#f0d08c' },
  { x: 61, y: 156, color: '#fbf2df' },
  { x: 101, y: 157, color: '#d85747' },
];

function starPoints(cxX: number, cyY: number, outer: number, inner: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cxX + Math.cos(angle) * radius).toFixed(2)},${(cyY + Math.sin(angle) * radius).toFixed(2)}`);
  }
  return pts.join(' ');
}

function sparklePath(x: number, y: number, r: number): string {
  return `M ${x} ${y - r} Q ${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q ${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q ${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q ${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r} Z`;
}

export function Tree({ lit, celebrate = false, className }: TreeProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const id = `tree-${rawId}`;
  const safeLit = Math.max(0, Math.min(12, lit));
  const complete = safeLit >= 12;

  return (
    <svg
      viewBox="0 0 160 208"
      className={cx('tree-art', complete && 'is-complete', celebrate && 'is-celebrating', className)}
      role="img"
      aria-label={`圣诞树，已点亮 ${safeLit} / 12 颗装饰`}
    >
      <defs>
        <linearGradient id={`${id}-pine`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a7d67" />
          <stop offset="55%" stopColor="#235b4b" />
          <stop offset="100%" stopColor="#12392f" />
        </linearGradient>
        <linearGradient id={`${id}-pine-light`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4f9179" />
          <stop offset="100%" stopColor="#2a6553" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="#fbe8bd" />
          <stop offset="50%" stopColor="#e4b96f" />
          <stop offset="100%" stopColor="#b6813f" />
        </linearGradient>
        <linearGradient id={`${id}-pot`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d45949" />
          <stop offset="100%" stopColor="#963027" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f6d58f" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f6d58f" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx="80" cy="199" rx="38" ry="5" fill="#061a15" opacity="0.45" />

      {/* star halo */}
      <circle
        cx="80"
        cy="21"
        r="31"
        fill={`url(#${id}-glow)`}
        className="tree-art__star-halo"
        style={{ opacity: complete ? 1 : 0.22 }}
      />

      {/* sparks around the top when complete */}
      <g className="tree-art__sparkles" fill="#f5d99c">
        <path d={sparklePath(38, 44, 6)} className="tree-sparkle tree-sparkle--1" />
        <path d={sparklePath(126, 58, 5)} className="tree-sparkle tree-sparkle--2" />
        <path d={sparklePath(24, 112, 4.4)} className="tree-sparkle tree-sparkle--3" />
        <path d={sparklePath(140, 120, 4.6)} className="tree-sparkle tree-sparkle--4" />
      </g>

      {/* trunk & pot */}
      <rect x="74" y="163" width="12" height="14" rx="2" fill="#6b4735" />
      <path d="M58 175 H102 L96.5 196 Q95.8 199 92.6 199 H67.4 Q64.2 199 63.5 196 Z" fill={`url(#${id}-pot)`} />
      <path d="M80 175 H102 L96.5 196 Q95.8 199 92.6 199 H80 Z" fill="#531812" opacity="0.22" />
      <rect x="54" y="170" width="52" height="8" rx="4" fill={`url(#${id}-gold)`} />
      <path d="M64 184 H96" stroke="#f0c987" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />

      {/* tier 3 */}
      <path d="M80 80 L135 164 Q139 170 130 170 H30 Q21 170 25 164 Z" fill={`url(#${id}-pine)`} />
      <path d="M80 80 L30 170 H45 L80 108 Z" fill={`url(#${id}-pine-light)`} opacity="0.55" />
      {/* tier 2 */}
      <path d="M80 48 L122 116 Q126 122 116 122 L44 122 Q34 122 38 116 Z" fill={`url(#${id}-pine)`} />
      <path d="M80 48 L38 116 Q34 122 44 122 H56 L80 72 Z" fill={`url(#${id}-pine-light)`} opacity="0.55" />
      {/* tier 1 */}
      <path d="M80 26 L108 76 Q112 82 102 82 L58 82 Q48 82 52 76 Z" fill={`url(#${id}-pine)`} />
      <path d="M80 26 L52 76 Q48 82 58 82 H67 L80 45 Z" fill={`url(#${id}-pine-light)`} opacity="0.55" />

      {/* garland dots */}
      <g fill="none" stroke={`url(#${id}-gold)`} strokeLinecap="round" strokeWidth="2.2" opacity="0.8">
        <path d="M57 74 Q80 83 103 74" strokeDasharray="0.1 7" />
        <path d="M46 114 Q80 124 114 114" strokeDasharray="0.1 7.4" />
        <path d="M36 161 Q80 171 124 161" strokeDasharray="0.1 8" />
      </g>
      {/* snow touches */}
      <g fill="#f8f0df" opacity="0.8">
        <ellipse cx="53" cy="80" rx="5" ry="2" />
        <ellipse cx="106" cy="80" rx="4" ry="1.7" />
        <ellipse cx="39" cy="120" rx="5" ry="2" />
        <ellipse cx="121" cy="120" rx="4.5" ry="1.8" />
        <ellipse cx="27" cy="168" rx="5" ry="2" />
      </g>

      {/* star on top */}
      {complete && <circle cx="80" cy="21" r="22" fill="none" stroke="#f5d99c" strokeOpacity="0.35" className="tree-art__star-ring" />}
      <polygon
        points={starPoints(80, 21, 14.5, 6.4)}
        fill={complete ? `url(#${id}-gold)` : '#5e5740'}
        stroke={complete ? '#fbe8bd' : '#b89a64'}
        strokeOpacity={complete ? 0.95 : 0.5}
        strokeWidth="1.4"
        strokeLinejoin="round"
        className="tree-art__star"
      />

      {/* ornaments */}
      {ORNAMENTS.map((ornament, index) => {
        const isLit = index < safeLit;
        return (
          <g
            key={index}
            className={cx('tree-orn', isLit && 'is-lit')}
            style={{ '--ball': ornament.color, '--orn-delay': `${index * 28}ms` } as CSSProperties}
          >
            {isLit && <circle cx={ornament.x} cy={ornament.y} r="8.5" fill={ornament.color} opacity="0.16" className="tree-orn__halo" />}
            <circle cx={ornament.x} cy={ornament.y} r="4.7" className="tree-orn__ball" />
            <circle cx={ornament.x - 1.5} cy={ornament.y - 1.6} r="1.3" fill="#ffffff" className="tree-orn__glint" />
            <rect x={ornament.x - 1.4} y={ornament.y - 6.2} width="2.8" height="2.2" rx="0.7" fill="#d7a959" className="tree-orn__cap" />
          </g>
        );
      })}
    </svg>
  );
}

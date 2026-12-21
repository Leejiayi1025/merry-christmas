import { useEffect, useRef, useState } from 'react';
import { music } from '../lib/music';
import { cx, fireConfetti, prefersReducedMotion, vibrate } from '../lib/utils';
import { SnowCanvas } from './SnowCanvas';
import { GiftIcon } from './icons';

interface OnboardingProps {
  onEnter: () => void;
}

export function Onboarding({ onEnter }: OnboardingProps) {
  const [opening, setOpening] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const openGift = () => {
    if (opening) return;
    setOpening(true);
    music.enableFromGesture();
    music.pop();
    window.setTimeout(() => music.sparkle(), 180);
    vibrate([12, 40, 30, 40, 60]);
    const reduce = prefersReducedMotion();
    window.setTimeout(() => {
      fireConfetti({ x: window.innerWidth / 2, y: window.innerHeight * 0.42 });
    }, reduce ? 20 : 380);
    timerRef.current = window.setTimeout(
      () => onEnter(),
      reduce ? 220 : 1050,
    );
  };

  return (
    <div className={cx('onboarding', opening && 'is-opening')} role="dialog" aria-modal="true" aria-label="圣诞礼物开场">
      <div className="onboarding__bg" aria-hidden="true" />
      <SnowCanvas fixed={false} density={1.25} className="onboarding__snow" />
      <div className="onboarding__frame" aria-hidden="true" />

      <div className="onboarding__content">
        <div className="onboarding__top">
          <span>DECEMBER · 25</span>
          <i aria-hidden="true">✦</i>
          <span>FOR YOU</span>
        </div>

        <div className="onboarding__gift">
          <div className="onboarding__gift-glow" aria-hidden="true" />
          <svg viewBox="0 0 280 250" className="gift-art" role="img" aria-label="一份系着金色丝带的圣诞礼物">
            <defs>
              <linearGradient id="ob-box" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#db5b4a" />
                <stop offset="100%" stopColor="#9e3027" />
              </linearGradient>
              <linearGradient id="ob-lid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ea6c59" />
                <stop offset="100%" stopColor="#bc4034" />
              </linearGradient>
              <linearGradient id="ob-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fbe7b8" />
                <stop offset="50%" stopColor="#e2b66b" />
                <stop offset="100%" stopColor="#b27c39" />
              </linearGradient>
              <radialGradient id="ob-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f5d693" stopOpacity="0.36" />
                <stop offset="100%" stopColor="#f5d693" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="140" cy="126" r="126" fill="url(#ob-glow)" />
            <ellipse cx="140" cy="228" rx="88" ry="14" fill="#051411" opacity="0.5" />
            <g className="gift-art__sparks" fill="#f4d698">
              <path d="M48 74c.4 3.4 1.7 4.7 5.1 5.1-3.4.4-4.7 1.7-5.1 5.1-.4-3.4-1.7-4.7-5.1-5.1 3.4-.4 4.7-1.7 5.1-5.1Z" />
              <path d="M230 56c.3 2.8 1.4 3.9 4.2 4.2-2.8.3-3.9 1.4-4.2 4.2-.3-2.8-1.4-3.9-4.2-4.2 2.8-.3 3.9-1.4 4.2-4.2Z" />
              <circle cx="224" cy="142" r="2.4" opacity=".7" />
              <circle cx="44" cy="154" r="2" opacity=".6" />
              <circle cx="194" cy="36" r="2" opacity=".55" />
            </g>

            <g className="gift-art__box">
              <rect x="66" y="126" width="148" height="92" rx="10" fill="url(#ob-box)" />
              <path d="M172 126h32a10 10 0 0 1 10 10v72a10 10 0 0 1-10 10h-32Z" fill="#641b16" opacity="0.2" />
              <rect x="128" y="126" width="24" height="92" fill="url(#ob-gold)" />
              <rect x="66" y="158" width="148" height="20" fill="url(#ob-gold)" />
              <path d="M66 158h148M66 178h148" stroke="#8f6129" strokeOpacity=".28" strokeWidth="1.2" />
              <path d="M136 126v15M136 158v20M136 178v40" stroke="#fff4da" strokeOpacity=".38" strokeWidth="2" />
              <rect x="80" y="142" width="6" height="60" rx="3" fill="#fff" opacity=".08" />
            </g>

            <g className="gift-art__lid">
              <rect x="56" y="104" width="168" height="32" rx="9" fill="url(#ob-lid)" />
              <rect x="56" y="124" width="168" height="12" rx="6" fill="#7c211b" opacity=".2" />
              <rect x="128" y="104" width="24" height="32" fill="url(#ob-gold)" />
              <path d="M140 104C98 102 84 58 112 56C128 55 137 82 140 104Z" fill="url(#ob-gold)" />
              <path d="M140 104C182 102 196 58 168 56C152 55 143 82 140 104Z" fill="url(#ob-gold)" />
              <path d="M112 64C104 72 114 92 132 100M168 64C176 72 166 92 148 100" fill="none" stroke="#9a6b2d" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
              <path d="M133 106C120 124 102 138 88 144L82 132C98 126 114 114 124 104Z" fill="url(#ob-gold)" />
              <path d="M147 106C160 124 178 138 192 144L198 132C182 126 166 114 156 104Z" fill="url(#ob-gold)" />
              <circle cx="140" cy="104" r="11" fill="#d8a657" stroke="#f7e2b2" strokeWidth="2" />
            </g>

            <g className="gift-art__tag" transform="rotate(9 208 160)">
              <path d="M176 116 Q194 132 204 146" fill="none" stroke="#e2b66b" strokeWidth="2" />
              <rect x="190" y="142" width="44" height="34" rx="6" fill="#fbf3e4" stroke="#d9b577" strokeWidth="1.4" />
              <circle cx="199" cy="153" r="2.4" fill="#b98f4f" />
              <text x="214" y="166" textAnchor="middle" fill="#a4342b" fontFamily="'DM Serif Display', Georgia, serif" fontSize="17">
                25
              </text>
            </g>
          </svg>
        </div>

        <p className="onboarding__eyebrow">A CHRISTMAS GIFT FOR YOU</p>
        <h1 className="onboarding__title">
          有一份圣诞礼物，
          <br />
          <span>只送给你。</span>
        </h1>
        <p className="onboarding__sub">12 扇小门 · 1 棵会发光的树 · 1 封慢慢读给你的信</p>

        <button type="button" className="btn btn--gold btn--lg onboarding__cta" onClick={openGift} disabled={opening} data-autofocus>
          <GiftIcon size={19} />
          <span>{opening ? '正在拆开…' : '拆开礼物'}</span>
        </button>
        <p className="onboarding__hint">
          <span aria-hidden="true">♪</span> 建议打开声音，效果更好
        </p>
      </div>
    </div>
  );
}

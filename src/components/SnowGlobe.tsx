import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { music } from '../lib/music';
import { cx, prefersReducedMotion, vibrate } from '../lib/utils';
import { SparkleIcon } from './icons';

const FLAKES = Array.from({ length: 22 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const rand = seed / 233280;
  const seed2 = ((i + 7) * 4177 + 12345) % 65521;
  const rand2 = seed2 / 65521;
  return {
    left: `${5 + rand * 90}%`,
    size: 2 + rand2 * 3.6,
    delay: `${-rand * 7}s`,
    duration: `${4.6 + rand2 * 4.2}s`,
    drift: `${(rand - 0.5) * 46}px`,
    swirl: `${(rand2 > 0.5 ? 1 : -1) * (24 + rand * 46)}px`,
    sy: `${-rand2 * 260}px`,
    gold: i % 6 === 0,
  };
});

const HINTS = [
  '点一下水晶球，让雪落下来',
  '雪落下来了，愿望也在路上',
  '再摇一次，把想念摇进雪里',
  '听说对着初雪许愿，会格外灵',
];

export function SnowGlobe() {
  const [shaking, setShaking] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const shake = () => {
    if (shaking) return;
    setShaking(true);
    setHintIndex((prev) => Math.min(prev + 1, HINTS.length - 1));
    music.shake();
    vibrate(12);
    timerRef.current = window.setTimeout(() => setShaking(false), prefersReducedMotion() ? 250 : 1050);
  };

  return (
    <div className={cx('snow-globe', shaking && 'is-shaking')}>
      <div className="snow-globe__halo" aria-hidden="true" />
      <SparkleIcon className="snow-globe__spark snow-globe__spark--1" size={16} aria-hidden="true" />
      <SparkleIcon className="snow-globe__spark snow-globe__spark--2" size={11} aria-hidden="true" />
      <SparkleIcon className="snow-globe__spark snow-globe__spark--3" size={13} aria-hidden="true" />
      <button
        type="button"
        className="snow-globe__button"
        onClick={shake}
        aria-label="摇一摇水晶球，让雪落下来"
      >
        <span className="snow-globe__sphere">
          <span className="snow-globe__scene-wrap">
            <svg viewBox="0 0 300 300" className="snow-globe__scene" role="presentation">
              <defs>
                <radialGradient id="globeSky" cx="34%" cy="24%" r="88%">
                  <stop offset="0%" stopColor="#3f7a6d" />
                  <stop offset="42%" stopColor="#205348" />
                  <stop offset="100%" stopColor="#09231f" />
                </radialGradient>
                <linearGradient id="globeHillBack" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9bbdb3" />
                  <stop offset="100%" stopColor="#6f9d92" />
                </linearGradient>
                <linearGradient id="globeSnowMid" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d8e5db" />
                  <stop offset="100%" stopColor="#a9c6bc" />
                </linearGradient>
                <linearGradient id="globeSnowFront" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fffaf0" />
                  <stop offset="100%" stopColor="#d9e3d8" />
                </linearGradient>
                <linearGradient id="globeRoof" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e16a56" />
                  <stop offset="100%" stopColor="#a4322a" />
                </linearGradient>
                <linearGradient id="globeWall" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f7e8cf" />
                  <stop offset="100%" stopColor="#dcbf9b" />
                </linearGradient>
                <linearGradient id="globeTree" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#347861" />
                  <stop offset="100%" stopColor="#123b30" />
                </linearGradient>
                <linearGradient id="globeCoatGirl" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#de6352" />
                  <stop offset="100%" stopColor="#a6342b" />
                </linearGradient>
                <linearGradient id="globeCoatBoy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3f7f6c" />
                  <stop offset="100%" stopColor="#1a4338" />
                </linearGradient>
                <radialGradient id="globeMoon" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#f6dfae" stopOpacity="0.34" />
                  <stop offset="55%" stopColor="#f6dfae" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#f6dfae" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="globeWarm" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffd889" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#ffd889" stopOpacity="0" />
                </radialGradient>
                <clipPath id="globeClip">
                  <circle cx="150" cy="150" r="150" />
                </clipPath>
              </defs>

              <g clipPath="url(#globeClip)">
                <rect width="300" height="300" fill="url(#globeSky)" />

                {/* night sky */}
                <g fill="#f7e5bd">
                  <circle cx="48" cy="48" r="1.4" opacity="0.85" />
                  <circle cx="82" cy="34" r="1" opacity="0.6" />
                  <circle cx="112" cy="62" r="1.2" opacity="0.7" />
                  <circle cx="176" cy="38" r="1.1" opacity="0.65" />
                  <circle cx="197" cy="76" r="1.5" opacity="0.8" />
                  <circle cx="258" cy="96" r="1" opacity="0.7" />
                  <circle cx="36" cy="108" r="1.2" opacity="0.55" />
                  <circle cx="154" cy="84" r="0.9" opacity="0.55" />
                  <path d="M68 86c.3 2.4 1.2 3.3 3.6 3.6-2.4.3-3.3 1.2-3.6 3.6-.3-2.4-1.2-3.3-3.6-3.6 2.4-.3 3.3-1.2 3.6-3.6Z" opacity="0.8" />
                  <path d="M184 48c.25 2 1 2.75 3 3-2 .25-2.75 1-3 3-.25-2-1-2.75-3-3 2-.25 2.75-1 3-3Z" opacity="0.75" />
                </g>
                <circle cx="222" cy="78" r="54" fill="url(#globeMoon)" />
                <circle cx="222" cy="78" r="25" fill="#f5e2b8" />
                <circle cx="214" cy="70" r="4.5" fill="#e5cd9a" opacity="0.7" />
                <circle cx="231" cy="86" r="3.2" fill="#e5cd9a" opacity="0.6" />
                <circle cx="225" cy="68" r="2.1" fill="#e5cd9a" opacity="0.55" />

                {/* far hills & trees */}
                <path d="M0 194 Q48 172 104 188 T204 176 T300 188 L300 300 L0 300Z" fill="url(#globeHillBack)" opacity="0.72" />
                <g fill="#18483e" opacity="0.78">
                  <path d="M178 194 L188 174 L198 194Z" />
                  <path d="M190 196 L203 168 L216 196Z" />
                  <path d="M20 198 L32 172 L44 198Z" />
                  <path d="M34 200 L44 180 L54 200Z" />
                </g>

                {/* mid snow bank */}
                <path d="M0 214 Q48 198 108 208 T214 202 T300 212 L300 300 L0 300Z" fill="url(#globeSnowMid)" />

                {/* cabin */}
                <rect x="151" y="118" width="15" height="36" rx="1.5" fill="#854237" />
                <rect x="148" y="114" width="21" height="6" rx="3" fill="#fbf4e6" />
                <g className="globe-smoke" fill="none" stroke="#f7efdf" strokeLinecap="round">
                  <path d="M161 108 q-7 -7 0 -14 q7 -7 0 -14" strokeWidth="3.4" opacity="0.24" />
                  <path d="M170 103 q-6 -6 0 -12 q6 -6 0 -12" strokeWidth="2.6" opacity="0.16" />
                </g>
                <ellipse cx="127" cy="186" rx="72" ry="54" fill="url(#globeWarm)" opacity="0.5" />
                <rect x="86" y="162" width="82" height="58" rx="3" fill="url(#globeWall)" />
                <rect x="151" y="162" width="17" height="58" fill="#7d5139" opacity="0.13" />
                {/* windows */}
                <rect x="96" y="176" width="19" height="22" rx="3" fill="#ffd98a" stroke="#7d462f" strokeWidth="2" />
                <rect x="143" y="176" width="19" height="22" rx="3" fill="#ffd98a" stroke="#7d462f" strokeWidth="2" />
                <path d="M105.5 176v22M96 187h19M152.5 176v22M143 187h19" stroke="#8e5537" strokeWidth="1.3" />
                <rect x="93" y="199" width="25" height="4" rx="2" fill="#f9f0df" />
                <rect x="140" y="199" width="25" height="4" rx="2" fill="#f9f0df" />
                {/* door */}
                <path d="M121 220v-31a7.5 7.5 0 0 1 15 0v31Z" fill="#96362c" stroke="#6f2a22" strokeWidth="1.5" />
                <circle cx="133" cy="203" r="1.3" fill="#f0d192" />
                <circle cx="128.5" cy="193" r="5.2" fill="none" stroke="#a7bf9d" strokeWidth="2.4" />
                <circle cx="126.7" cy="196.4" r="1.2" fill="#d04a3c" />
                <circle cx="130.3" cy="196.4" r="1.2" fill="#d04a3c" />
                {/* roof */}
                <path d="M64 167 L125 117 L186 167 Z" fill="url(#globeRoof)" />
                <path d="M125 117 L186 167 L158 167 Z" fill="#5c1915" opacity="0.15" />
                <path d="M68 165 L125 120 L182 165" fill="none" stroke="#fbf5e9" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M82 163 q10 -6 20 0 M146 160 q12 2 24 -1 M98 153 q6 -4 12 -2" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.75" />

                {/* right christmas tree */}
                <rect x="216" y="222" width="8" height="12" rx="1.5" fill="#6d4734" />
                <circle cx="220" cy="126" r="18" fill="url(#globeWarm)" />
                <path d="M220 180 L258 226 Q260 229 256 229 L184 229 Q180 229 182 226 Z" fill="url(#globeTree)" />
                <path d="M220 154 L249 196 Q251 199 247 199 L193 199 Q189 199 191 196 Z" fill="url(#globeTree)" />
                <path d="M220 132 L238 168 Q240 171 236 171 L204 171 Q200 171 202 168 Z" fill="url(#globeTree)" />
                <path d="M214 170 q5 5 11 0 M205 196 q7 5 14 1 M194 225 q10 5 20 1" fill="none" stroke="#e9f0e8" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
                <path d="M220 117 L222.5 123.4 L229.3 123.8 L224 128.1 L225.8 134.7 L220 131 L214.2 134.7 L216 128.1 L210.7 123.8 L217.5 123.4 Z" fill="#f4d28b" stroke="#a67636" strokeWidth="0.8" strokeLinejoin="round" />
                <g>
                  <circle cx="208" cy="186" r="2.8" fill="#e7b964" />
                  <circle cx="233" cy="189" r="2.8" fill="#cf4c3c" />
                  <circle cx="219" cy="205" r="2.5" fill="#f7efdf" />
                  <circle cx="199" cy="218" r="2.8" fill="#e7b964" />
                  <circle cx="245" cy="218" r="2.8" fill="#cf4c3c" />
                  <circle cx="228" cy="222" r="2.5" fill="#e7b964" />
                  <circle cx="236" cy="160" r="2.1" fill="#cf4c3c" />
                  <circle cx="211" cy="162" r="2.1" fill="#f7efdf" />
                </g>

                {/* left little pine */}
                <rect x="45" y="224" width="6" height="11" rx="1.2" fill="#6d4734" />
                <path d="M48 196 L77 231 Q79 233 76 233 L20 233 Q17 233 19 231 Z" fill="#1f5749" />
                <path d="M48 178 L70 211 Q72 213 69 213 L27 213 Q24 213 26 211 Z" fill="#236050" />
                <path d="M48 162 L65 190 Q66 192 64 192 L32 192 Q30 192 31 190 Z" fill="#2a6b59" />
                <path d="M48 161 L52 176 L48 179 L44 176 Z" fill="#fbf5e9" opacity="0.85" />
                <circle cx="38" cy="222" r="2.3" fill="#e7b964" />
                <circle cx="58" cy="204" r="2.2" fill="#cf4c3c" />
                <circle cx="47" cy="184" r="2" fill="#f7efdf" />

                {/* front snow bank */}
                <path d="M0 233 Q52 219 112 232 T220 228 Q262 221 300 231 L300 300 L0 300Z" fill="url(#globeSnowFront)" />
                <ellipse cx="107" cy="227" rx="34" ry="8" fill="#ffd889" opacity="0.2" />
                <path d="M0 263 Q60 252 120 264 T242 260 Q274 256 300 262 L300 300 L0 300Z" fill="#f1eee2" opacity="0.6" />
                {/* footprints */}
                <g fill="#b9cbbf" opacity="0.5">
                  <ellipse cx="128" cy="272" rx="3" ry="1.5" />
                  <ellipse cx="135" cy="268" rx="3" ry="1.5" />
                  <ellipse cx="142" cy="264" rx="2.8" ry="1.4" />
                  <ellipse cx="149" cy="269" rx="2.8" ry="1.4" />
                </g>

                {/* the couple, seen from behind */}
                <g>
                  <ellipse cx="148" cy="269" rx="28" ry="5" fill="#7fa59b" opacity="0.3" />
                  {/* girl */}
                  <rect x="129" y="257" width="5" height="11" rx="2.4" fill="#3d2c2a" />
                  <rect x="137" y="257" width="5" height="11" rx="2.4" fill="#3d2c2a" />
                  <path d="M128 237 Q136 230 144 237 L146 260 Q136 265 126 260 Z" fill="url(#globeCoatGirl)" />
                  <path d="M127.5 233 Q136 237 144.5 233 L145.5 239 Q136 242 127 239 Z" fill="#edc883" />
                  <path d="M128 237 L123 251 L127.5 252 L132 239 Z" fill="#edc883" />
                  <circle cx="136" cy="222" r="7.4" fill="#f3c9ad" />
                  <path d="M128.4 223 Q128 213.4 136.4 213.4 Q144 214 143.6 223 Q140 218.6 136.6 218.8 Q132 218.6 128.4 223Z" fill="#5b3428" />
                  <circle cx="135" cy="212.4" r="3.2" fill="#5b3428" />
                  {/* joined hands */}
                  <path d="M143 239 Q148 244 153 243.5" fill="none" stroke="#b63b30" strokeWidth="5" strokeLinecap="round" />
                  {/* boy */}
                  <rect x="154" y="255" width="5.4" height="12" rx="2.5" fill="#22352f" />
                  <rect x="162" y="255" width="5.4" height="12" rx="2.5" fill="#22352f" />
                  <path d="M152 233 Q160 227 168 233 L170 258 Q160 263 150 258 Z" fill="url(#globeCoatBoy)" />
                  <path d="M151.5 229 Q160 233 168.5 229 L169.5 235 Q160 238 150.5 235 Z" fill="#e7bd76" />
                  <path d="M167 232 L172 247 L168 248.5 L164 234 Z" fill="#e7bd76" />
                  <circle cx="160" cy="218" r="7.8" fill="#f1c5a7" />
                  <path d="M152.2 218.6 Q151.6 208.8 160.4 208.8 Q169 209.2 168.8 218.6 Q164 214.4 160.2 214.6 Q155 214.6 152.2 218.6Z" fill="#3a2b26" />
                  <path d="M151 236 Q145 239 150 247" fill="none" stroke="#2a5d4f" strokeWidth="5.4" strokeLinecap="round" />
                  <circle cx="153.2" cy="243.4" r="3.2" fill="#f2c8ab" />
                </g>

                {/* foreground snowflakes baked in for depth */}
                <g fill="#ffffff" opacity="0.65">
                  <circle cx="46" cy="274" r="1.7" />
                  <circle cx="88" cy="286" r="1.2" />
                  <circle cx="196" cy="274" r="1.6" />
                  <circle cx="248" cy="283" r="1.3" />
                  <circle cx="268" cy="256" r="1.5" />
                  <circle cx="26" cy="250" r="1.2" />
                </g>
              </g>
            </svg>
          </span>
          <span className="snow-globe__flakes" aria-hidden="true">
            {FLAKES.map((flake, index) => (
              <i
                key={index}
                style={
                  {
                    left: flake.left,
                    width: `${flake.size}px`,
                    height: `${flake.size}px`,
                    background: flake.gold ? '#f0d59c' : '#fffaf0',
                    animationDelay: flake.delay,
                    animationDuration: flake.duration,
                    '--drift': flake.drift,
                    '--swirl': flake.swirl,
                    '--sy': flake.sy,
                  } as CSSProperties
                }
              />
            ))}
          </span>
          <span className="snow-globe__glass" aria-hidden="true" />
          <span className="snow-globe__shine" aria-hidden="true" />
        </span>
        <span className="snow-globe__collar" aria-hidden="true" />
        <span className="snow-globe__base" aria-hidden="true">
          <span className="snow-globe__plaque">
            <i>✦</i>
            <span>MERRY CHRISTMAS</span>
            <i>✦</i>
          </span>
        </span>
        <span className="snow-globe__shadow" aria-hidden="true" />
      </button>
      <div className="snow-globe__hint" aria-live="polite">
        <SparkleIcon size={11} />
        <span>{HINTS[hintIndex]}</span>
      </div>
    </div>
  );
}

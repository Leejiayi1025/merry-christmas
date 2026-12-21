import { useId } from 'react';
import type { ArtKind } from '../data/content';
import { cx } from '../lib/utils';

interface MemoryArtProps {
  kind: ArtKind;
  className?: string;
}

function SnowScene({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#163c44" />
          <stop offset="58%" stopColor="#2f6262" />
          <stop offset="100%" stopColor="#7fa095" />
        </linearGradient>
        <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8f1e3" />
          <stop offset="100%" stopColor="#c8d9d0" />
        </linearGradient>
        <radialGradient id={`${id}-lamp`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe1a0" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#f6c775" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#f6c775" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-ray`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe0a1" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#ffe0a1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-umbrella`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dc5c4c" />
          <stop offset="100%" stopColor="#a6342b" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}-sky)`} />
      {/* stars + snow */}
      <g fill="#f8e8c4">
        <circle cx="48" cy="36" r="1.5" opacity=".8" />
        <circle cx="144" cy="28" r="1.1" opacity=".6" />
        <circle cx="312" cy="40" r="1.4" opacity=".7" />
        <circle cx="364" cy="74" r="1.2" opacity=".55" />
        <circle cx="270" cy="64" r="1" opacity=".5" />
        <path d="M174 56c.3 2.4 1.2 3.3 3.6 3.6-2.4.3-3.3 1.2-3.6 3.6-.3-2.4-1.2-3.3-3.6-3.6 2.4-.3 3.3-1.2 3.6-3.6Z" opacity=".75" />
      </g>
      {/* distant hills and pines */}
      <path d="M0 198 Q60 180 120 194 T250 184 T400 196 L400 300 L0 300Z" fill="#6f958d" opacity=".7" />
      <g fill="#28564f">
        <path d="M0 216 L14 186 L28 216Z" />
        <path d="M20 218 L38 176 L56 218Z" />
        <path d="M48 214 L62 184 L76 214Z" />
        <path d="M326 214 L344 172 L362 214Z" />
        <path d="M356 218 L376 182 L396 218Z" />
      </g>
      {/* lamp */}
      <circle cx="94" cy="90" r="118" fill={`url(#${id}-lamp)`} />
      <polygon points="82,84 104,84 156,262 30,262" fill={`url(#${id}-ray)`} />
      <g>
        <rect x="90" y="96" width="6" height="164" rx="3" fill="#192825" />
        <rect x="76" y="255" width="34" height="9" rx="4" fill="#192825" />
        <path d="M92 60 V74" stroke="#192825" strokeWidth="4" strokeLinecap="round" />
        <path d="M78 78 L84 62 H100 L106 78Z" fill="#ffe2a2" stroke="#192825" strokeWidth="3.4" strokeLinejoin="round" />
        <path d="M92 63 V78 M83 65 H101" stroke="#192825" strokeWidth="2.4" opacity=".65" />
        <path d="M77 78 H107 L102 86 H82Z" fill="#192825" />
        <path d="M74 62 L92 48 L110 62Z" fill="#192825" />
        <path d="M78 60 L92 49 L106 60" fill="none" stroke="#f8f1e3" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* bare tree right */}
      <g stroke="#172a27" strokeLinecap="round" fill="none">
        <path d="M354 264 C356 222 352 190 338 152" strokeWidth="7" />
        <path d="M340 160 C328 146 316 140 300 138 M341 164 C356 148 368 140 382 134 M336 146 C338 130 334 118 326 106" strokeWidth="4.5" />
        <path d="M320 143 C314 132 306 126 298 122" strokeWidth="3" />
        <path d="M362 140 C366 126 374 118 382 112" strokeWidth="3" />
      </g>
      {/* snow ground */}
      <path d="M0 226 Q70 206 150 222 T300 216 Q354 210 400 224 L400 300 L0 300Z" fill={`url(#${id}-ground)`} />
      <path d="M0 262 Q90 244 188 262 T400 250 L400 300 L0 300Z" fill="#eef0e4" opacity=".65" />
      {/* couple under umbrella */}
      <ellipse cx="228" cy="266" rx="76" ry="10" fill="#7c9f95" opacity=".32" />
      <g>
        {/* girl */}
        <rect x="194" y="248" width="8" height="20" rx="4" fill="#3d2c2a" />
        <rect x="208" y="248" width="8" height="20" rx="4" fill="#3d2c2a" />
        <path d="M190 218 Q205 208 220 218 L223 252 Q205 259 188 252 Z" fill="#c84739" />
        <path d="M189 212 Q205 218 221 212 L222 221 Q205 225 188 221Z" fill="#f3dfbd" />
        <path d="M190 217 L183 236 L190 238 L196 220Z" fill="#f3dfbd" />
        <circle cx="205" cy="197" r="12" fill="#f2c6a8" />
        <path d="M193 199 Q192 184 205 184 Q218 185 217 199 Q211 192 205 192.5 Q199 192.5 193 199Z" fill="#573226" />
        <circle cx="202" cy="183" r="5.4" fill="#573226" />
        {/* boy */}
        <rect x="237" y="246" width="9" height="22" rx="4.5" fill="#203730" />
        <rect x="252" y="246" width="9" height="22" rx="4.5" fill="#203730" />
        <path d="M231 211 Q246 202 261 211 L264 250 Q247 257 229 250Z" fill="#245044" />
        <path d="M230 206 Q246 212 262 206 L263 214 Q246 218 229 214Z" fill="#e7bd76" />
        <path d="M260 211 L268 232 L261 234 L255 214Z" fill="#e7bd76" />
        <circle cx="246" cy="190" r="12.5" fill="#f0c3a3" />
        <path d="M233.5 191 Q233 178 246 178 Q259 179 258.5 191 Q253 185 246 185.5 Q239 185.5 233.5 191Z" fill="#372923" />
        {/* arm + joined hands */}
        <path d="M218 220 Q228 228 236 226" fill="none" stroke="#a9352c" strokeWidth="8" strokeLinecap="round" />
        <circle cx="230" cy="225" r="5" fill="#f2c6a8" />
      </g>
      {/* umbrella */}
      <g>
        <path d="M224 110 V222" stroke="#2b1f1a" strokeWidth="4" strokeLinecap="round" />
        <path d="M224 222 Q224 232 234 232 Q243 232 243 224" fill="none" stroke="#2b1f1a" strokeWidth="4" strokeLinecap="round" />
        <path d="M145 193 Q151 122 224 114 Q297 122 303 193 Q284 181 264 190 Q244 180 224 190 Q204 180 184 190 Q164 180 145 193Z" fill={`url(#${id}-umbrella)`} />
        <path d="M224 115 Q191 139 184 190 M224 115 Q207 144 204 187 M224 115 Q241 144 244 187 M224 115 Q257 139 264 190" fill="none" stroke="#7e241e" strokeWidth="2" opacity=".55" />
        <path d="M224 116 Q193 128 165 165 Q173 159 184 159 Q192 136 224 118Z" fill="#f7efdf" opacity=".82" />
        <path d="M235 122 Q267 137 288 174 Q283 165 270 163 Q257 138 235 123Z" fill="#f7efdf" opacity=".65" />
        <path d="M224 102 V116" stroke="#e7bd76" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* falling snow */}
      <g fill="#fffaf0" opacity=".85">
        <circle cx="62" cy="132" r="2.4" />
        <circle cx="134" cy="102" r="2" />
        <circle cx="166" cy="160" r="2.2" />
        <circle cx="290" cy="154" r="2.4" />
        <circle cx="332" cy="196" r="2" />
        <circle cx="112" cy="210" r="2" />
        <circle cx="46" cy="190" r="1.6" />
        <circle cx="310" cy="98" r="1.8" />
        <circle cx="374" cy="160" r="2" />
      </g>
    </>
  );
}

function CocoaScene({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-table`} cx="45%" cy="35%" r="85%">
          <stop offset="0%" stopColor="#2a6353" />
          <stop offset="65%" stopColor="#184338" />
          <stop offset="100%" stopColor="#0d2c25" />
        </radialGradient>
        <linearGradient id={`${id}-tray`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8edda" />
          <stop offset="100%" stopColor="#e7d2b2" />
        </linearGradient>
        <radialGradient id={`${id}-cocoa`} cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#8e5238" />
          <stop offset="100%" stopColor="#5a2f20" />
        </radialGradient>
        <linearGradient id={`${id}-mug`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dd6251" />
          <stop offset="100%" stopColor="#a5342b" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}-table)`} />
      <g stroke="#f6e8cf" strokeOpacity=".07" strokeWidth="2">
        <path d="M0 40 H400 M0 100 H400 M0 160 H400 M0 220 H400 M0 280 H400" />
        <path d="M50 0 V300 M120 0 V300 M190 0 V300 M260 0 V300 M330 0 V300" />
      </g>
      {/* tray */}
      <rect x="42" y="34" width="316" height="232" rx="30" fill="#061814" opacity=".35" />
      <rect x="38" y="28" width="316" height="232" rx="30" fill={`url(#${id}-tray)`} />
      <rect x="48" y="38" width="296" height="212" rx="23" fill="none" stroke="#c59b61" strokeOpacity=".45" strokeWidth="1.6" />
      {/* cookie plate */}
      <circle cx="304" cy="96" r="47" fill="#d9c4a5" opacity=".55" />
      <circle cx="304" cy="90" r="45" fill="#fbf4e6" />
      <circle cx="304" cy="90" r="35" fill="#ead8bb" />
      <g>
        <circle cx="288" cy="82" r="15" fill="#d79c5d" />
        <circle cx="311" cy="74" r="13" fill="#cf9253" />
        <circle cx="305" cy="100" r="14" fill="#dca465" />
        <g fill="#5f3525">
          <circle cx="283" cy="79" r="2" /><circle cx="294" cy="85" r="1.8" /><circle cx="288" cy="90" r="1.6" />
          <circle cx="308" cy="70" r="1.8" /><circle cx="316" cy="79" r="1.7" /><circle cx="306" cy="79" r="1.5" />
          <circle cx="301" cy="98" r="1.9" /><circle cx="312" cy="103" r="1.6" /><circle cx="304" cy="106" r="1.4" />
        </g>
      </g>
      {/* pine sprig */}
      <g transform="translate(82 246) rotate(-18)">
        <path d="M-40 4 Q0 -4 44 0" stroke="#2a5a48" strokeWidth="3" fill="none" strokeLinecap="round" />
        <g fill="#3c785f">
          <ellipse cx="-28" cy="-3" rx="10" ry="3.4" transform="rotate(-34 -28 -3)" />
          <ellipse cx="-16" cy="4" rx="10" ry="3.4" transform="rotate(30 -16 4)" />
          <ellipse cx="-6" cy="-4" rx="11" ry="3.6" transform="rotate(-34 -6 -4)" />
          <ellipse cx="8" cy="4" rx="10" ry="3.4" transform="rotate(30 8 4)" />
          <ellipse cx="18" cy="-3" rx="10" ry="3.4" transform="rotate(-34 18 -3)" />
          <ellipse cx="30" cy="2" rx="8" ry="3" transform="rotate(26 30 2)" />
        </g>
        <circle cx="-12" cy="-8" r="3.6" fill="#cf4b3c" />
        <circle cx="12" cy="-7" r="3.2" fill="#cf4b3c" />
        <circle cx="0" cy="1" r="3.4" fill="#d85747" />
      </g>
      {/* candy cane */}
      <g fill="none" strokeLinecap="round">
        <path d="M304 258 L342 218 Q352 206 363 217 Q372 227 362 237 L356 243" stroke="#fbf5e8" strokeWidth="11" />
        <path d="M304 258 L342 218 Q352 206 363 217 Q372 227 362 237 L356 243" stroke="#c8493b" strokeWidth="11" strokeDasharray="4 15" />
      </g>
      {/* left mug */}
      <g>
        <circle cx="191" cy="172" r="18" fill="none" stroke={`url(#${id}-mug)`} strokeWidth="12" />
        <circle cx="148" cy="178" r="48" fill="#07201a" opacity=".25" />
        <circle cx="146" cy="174" r="46" fill={`url(#${id}-mug)`} />
        <circle cx="146" cy="174" r="37" fill="#f5e7cf" />
        <circle cx="146" cy="174" r="31" fill={`url(#${id}-cocoa)`} />
        <path d="M119 162 A31 31 0 0 1 161 150" fill="none" stroke="#f8e8d2" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />
        <g fill="#fff7ea">
          <rect x="131" y="162" width="14" height="12" rx="4" transform="rotate(-12 131 162)" />
          <rect x="148" y="169" width="13" height="11" rx="4" transform="rotate(14 148 169)" />
          <rect x="140" y="178" width="12" height="10" rx="4" transform="rotate(-6 140 178)" />
        </g>
        <path d="M146 167 c-6 -8 -16 -1 -6 7 l6 6 l6 -6 c10 -8 0 -15 -6 -7Z" fill="#e6b06a" opacity=".55" />
        <circle cx="128" cy="158" r="5" fill="#fbf0df" opacity=".85" />
      </g>
      {/* right mug */}
      <g>
        <circle cx="300" cy="161" r="15" fill="none" stroke="#d65748" strokeWidth="10" />
        <circle cx="252" cy="164" r="41" fill="#07201a" opacity=".25" />
        <circle cx="250" cy="160" r="39" fill="#d65b4b" />
        <circle cx="250" cy="160" r="31" fill="#f5e7cf" />
        <circle cx="250" cy="160" r="25.5" fill={`url(#${id}-cocoa)`} />
        <path d="M228 150 A25 25 0 0 1 265 140" fill="none" stroke="#f8e8d2" strokeOpacity=".35" strokeWidth="2.8" strokeLinecap="round" />
        <g fill="#fff7ea">
          <rect x="238" y="150" width="12" height="10" rx="3.5" transform="rotate(10 238 150)" />
          <rect x="252" y="157" width="11" height="10" rx="3.5" transform="rotate(-14 252 157)" />
          <rect x="241" y="163" width="10" height="9" rx="3.5" transform="rotate(6 241 163)" />
        </g>
        <path d="M250 158 c3 -5 10 -1 0 7 c-10 -8 -3 -12 0 -7Z" fill="#e6b06a" opacity=".5" transform="translate(-1 0)" />
      </g>
      {/* steam + sprinkles */}
      <g fill="none" stroke="#fff6e6" strokeWidth="4" strokeLinecap="round" opacity=".32">
        <path d="M126 104 q-9 -13 0 -26 q9 -13 0 -26" />
        <path d="M148 98 q-8 -11 0 -22 q8 -11 0 -22" />
        <path d="M232 112 q-7 -10 0 -20 q7 -10 0 -20" />
      </g>
      <g fill="#f3d79b">
        <path d="M78 86 c.25 2 1 2.75 3 3 -2 .25 -2.75 1 -3 3 -.25 -2 -1 -2.75 -3 -3 2 -.25 2.75 -1 3 -3Z" />
        <path d="M118 242 c.25 2 1 2.75 3 3 -2 .25 -2.75 1 -3 3 -.25 -2 -1 -2.75 -3 -3 2 -.25 2.75 -1 3 -3Z" />
        <circle cx="68" cy="132" r="2.4" />
        <circle cx="330" cy="192" r="2.2" />
      </g>
    </>
  );
}

function GiftScene({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#194551" />
          <stop offset="70%" stopColor="#3c6c70" />
          <stop offset="100%" stopColor="#6b908d" />
        </linearGradient>
        <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#faf0dd" />
          <stop offset="100%" stopColor="#e6cfae" />
        </linearGradient>
        <linearGradient id={`${id}-window`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe9b0" />
          <stop offset="100%" stopColor="#f1b862" />
        </linearGradient>
        <linearGradient id={`${id}-snow`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f9f3e7" />
          <stop offset="100%" stopColor="#c9dad2" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd98d" stopOpacity=".6" />
          <stop offset="100%" stopColor="#ffd98d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}-sky)`} />
      <g fill="#f8e8c4">
        <circle cx="42" cy="34" r="1.4" opacity=".8" />
        <circle cx="356" cy="30" r="1.5" opacity=".7" />
        <circle cx="310" cy="56" r="1" opacity=".6" />
        <circle cx="30" cy="92" r="1.2" opacity=".55" />
        <path d="M344 62c.3 2.3 1.1 3.1 3.4 3.4-2.3.3-3.1 1.1-3.4 3.4-.3-2.3-1.1-3.1-3.4-3.4 2.3-.3 3.1-1.1 3.4-3.4Z" opacity=".8" />
      </g>
      <circle cx="185" cy="180" r="160" fill={`url(#${id}-glow)`} />
      {/* shop */}
      <g>
        {/* sign */}
        <rect x="104" y="52" width="194" height="38" rx="9" fill="#143d33" stroke="#d9ae6a" strokeWidth="2" />
        <text x="201" y="77" textAnchor="middle" fill="#f1d59e" fontFamily="'DM Serif Display', Georgia, serif" fontSize="18" letterSpacing="3">
          SWEET SHOP
        </text>
        <path d="M94 92 H308" stroke="#e9d9c1" strokeWidth="8" strokeLinecap="round" />
        {/* walls */}
        <rect x="74" y="94" width="254" height="168" rx="5" fill={`url(#${id}-wall)`} />
        <rect x="74" y="94" width="254" height="12" fill="#d5bc9b" opacity=".55" />
        {/* brick hints */}
        <g stroke="#b79872" strokeOpacity=".28" strokeWidth="1.5">
          <path d="M74 238 H328 M74 252 H328" />
        </g>
        {/* awning */}
        <g>
          <path d="M66 112 H336 L344 142 H58Z" fill="#f7ecd9" />
          <path d="M66 112 H89 L80 142 H58Z" fill="#c8493b" />
          <path d="M112 112 H135 L127 142 H104Z" fill="#c8493b" />
          <path d="M158 112 H181 L174 142 H150Z" fill="#c8493b" />
          <path d="M204 112 H227 L221 142 H196Z" fill="#c8493b" />
          <path d="M250 112 H273 L268 142 H242Z" fill="#c8493b" />
          <path d="M296 112 H336 L344 142 H316Z" fill="#c8493b" />
          <path d="M58 142 H344" stroke="#8f2a23" strokeWidth="3" />
          <g fill="#f7ecd9" stroke="#b23a2f" strokeWidth="1.5">
            <path d="M58 142 a10 10 0 0 0 20 0Z" />
            <path d="M78 142 a10 10 0 0 0 20 0Z" fill="#c8493b" />
            <path d="M98 142 a10 10 0 0 0 20 0Z" />
            <path d="M118 142 a10 10 0 0 0 20 0Z" fill="#c8493b" />
            <path d="M138 142 a10 10 0 0 0 20 0Z" />
            <path d="M158 142 a10 10 0 0 0 20 0Z" fill="#c8493b" />
            <path d="M178 142 a10 10 0 0 0 20 0Z" />
            <path d="M198 142 a10 10 0 0 0 20 0Z" fill="#c8493b" />
            <path d="M218 142 a10 10 0 0 0 20 0Z" />
            <path d="M238 142 a10 10 0 0 0 20 0Z" fill="#c8493b" />
            <path d="M258 142 a10 10 0 0 0 20 0Z" />
            <path d="M278 142 a10 10 0 0 0 20 0Z" fill="#c8493b" />
            <path d="M298 142 a10 10 0 0 0 20 0Z" />
            <path d="M318 142 a10 10 0 0 0 20 0Z" fill="#c8493b" />
          </g>
        </g>
        {/* big window */}
        <rect x="94" y="158" width="140" height="88" rx="8" fill="#8c4a35" />
        <rect x="100" y="164" width="128" height="76" rx="5" fill={`url(#${id}-window)`} />
        <g opacity=".9">
          <rect x="112" y="204" width="28" height="24" rx="3" fill="#c94a3c" />
          <path d="M126 204 V228 M112 214 H140" stroke="#f6d99d" strokeWidth="3" />
          <rect x="148" y="212" width="22" height="20" rx="3" fill="#2f6b58" />
          <path d="M159 212 V232 M148 221 H170" stroke="#f6d99d" strokeWidth="2.6" />
          <path d="M180 232 L189 208 L198 232Z" fill="#b6844b" />
          <circle cx="189" cy="204" r="5" fill="#f2d38f" />
        </g>
        <path d="M164 164 V240 M100 202 H228" stroke="#8c4a35" strokeWidth="4" />
        <rect x="88" y="244" width="152" height="9" rx="4" fill="#cbb08c" />
        {/* wreath on left window top */}
        <circle cx="112" cy="178" r="0" fill="none" />
        {/* door */}
        <rect x="252" y="158" width="56" height="98" rx="28" fill="#8f3028" />
        <rect x="257" y="163" width="46" height="89" rx="23" fill="#bc4438" />
        <circle cx="280" cy="188" r="13" fill={`url(#${id}-window)`} stroke="#f2d49a" strokeWidth="3.5" />
        <path d="M280 178 v20 M270 188 h20" stroke="#9c372d" strokeWidth="2" />
        <circle cx="294" cy="222" r="3" fill="#f0cf8e" />
        <circle cx="280" cy="218" r="8" fill="none" stroke="#9dba98" strokeWidth="3.4" />
      </g>
      {/* string lights */}
      <path d="M54 100 Q170 134 352 106" fill="none" stroke="#1f2e2a" strokeWidth="2" />
      <g>
        <circle cx="82" cy="110" r="4.5" fill="#f6d27e" />
        <circle cx="120" cy="118" r="4.5" fill="#d95b4b" />
        <circle cx="164" cy="122" r="4.5" fill="#f6d27e" />
        <circle cx="208" cy="123" r="4.5" fill="#a8c5a8" />
        <circle cx="252" cy="121" r="4.5" fill="#f6d27e" />
        <circle cx="296" cy="116" r="4.5" fill="#d95b4b" />
        <circle cx="334" cy="109" r="4.5" fill="#f6d27e" />
      </g>
      {/* snow ground */}
      <path d="M0 250 Q80 232 170 248 T330 244 Q370 240 400 250 L400 300 L0 300Z" fill={`url(#${id}-snow)`} />
      <ellipse cx="206" cy="278" rx="54" ry="9" fill="#6c958d" opacity=".35" />
      {/* gift box foreground */}
      <g transform="rotate(-4 206 262)">
        <rect x="170" y="238" width="74" height="58" rx="6" fill="#bc4134" />
        <rect x="170" y="238" width="22" height="58" rx="5" fill="#a03329" opacity=".55" />
        <rect x="163" y="230" width="88" height="17" rx="6" fill="#d55446" />
        <rect x="198" y="230" width="16" height="66" fill="#ecc77f" />
        <path d="M206 232 C190 214 174 222 188 232 Z" fill="#f0cf8e" />
        <path d="M206 232 C222 214 238 222 224 232 Z" fill="#f0cf8e" />
        <circle cx="206" cy="231" r="7" fill="#dba955" stroke="#a97a36" strokeWidth="1.6" />
        <path d="M218 250 l4 4 l-4 4 l-4 -4Z" fill="#f7ecd9" opacity=".8" />
      </g>
      {/* snowflakes */}
      <g fill="#fffaf0" opacity=".88">
        <circle cx="56" cy="152" r="2.2" />
        <circle cx="42" cy="212" r="2" />
        <circle cx="356" cy="170" r="2.4" />
        <circle cx="372" cy="222" r="1.8" />
        <circle cx="318" cy="70" r="1.8" />
        <circle cx="136" cy="82" r="1.6" />
        <circle cx="262" cy="272" r="2" />
        <circle cx="110" cy="276" r="1.8" />
      </g>
    </>
  );
}

function HomeScene({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#123540" />
          <stop offset="60%" stopColor="#25575a" />
          <stop offset="100%" stopColor="#608a87" />
        </linearGradient>
        <linearGradient id={`${id}-roof`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d95a4a" />
          <stop offset="100%" stopColor="#9d3129" />
        </linearGradient>
        <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7e9d2" />
          <stop offset="100%" stopColor="#dcc09b" />
        </linearGradient>
        <linearGradient id={`${id}-window`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffecb8" />
          <stop offset="100%" stopColor="#f2b95f" />
        </linearGradient>
        <linearGradient id={`${id}-snow`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f9f3e7" />
          <stop offset="100%" stopColor="#c6d9d1" />
        </linearGradient>
        <radialGradient id={`${id}-moon`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f8e4b0" stopOpacity=".55" />
          <stop offset="100%" stopColor="#f8e4b0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-warm`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd88a" stopOpacity=".5" />
          <stop offset="100%" stopColor="#ffd88a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}-sky)`} />
      <circle cx="76" cy="64" r="74" fill={`url(#${id}-moon)`} />
      <circle cx="76" cy="64" r="30" fill="#f6e3b5" />
      <circle cx="65" cy="56" r="6" fill="#e8d09f" opacity=".7" />
      <circle cx="87" cy="72" r="4" fill="#e8d09f" opacity=".6" />
      <g fill="#f8e8c4">
        <circle cx="148" cy="34" r="1.4" opacity=".8" />
        <circle cx="206" cy="52" r="1.1" opacity=".6" />
        <circle cx="324" cy="38" r="1.5" opacity=".75" />
        <circle cx="370" cy="88" r="1.2" opacity=".6" />
        <circle cx="44" cy="118" r="1.2" opacity=".55" />
        <path d="M134 72c.3 2.4 1.2 3.3 3.6 3.6-2.4.3-3.3 1.2-3.6 3.6-.3-2.4-1.2-3.3-3.6-3.6 2.4-.3 3.3-1.2 3.6-3.6Z" opacity=".8" />
        <path d="M352 54c.25 2 1 2.75 3 3-2 .25-2.75 1-3 3-.25-2-1-2.75-3-3 2-.25 2.75-1 3-3Z" opacity=".7" />
      </g>
      <path d="M0 214 Q70 194 140 210 T290 202 T400 214 L400 300 L0 300Z" fill="#6f9690" opacity=".6" />
      {/* back pines */}
      <g fill="#1d4a42">
        <path d="M22 246 L40 200 L58 246Z" />
        <path d="M48 248 L64 214 L80 248Z" />
        <path d="M350 246 L372 194 L394 246Z" />
      </g>
      <circle cx="234" cy="196" r="150" fill={`url(#${id}-warm)`} opacity=".5" />
      {/* house */}
      <g>
        {/* chimney */}
        <rect x="292" y="102" width="24" height="58" rx="2" fill="#824438" />
        <rect x="287" y="98" width="34" height="9" rx="4" fill="#f7efdf" />
        <g fill="none" stroke="#f7efdf" strokeLinecap="round" className="art-smoke">
          <path d="M306 86 q-12 -10 0 -22 q12 -10 0 -22" strokeWidth="5" opacity=".28" />
          <path d="M322 82 q-9 -9 0 -18 q9 -9 0 -18" strokeWidth="4" opacity=".2" />
        </g>
        {/* body */}
        <rect x="136" y="156" width="196" height="104" rx="3" fill={`url(#${id}-wall)`} />
        <rect x="290" y="156" width="42" height="104" fill="#7a4d37" opacity=".12" />
        {/* logs */}
        <g fill="#d0ad86" opacity=".6">
          <rect x="146" y="160" width="84" height="6" rx="3" />
          <rect x="244" y="160" width="78" height="6" rx="3" />
        </g>
        {/* big window */}
        <rect x="158" y="180" width="76" height="52" rx="5" fill="#7b432f" />
        <rect x="163" y="185" width="66" height="42" rx="3" fill={`url(#${id}-window)`} />
        <g>
          <path d="M193 222 L201 200 L209 222Z" fill="#2c5b4b" />
          <path d="M197 212 L201 200 L205 212Z" fill="#3f7662" />
          <path d="M201 195 l1.5 3.6 l3.8 .3 -2.9 2.5 .9 3.7 -3.3 -2 -3.3 2 .9 -3.7 -2.9 -2.5 3.8 -.3Z" fill="#b77932" />
          <circle cx="172" cy="208" r="4.5" fill="#f7d28c" opacity=".7" />
          <circle cx="220" cy="200" r="2.6" fill="#d85747" />
          <circle cx="189" cy="199" r="2.2" fill="#fff3d8" />
          <circle cx="213" cy="214" r="2.2" fill="#fff3d8" />
        </g>
        <path d="M196 185 V227 M163 206 H229" stroke="#7b432f" strokeWidth="3.4" />
        <rect x="154" y="230" width="84" height="7" rx="3.5" fill="#f6ead6" />
        {/* door */}
        <path d="M260 260 V206 a26 26 0 0 1 52 0 V260Z" fill="#8e2f27" />
        <path d="M266 260 V207 a20 20 0 0 1 40 0 V260Z" fill="#bd4437" />
        <circle cx="282" cy="228" r="11" fill="none" stroke="#a4c19f" strokeWidth="4" />
        <circle cx="296" cy="242" r="3" fill="#f0cf8e" />
        <circle cx="280" cy="232" r="2.4" fill="#d65042" />
        <rect x="250" y="260" width="72" height="9" rx="4" fill="#d7c4a8" />
        {/* roof */}
        <path d="M108 174 L234 88 L360 174Z" fill={`url(#${id}-roof)`} />
        <path d="M234 88 L360 174 L322 174Z" fill="#5e1c15" opacity=".16" />
        <path d="M112 171 L234 92 L356 171" fill="none" stroke="#fbf5e9" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M136 168 q16 -9 32 -2 q16 -11 34 -3 M264 164 q16 -8 32 -2 q14 -7 26 1 M200 136 q14 -9 28 -2" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity=".85" />
      </g>
      {/* snow ground */}
      <path d="M0 254 Q64 236 136 252 T270 248 Q340 238 400 252 L400 300 L0 300Z" fill={`url(#${id}-snow)`} />
      <path d="M0 278 Q90 264 180 278 T400 268 L400 300 L0 300Z" fill="#fbf6ea" opacity=".65" />
      {/* footprints */}
      <g fill="#a9c1b8" opacity=".65">
        <ellipse cx="248" cy="278" rx="5" ry="2.4" />
        <ellipse cx="236" cy="272" rx="5" ry="2.4" />
        <ellipse cx="242" cy="265" rx="4.4" ry="2.2" />
      </g>
      {/* left pine with fairy lights */}
      <g>
        <rect x="63" y="252" width="8" height="14" rx="2" fill="#6b4735" />
        <path d="M68 206 L106 256 Q109 259 104 259 L32 259 Q27 259 30 256Z" fill="#21594a" />
        <path d="M68 178 L98 222 Q101 225 96 225 L40 225 Q35 225 38 222Z" fill="#276553" />
        <path d="M68 154 L88 192 Q90 195 86 195 L50 195 Q46 195 48 192Z" fill="#2f705d" />
        <path d="M68 154 L72 170 L68 174 L64 170Z" fill="#f8f1e3" opacity=".9" />
        <g fill="#f2cf86">
          <circle cx="52" cy="212" r="3.2" />
          <circle cx="80" cy="240" r="3.2" />
          <circle cx="68" cy="188" r="2.8" />
        </g>
        <g fill="#d85747">
          <circle cx="40" cy="246" r="3.2" />
          <circle cx="88" cy="210" r="2.8" />
        </g>
        <circle cx="68" cy="150" r="0" />
        <path d="M68 139 l2.4 5.6 l6.1 .5 -4.6 4 1.4 5.9 -5.3 -3.2 -5.3 3.2 1.4 -5.9 -4.6 -4 6.1 -.5Z" fill="#f2cf86" />
      </g>
      {/* snowman */}
      <g>
        <ellipse cx="112" cy="288" rx="24" ry="5" fill="#6d958d" opacity=".35" />
        <circle cx="112" cy="272" r="17" fill="#fbf7ee" />
        <circle cx="112" cy="248" r="12.5" fill="#fffaf2" />
        <circle cx="107.5" cy="245" r="1.6" fill="#2c3b35" />
        <circle cx="116.5" cy="245" r="1.6" fill="#2c3b35" />
        <path d="M112 248 L122 251 L112 253Z" fill="#e08a3c" />
        <path d="M100 236 H124 L120 224 L104 224Z" fill="#1e3a33" />
        <rect x="102" y="232" width="20" height="4" rx="2" fill="#c8483a" />
        <path d="M101 259 Q112 265 123 259" fill="none" stroke="#c8483a" strokeWidth="6" strokeLinecap="round" />
        <circle cx="112" cy="271" r="2.2" fill="#3a4a43" />
        <circle cx="112" cy="279" r="2.2" fill="#3a4a43" />
      </g>
      {/* string lights from roof to pine */}
      <path d="M108 170 Q72 160 68 140" fill="none" stroke="#22332e" strokeWidth="1.8" />
      {/* snowflakes */}
      <g fill="#fffaf0" opacity=".85">
        <circle cx="30" cy="168" r="2.2" />
        <circle cx="150" cy="118" r="2" />
        <circle cx="184" cy="62" r="1.8" />
        <circle cx="302" cy="74" r="2.2" />
        <circle cx="378" cy="152" r="2.4" />
        <circle cx="348" cy="218" r="2" />
        <circle cx="142" cy="266" r="1.8" />
        <circle cx="220" cy="160" r="1.7" />
        <circle cx="16" cy="64" r="1.8" />
      </g>
    </>
  );
}

export function MemoryArt({ kind, className }: MemoryArtProps) {
  const id = `mem-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={cx('memory-art', className)} role="presentation">
      {kind === 'snow' && <SnowScene id={id} />}
      {kind === 'cocoa' && <CocoaScene id={id} />}
      {kind === 'gift' && <GiftScene id={id} />}
      {kind === 'home' && <HomeScene id={id} />}
    </svg>
  );
}

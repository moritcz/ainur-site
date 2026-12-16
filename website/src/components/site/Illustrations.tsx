// Decorative scenes drawn in code. They stand in for Ainur's portrait and show no people.

const brand = 'var(--brand)'

export function MountainsArt() {
  const stars = [
    [34, 48, 1.1], [82, 92, 0.8], [120, 36, 1.3], [168, 74, 0.9], [214, 30, 1], [316, 58, 1.2],
    [352, 104, 0.8], [372, 32, 1], [58, 150, 0.9], [140, 128, 0.7], [292, 120, 0.8], [384, 168, 1.1],
    [24, 210, 0.7], [104, 190, 1],
  ] as const
  const spruces = [
    [36, 404, 1], [52, 410, 0.8], [306, 392, 1.1], [324, 398, 0.85], [346, 394, 1], [368, 402, 0.75],
  ] as const

  return (
    <svg viewBox="0 0 400 500" className="size-full" role="img" aria-label="Түнгі Алматы таулары мен ай">
      <defs>
        <linearGradient id="mountains-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060c0b" />
          <stop offset="0.55" stopColor="#0d1a18" />
          <stop offset="0.75" stopColor="#1a2d2a" />
        </linearGradient>
        <radialGradient id="mountains-glow">
          <stop offset="0" stopColor={brand} stopOpacity="0.55" />
          <stop offset="1" stopColor={brand} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mountains-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.07" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#mountains-sky)" />
      {stars.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#ffffff" opacity={0.35 + r * 0.35} />
      ))}
      <circle cx="252" cy="196" r="160" fill="url(#mountains-glow)" />
      <circle cx="252" cy="196" r="54" fill={brand} />
      <circle cx="234" cy="182" r="10" fill="#000000" opacity="0.06" />
      <circle cx="268" cy="214" r="6" fill="#000000" opacity="0.05" />
      <path
        d="M0 322 L36 300 L70 276 L98 290 L138 236 L168 262 L206 222 L238 256 L262 244 L298 278 L330 258 L366 288 L400 270 L400 500 L0 500 Z"
        fill="#2b423e"
      />
      <path d="M138 236 L124 254 L134 250 L141 258 L149 249 L157 253 Z" fill="#dfece7" />
      <path d="M206 222 L189 243 L199 240 L207 249 L215 240 L224 244 Z" fill="#dfece7" />
      <path d="M262 244 L253 255 L260 253 L265 258 L271 252 Z" fill="#dfece7" opacity="0.85" />
      <path d="M70 276 L62 286 L69 284 L74 289 Z" fill="#dfece7" opacity="0.7" />
      <rect y="300" width="400" height="80" fill="url(#mountains-mist)" />
      <path
        d="M0 362 L48 334 L88 348 L130 312 L172 340 L214 318 L258 346 L300 324 L344 352 L400 332 L400 500 L0 500 Z"
        fill="#182825"
      />
      <path d="M0 404 Q64 374 126 394 T246 390 T400 382 L400 500 L0 500 Z" fill="#0f1a18" />
      {spruces.map(([x, y, s]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y - 34 * s} L${x - 9 * s} ${y - 12 * s} L${x - 4 * s} ${y - 13 * s} L${x - 12 * s} ${y} L${x + 12 * s} ${y} L${x + 4 * s} ${y - 13 * s} L${x + 9 * s} ${y - 12 * s} Z`}
          fill="#0b1412"
        />
      ))}
      <path d="M0 446 Q104 424 206 440 T400 436 L400 500 L0 500 Z" fill="#070b0a" />
    </svg>
  )
}

export function StudyArt() {
  const lines = Array.from({ length: 11 }, (_, index) => 196 + index * 15)

  return (
    <svg viewBox="0 0 400 500" className="size-full" role="img" aria-label="Оқу үстелі: корей тілі дәптері, қарындаш және шай">
      <defs>
        <radialGradient id="study-light" cx="0.3" cy="0.2" r="0.9">
          <stop offset="0" stopColor="#22302d" />
          <stop offset="1" stopColor="#0b0e0d" />
        </radialGradient>
        <filter id="study-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <rect width="400" height="500" fill="url(#study-light)" />

      <g transform="rotate(-7 200 270)">
        <rect x="52" y="150" width="300" height="228" rx="10" fill="#000000" opacity="0.5" filter="url(#study-shadow)" />
        <rect x="56" y="140" width="146" height="224" rx="6" fill="#e9e5dc" />
        <rect x="200" y="140" width="146" height="224" rx="6" fill="#f2efe7" />
        <rect x="197" y="140" width="6" height="224" fill="#d6d0c3" />
        {lines.map((y) => (
          <g key={y} stroke="#cfc8b9" strokeWidth="0.8">
            <line x1="70" x2="190" y1={y} y2={y} />
            <line x1="214" x2="334" y1={y} y2={y} />
          </g>
        ))}
        <text x="72" y="184" fontSize="24" fontWeight="700" fill="#1c2826" lang="ko">어원</text>
        <rect x="70" y="200" width="44" height="13" rx="3" fill="var(--color-pastel-pink)" />
        <rect x="70" y="230" width="44" height="13" rx="3" fill="var(--color-pastel-blue)" />
        <rect x="70" y="260" width="44" height="13" rx="3" fill="var(--color-pastel-yellow)" />
        <g fontSize="12" fill="#2f3b38" lang="ko">
          <text x="73" y="211">고유어</text>
          <text x="73" y="241">한자어</text>
          <text x="73" y="271">외래어</text>
          <text x="124" y="211">하늘, 바다</text>
          <text x="124" y="241">학교 學校</text>
          <text x="124" y="271">커피</text>
        </g>
        <text x="216" y="184" fontSize="24" fontWeight="700" fill="#1c2826" lang="ko">품사</text>
        <g fontSize="11.5" fill="#2f3b38" lang="ko">
          <text x="218" y="211">체언 · 용언</text>
          <text x="218" y="226">수식언 · 관계언</text>
          <text x="218" y="241">독립언</text>
        </g>
        <g stroke={brand} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M218 290 l6 6 l12 -13" />
          <path d="M218 320 l6 6 l12 -13" />
        </g>
        <g fill="#8d8676">
          <rect x="244" y="286" width="72" height="3" rx="1.5" />
          <rect x="244" y="316" width="56" height="3" rx="1.5" />
        </g>
        <path d="M300 132 v34 a7 7 0 0 0 14 0 v-28 a4 4 0 0 0 -8 0 v24" stroke={brand} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>

      <g transform="rotate(32 300 420)">
        <rect x="208" y="414" width="150" height="13" rx="2" fill={brand} />
        <rect x="342" y="414" width="18" height="13" fill="#b9c2bf" />
        <rect x="360" y="414" width="10" height="13" rx="3" fill="#e7a7b4" />
        <path d="M208 414 L184 420.5 L208 427 Z" fill="#e8cfa6" />
        <path d="M191 418.6 L184 420.5 L191 422.4 Z" fill="#2a2a2a" />
      </g>

      <circle cx="326" cy="92" r="48" fill="#161d1b" stroke="#26302d" />
      <circle cx="326" cy="92" r="33" fill="#ece8de" />
      <circle cx="326" cy="92" r="26" fill="#a9c27f" />
      <ellipse cx="317" cy="84" rx="9" ry="5" fill="#ffffff" opacity="0.28" />
      <rect x="356" y="86" width="20" height="12" rx="6" fill="#ece8de" />

      <g transform="rotate(-8 92 432)">
        <rect x="40" y="380" width="104" height="100" rx="3" fill="#000000" opacity="0.35" filter="url(#study-shadow)" />
        <rect x="38" y="376" width="104" height="100" rx="3" fill="var(--color-pastel-yellow)" />
        <g fill="#3a3220" fontWeight="600">
          <text x="50" y="404" fontSize="14">TOPIK</text>
          <text x="50" y="424" fontSize="14" lang="ko">3–4급</text>
          <text x="50" y="452" fontSize="14">IELTS 7.5</text>
        </g>
        <path d="M50 461 q20 -6 44 0" stroke="#c0902f" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

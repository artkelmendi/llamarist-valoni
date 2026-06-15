"use client";

/**
 * Stylized side-profile car used as a placeholder for the before/after slider.
 * "before" = i dëmtuar (dents, scratches, rust, dull paint, broken light).
 * "after"  = i riparuar (glossy paint, intact, reflections).
 *
 * When the real photos arrive, pass an <img> instead via the BeforeAfter
 * component's `beforeSrc` / `afterSrc` props — no need to touch this file.
 */
export default function CarArt({
  variant,
  className = "",
}: {
  variant: "before" | "after";
  className?: string;
}) {
  const after = variant === "after";
  const uid = variant;

  return (
    <svg
      viewBox="0 0 800 380"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={after ? "Vetura e riparuar" : "Vetura e dëmtuar"}
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={after ? "#15131a" : "#121214"} />
          <stop offset="1" stopColor={after ? "#080608" : "#0a0a0b"} />
        </linearGradient>

        <linearGradient id={`body-${uid}`} x1="0" y1="0" x2="0" y2="1">
          {after ? (
            <>
              <stop offset="0" stopColor="#ff6b73" />
              <stop offset="0.35" stopColor="#ff2e3b" />
              <stop offset="1" stopColor="#a60d16" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#6b6b70" />
              <stop offset="0.5" stopColor="#54545a" />
              <stop offset="1" stopColor="#3a3a40" />
            </>
          )}
        </linearGradient>

        <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={after ? "#cfe7ff" : "#7e8a92"} />
          <stop offset="1" stopColor={after ? "#4b6c8a" : "#3c4248"} />
        </linearGradient>

        <radialGradient id={`spot-${uid}`} cx="50%" cy="20%" r="70%">
          <stop
            offset="0"
            stopColor={after ? "rgba(255,90,100,0.30)" : "rgba(255,255,255,0.05)"}
          />
          <stop offset="1" stopColor="rgba(0,0,0,0)" />
        </radialGradient>

        <linearGradient id={`rim-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9e9ee" />
          <stop offset="1" stopColor="#8a8a90" />
        </linearGradient>
      </defs>

      {/* Backdrop */}
      <rect width="800" height="380" fill={`url(#bg-${uid})`} />
      <rect width="800" height="380" fill={`url(#spot-${uid})`} />

      {/* Floor reflection line */}
      <ellipse
        cx="400"
        cy="332"
        rx="330"
        ry="26"
        fill="#000"
        opacity="0.55"
      />

      {/* Car body */}
      <g>
        <path
          d="M86 268
             C 96 256, 120 250, 150 248
             L 196 238
             C 214 214, 246 196, 300 192
             L 470 188
             C 540 188, 588 206, 624 236
             L 706 248
             C 728 252, 742 260, 744 272
             L 744 296
             C 744 304, 738 308, 728 308
             L 96 308
             C 86 308, 80 302, 80 294 Z"
          fill={`url(#body-${uid})`}
          stroke={after ? "#7a0a12" : "#2c2c30"}
          strokeWidth="1.5"
        />

        {/* Greenhouse / cabin */}
        <path
          d="M214 238
             C 232 214, 262 200, 306 197
             L 462 195
             C 512 196, 548 208, 576 232
             Z"
          fill={after ? "#2a0d12" : "#26262b"}
        />
        {/* Glass front */}
        <path
          d="M236 232 C 252 214, 276 205, 304 203 L 372 202 L 372 232 Z"
          fill={`url(#glass-${uid})`}
          opacity="0.9"
        />
        {/* Glass rear */}
        <path
          d="M392 202 L 458 203 C 502 205, 534 214, 556 230 L 392 230 Z"
          fill={`url(#glass-${uid})`}
          opacity="0.9"
        />

        {/* Door lines */}
        <line x1="384" y1="200" x2="384" y2="304" stroke="#000" strokeOpacity="0.25" strokeWidth="2" />
        <line x1="300" y1="232" x2="300" y2="304" stroke="#000" strokeOpacity="0.18" strokeWidth="2" />
        {/* Handles */}
        <rect x="330" y="246" width="34" height="7" rx="3.5" fill="#000" opacity="0.35" />
        <rect x="410" y="246" width="34" height="7" rx="3.5" fill="#000" opacity="0.35" />

        {/* Body crease / highlight */}
        <path
          d="M150 270 L 700 262"
          stroke={after ? "#ffd0d3" : "#88888e"}
          strokeOpacity={after ? 0.7 : 0.4}
          strokeWidth="2.5"
        />

        {/* Headlight */}
        <path
          d="M724 256 q 16 4 16 16 l -22 0 Z"
          fill={after ? "#fff7e0" : "#3d3d42"}
        />
        {/* Taillight */}
        <rect x="86" y="262" width="16" height="20" rx="3" fill={after ? "#ff5a64" : "#5a3033"} />
      </g>

      {/* Wheels */}
      {[238, 612].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="306" r="50" fill="#0c0c0e" />
          <circle cx={cx} cy="306" r="50" fill="none" stroke="#1c1c20" strokeWidth="6" />
          <circle cx={cx} cy="306" r="26" fill={`url(#rim-${uid})`} />
          <circle cx={cx} cy="306" r="6" fill="#5a5a60" />
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i * Math.PI) / 3;
            return (
              <line
                key={i}
                x1={cx}
                y1="306"
                x2={cx + Math.cos(a) * 24}
                y2={306 + Math.sin(a) * 24}
                stroke="#cfcfd6"
                strokeWidth="4"
                strokeLinecap="round"
              />
            );
          })}
        </g>
      ))}

      {/* AFTER: glossy shine sweep + reflections */}
      {after && (
        <>
          <path
            d="M120 262 C 260 244, 520 244, 690 256 L 690 250 C 520 238, 260 238, 120 256 Z"
            fill="#fff"
            opacity="0.35"
          />
          <circle cx="560" cy="220" r="40" fill="#fff" opacity="0.07" />
          <rect x="300" y="195" width="60" height="110" fill="#fff" opacity="0.05" />
        </>
      )}

      {/* BEFORE: damage layer */}
      {!after && (
        <>
          {/* Dent shading on door */}
          <ellipse cx="430" cy="262" rx="58" ry="30" fill="#000" opacity="0.32" />
          <ellipse cx="430" cy="258" rx="34" ry="16" fill="#000" opacity="0.28" />
          {/* Crumpled rear fender */}
          <path
            d="M150 250 l 18 14 l -14 10 l 20 8 l -16 12"
            fill="none"
            stroke="#2a2a2e"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Scratches */}
          <path d="M470 250 l 70 6" stroke="#d8d8dc" strokeWidth="2" opacity="0.7" />
          <path d="M474 258 l 58 5" stroke="#d8d8dc" strokeWidth="1.5" opacity="0.55" />
          <path d="M320 270 l 40 -3" stroke="#e7e7ea" strokeWidth="1.5" opacity="0.6" />
          {/* Rust patches */}
          <circle cx="120" cy="285" r="10" fill="#7a4a22" opacity="0.7" />
          <circle cx="132" cy="292" r="6" fill="#8a5226" opacity="0.6" />
          <circle cx="560" cy="288" r="7" fill="#7a4a22" opacity="0.6" />
          {/* Cracked windshield */}
          <path
            d="M300 210 l 18 16 m -6 -20 l -14 22 m 24 -10 l -22 4"
            stroke="#fff"
            strokeWidth="1.2"
            opacity="0.7"
          />
          {/* Broken headlight shards */}
          <path d="M716 256 l 24 4 l -10 12 Z" fill="#000" opacity="0.5" />
        </>
      )}
    </svg>
  );
}

// Reusable SVG definitions for botanical colors, gradients, and thorns
export const renderSvgDefs = (idPrefix: string) => (
  <defs>
    <linearGradient id={`${idPrefix}-leaf-grad-dark`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#122412" />
      <stop offset="60%" stopColor="#183d1b" />
      <stop offset="100%" stopColor="#1a351d" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-leaf-grad-light`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#1e3c1b" />
      <stop offset="50%" stopColor="#2e5c18" />
      <stop offset="100%" stopColor="#486e14" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-wood-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#331e12" />
      <stop offset="50%" stopColor="#40281a" />
      <stop offset="100%" stopColor="#201007" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-thorn-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#6e1a24" />
      <stop offset="100%" stopColor="#3b0e14" />
    </linearGradient>

    {/* Rose Pink Gradients */}
    <radialGradient id={`${idPrefix}-pink-center`} cx="45%" cy="45%" r="55%">
      <stop offset="0%" stopColor="#f472b6" />
      <stop offset="70%" stopColor="#ec4899" />
      <stop offset="100%" stopColor="#be185d" />
    </radialGradient>
    <linearGradient id={`${idPrefix}-pink-petal`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#fbcfe8" />
      <stop offset="55%" stopColor="#f472b6" />
      <stop offset="100%" stopColor="#db2777" />
    </linearGradient>

    {/* Rose Blush Gradients */}
    <radialGradient id={`${idPrefix}-blush-center`} cx="45%" cy="45%" r="55%">
      <stop offset="0%" stopColor="#f87171" />
      <stop offset="70%" stopColor="#ef4444" />
      <stop offset="100%" stopColor="#b91c1c" />
    </radialGradient>
    <linearGradient id={`${idPrefix}-blush-petal`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#fca5a5" />
      <stop offset="55%" stopColor="#f87171" />
      <stop offset="100%" stopColor="#dc2626" />
    </linearGradient>

    {/* Rose Ivory Gradients */}
    <radialGradient id={`${idPrefix}-ivory-center`} cx="45%" cy="45%" r="55%">
      <stop offset="0%" stopColor="#fef08a" />
      <stop offset="70%" stopColor="#fde047" />
      <stop offset="100%" stopColor="#ca8a04" />
    </radialGradient>
    <linearGradient id={`${idPrefix}-ivory-petal`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#fffbeb" />
      <stop offset="55%" stopColor="#fef3c7" />
      <stop offset="100%" stopColor="#fcd34d" />
    </linearGradient>
  </defs>
);

// Premium hand-drawn-style SVG Rose Bloom
export const SvgRoseBloom = ({ size, idPrefix, theme, rotation = 0 }: { size: number; idPrefix: string; theme: "pink" | "blush" | "ivory"; rotation?: number }) => {
  const centerColor = `url(#${idPrefix}-${theme}-center)`;
  const petalColor = `url(#${idPrefix}-${theme}-petal)`;
  const lineStroke = "#331e12";

  return (
    <g transform={`rotate(${rotation})`}>
      {/* Sepals backing */}
      <path d={`M -${size * 0.45},0 C -${size * 0.3},-${size * 0.3} -${size * 0.1},-${size * 0.45} 0,-${size * 0.5} C ${size * 0.1},-${size * 0.45} ${size * 0.3},-${size * 0.3} ${size * 0.45},0 C ${size * 0.3},${size * 0.3} ${size * 0.1},${size * 0.45} 0,${size * 0.5} Z`} fill="#1e3a1b" stroke={lineStroke} strokeWidth="0.8" />

      {/* Outer Petals Layer 1 */}
      {Array.from({ length: 5 }).map((_, i) => {
        const rot = i * 72;
        const d = `M 0,0 C -${size * 0.5},-${size * 0.3} -${size * 0.6},${size * 0.25} 0,${size * 0.5} C ${size * 0.6},${size * 0.25} ${size * 0.5},-${size * 0.3} 0,0 Z`;
        return (
          <path
            key={`op-${i}`}
            d={d}
            fill={petalColor}
            stroke={lineStroke}
            strokeWidth="0.8"
            transform={`rotate(${rot})`}
          />
        );
      })}

      {/* Middle Petals Layer 2 */}
      {Array.from({ length: 5 }).map((_, i) => {
        const rot = i * 72 + 36;
        const d = `M 0,0 C -${size * 0.38},-${size * 0.25} -${size * 0.42},${size * 0.22} 0,${size * 0.4} C ${size * 0.42},${size * 0.22} ${size * 0.38},-${size * 0.25} 0,0 Z`;
        return (
          <path
            key={`mp-${i}`}
            d={d}
            fill={centerColor}
            stroke={lineStroke}
            strokeWidth="0.7"
            transform={`rotate(${rot}) scale(0.9)`}
          />
        );
      })}

      {/* Inner Petals Layer 3 */}
      {Array.from({ length: 4 }).map((_, i) => {
        const rot = i * 90 + 18;
        const d = `M 0,0 C -${size * 0.28},-${size * 0.18} -${size * 0.32},${size * 0.15} 0,${size * 0.3} C ${size * 0.32},${size * 0.15} ${size * 0.28},-${size * 0.18} 0,0 Z`;
        return (
          <path
            key={`ip-${i}`}
            d={d}
            fill={petalColor}
            stroke={lineStroke}
            strokeWidth="0.6"
            transform={`rotate(${rot}) scale(0.75)`}
          />
        );
      })}

      {/* Tight center bud core */}
      <circle cx="0" cy="0" r={size * 0.14} fill={centerColor} stroke={lineStroke} strokeWidth="0.8" />
      <path d={`M -${size * 0.08},-${size * 0.03} C -${size * 0.04},-${size * 0.09} ${size * 0.04},-${size * 0.09} ${size * 0.08},-${size * 0.03}`} fill="none" stroke={lineStroke} strokeWidth="0.6" />
    </g>
  );
};

// Premium hand-drawn-style SVG Rose Bud
export const SvgRoseBud = ({ size, idPrefix, theme, rotation = 0 }: { size: number; idPrefix: string; theme: "pink" | "blush" | "ivory"; rotation?: number }) => {
  const centerColor = `url(#${idPrefix}-${theme}-center)`;
  const petalColor = `url(#${idPrefix}-${theme}-petal)`;
  const lineStroke = "#331e12";

  return (
    <g transform={`rotate(${rotation})`}>
      {/* Sepal cup base */}
      <path d={`M -${size * 0.2},0 C -${size * 0.22},-${size * 0.2} -${size * 0.1},-${size * 0.35} 0,-${size * 0.4} C ${size * 0.1},-${size * 0.35} ${size * 0.22},-${size * 0.2} ${size * 0.2},0 Z`} fill="#1e3a1b" stroke={lineStroke} strokeWidth="0.8" />

      {/* Sepal leaves branching out */}
      <path d={`M -${size * 0.15},-${size * 0.1} Q -${size * 0.45},-${size * 0.5} -${size * 0.5},-${size * 0.2} Q -${size * 0.3},0 -${size * 0.15},-${size * 0.1}`} fill="#254a20" stroke={lineStroke} strokeWidth="0.8" />
      <path d={`M ${size * 0.15},-${size * 0.1} Q ${size * 0.45},-${size * 0.5} ${size * 0.5},-${size * 0.2} Q ${size * 0.3},0 ${size * 0.15},-${size * 0.1}`} fill="#254a20" stroke={lineStroke} strokeWidth="0.8" />

      {/* Bud petals */}
      <path d={`M 0,-${size * 0.12} C -${size * 0.22},-${size * 0.3} -${size * 0.22},-${size * 0.6} 0,-${size * 0.75} C ${size * 0.22},-${size * 0.6} ${size * 0.22},-${size * 0.3} 0,-${size * 0.12} Z`} fill={centerColor} stroke={lineStroke} strokeWidth="0.8" />
      <path d={`M -${size * 0.08},-${size * 0.12} C -${size * 0.25},-${size * 0.28} -${size * 0.2},-${size * 0.55} -${size * 0.08},-${size * 0.65} C 0,-${size * 0.5} 0,-${size * 0.3} -${size * 0.08},-${size * 0.12} Z`} fill={petalColor} stroke={lineStroke} strokeWidth="0.8" />
      <path d={`M ${size * 0.08},-${size * 0.12} C ${size * 0.25},-${size * 0.28} ${size * 0.2},-${size * 0.55} ${size * 0.08},-${size * 0.65} C 0,-${size * 0.5} 0,-${size * 0.3} ${size * 0.08},-${size * 0.12} Z`} fill={petalColor} stroke={lineStroke} strokeWidth="0.8" opacity="0.95" />
    </g>
  );
};

// Premium Peony shape
export const SvgPeony = ({ size, idPrefix, theme, rotation = 0 }: { size: number; idPrefix: string; theme: "pink" | "blush" | "ivory"; rotation?: number }) => {
  const centerColor = `url(#${idPrefix}-${theme}-center)`;
  const petalColor = `url(#${idPrefix}-${theme}-petal)`;
  const lineStroke = "#331e12";

  return (
    <g transform={`rotate(${rotation})`}>
      {/* Outer sepals */}
      <circle cx="0" cy="0" r={size * 0.45} fill="#1e3a1b" opacity="0.25" />

      {/* Ruffled Peony outer petals - 8 lobes */}
      {Array.from({ length: 8 }).map((_, i) => {
        const rot = i * 45;
        const d = `M 0,0 C -${size * 0.45},-${size * 0.35} -${size * 0.2},-${size * 0.6} 0,-${size * 0.52} C ${size * 0.2},-${size * 0.6} ${size * 0.45},-${size * 0.35} 0,0 Z`;
        return (
          <path
            key={`peony-op-${i}`}
            d={d}
            fill={petalColor}
            stroke={lineStroke}
            strokeWidth="0.8"
            transform={`rotate(${rot})`}
          />
        );
      })}

      {/* Ruffled Peony mid petals - 8 lobes staggered */}
      {Array.from({ length: 8 }).map((_, i) => {
        const rot = i * 45 + 22.5;
        const d = `M 0,0 C -${size * 0.35},-${size * 0.3} -${size * 0.15},-${size * 0.5} 0,-${size * 0.42} C ${size * 0.15},-${size * 0.5} ${size * 0.35},-${size * 0.3} 0,0 Z`;
        return (
          <path
            key={`peony-mp-${i}`}
            d={d}
            fill={centerColor}
            stroke={lineStroke}
            strokeWidth="0.7"
            transform={`rotate(${rot}) scale(0.9)`}
          />
        );
      })}

      {/* Inner layer 3 - ruffled peony petals */}
      {Array.from({ length: 6 }).map((_, i) => {
        const rot = i * 60 + 10;
        const d = `M 0,0 C -${size * 0.25},-${size * 0.25} -${size * 0.1},-${size * 0.4} 0,-${size * 0.32} C ${size * 0.1},-${size * 0.4} ${size * 0.25},-${size * 0.25} 0,0 Z`;
        return (
          <path
            key={`peony-ip-${i}`}
            d={d}
            fill={petalColor}
            stroke={lineStroke}
            strokeWidth="0.6"
            transform={`rotate(${rot}) scale(0.8)`}
          />
        );
      })}

      {/* Tight ruffled peony core */}
      {Array.from({ length: 5 }).map((_, i) => {
        const rot = i * 72 + 36;
        return (
          <path
            key={`peony-c-${i}`}
            d={`M 0,0 C -${size * 0.15},-${size * 0.1} 0,-${size * 0.25} 0,-${size * 0.2} C 0,-${size * 0.25} ${size * 0.15},-${size * 0.1} 0,0 Z`}
            fill={centerColor}
            stroke={lineStroke}
            strokeWidth="0.6"
            transform={`rotate(${rot}) scale(0.65)`}
          />
        );
      })}
    </g>
  );
};

// Premium Cherry Blossom shape
export const SvgCherryBlossom = ({ size, idPrefix, theme, rotation = 0 }: { size: number; idPrefix: string; theme: "pink" | "blush" | "ivory"; rotation?: number }) => {
  const centerColor = `url(#${idPrefix}-${theme}-center)`;
  const petalColor = `url(#${idPrefix}-${theme}-petal)`;
  const lineStroke = "#331e12";

  return (
    <g transform={`rotate(${rotation})`}>
      {/* 5 Notched heart-shaped petals */}
      {Array.from({ length: 5 }).map((_, i) => {
        const rot = i * 72;
        const d = `M 0,0 
                   C -${size * 0.22},-${size * 0.25} -${size * 0.35},-${size * 0.4} -${size * 0.15},-${size * 0.55} 
                   L 0,-${size * 0.45} 
                   L ${size * 0.15},-${size * 0.55} 
                   C ${size * 0.35},-${size * 0.4} ${size * 0.22},-${size * 0.2} 0,0 Z`;
        return (
          <path
            key={`cb-${i}`}
            d={d}
            fill={petalColor}
            stroke={lineStroke}
            strokeWidth="0.8"
            transform={`rotate(${rot})`}
          />
        );
      })}

      {/* Pistils and Stamens in the center */}
      {Array.from({ length: 8 }).map((_, i) => {
        const rot = i * 45;
        return (
          <g key={`stamen-${i}`} transform={`rotate(${rot})`}>
            <line x1="0" y1="0" x2="0" y2={`-${size * 0.2}`} stroke="#be185d" strokeWidth="0.6" />
            <circle cx="0" cy={`-${size * 0.2}`} r="1" fill="#fde047" stroke={lineStroke} strokeWidth="0.4" />
          </g>
        );
      })}

      <circle cx="0" cy="0" r={size * 0.08} fill={centerColor} stroke={lineStroke} strokeWidth="0.6" />
    </g>
  );
};

// Premium loose flower petal
export const SvgSinglePetal = ({ size, idPrefix, theme, rotation = 0 }: { size: number; idPrefix: string; theme: "pink" | "blush" | "ivory"; rotation?: number }) => {
  const centerColor = `url(#${idPrefix}-${theme}-center)`;
  const lineStroke = "#331e12";

  return (
    <g transform={`rotate(${rotation})`}>
      <path
        d={`M 0,0 C -${size * 0.4},-${size * 0.2} -${size * 0.5},-${size * 0.5} 0,-${size * 0.75} C ${size * 0.5},-${size * 0.5} ${size * 0.4},-${size * 0.2} 0,0 Z`}
        fill={centerColor}
        stroke={lineStroke}
        strokeWidth="0.6"
      />
    </g>
  );
};

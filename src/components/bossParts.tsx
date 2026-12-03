// Drawing parts for the boss portraits (BossArt.tsx): backgrounds, faces, hair, beards, hats, clothes and props.
// Everything works in a 160×160 box; a head is described by its centre and radii, so hats and faces fit any head.
import type { ReactNode } from 'react'

export const INK = '#2a1d0f'
export const O = { stroke: INK, strokeWidth: 2.4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const thin = { stroke: INK, strokeWidth: 1.6, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

/** Mixes two #rrggbb colours. */
export function mix(a: string, b: string, t: number): string {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const A = p(a)
  const B = p(b)
  return `#${A.map((v, i) => Math.round(v + (B[i]! - v) * t).toString(16).padStart(2, '0')).join('')}`
}
export const dk = (c: string, t = 0.22) => mix(c, '#000000', t)
export const lt = (c: string, t = 0.3) => mix(c, '#ffffff', t)

export interface H {
  cx: number
  cy: number
  rx: number
  ry: number
}

/** A filled ellipse with a cel-shaded crescent on the right and a soft highlight. */
export function Ball({ cx, cy, rx, ry, c, sw = 2.4 }: { cx: number; cy: number; rx: number; ry: number; c: string; sw?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={c} />
      <path d={`M${cx} ${cy - ry}A${rx} ${ry} 0 0 1 ${cx} ${cy + ry}A${rx * 0.72} ${ry} 0 0 0 ${cx} ${cy - ry}Z`} fill="#000" opacity="0.13" />
      <ellipse cx={cx - rx * 0.42} cy={cy - ry * 0.58} rx={rx * 0.22} ry={ry * 0.12} fill="#fff" opacity="0.2" transform={`rotate(-25 ${cx - rx * 0.42} ${cy - ry * 0.58})`} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={sw} />
    </g>
  )
}

// ---------------------------------------------------------------- scenes

export type Scene =
  | 'forest' | 'night' | 'swamp' | 'water' | 'snow' | 'fire' | 'castle' | 'hut' | 'field' | 'mountain' | 'sea' | 'bath'
  | 'room' | 'office' | 'stage' | 'city' | 'sky' | 'sand' | 'vault' | 'cosmos' | 'storm' | 'road' | 'lab' | 'study'
  | 'salon' | 'dungeon' | 'forge' | 'dawn' | 'burning' | 'ice' | 'street' | 'tiles'

const SCENE_BG: Record<Scene, [string, string]> = {
  forest: ['#a9c98a', '#35573a'],
  night: ['#4a5a8e', '#161c38'],
  swamp: ['#a5b585', '#3a4a33'],
  water: ['#8fd0cf', '#1d4d63'],
  snow: ['#f2f8fc', '#9cc0dc'],
  fire: ['#fbd36a', '#a8321e'],
  castle: ['#a585b0', '#2c1f3a'],
  hut: ['#8a9a72', '#1f2a22'],
  field: ['#fff1b8', '#e3a845'],
  mountain: ['#b9e2c6', '#2f6a4f'],
  sea: ['#b4e1f0', '#1f5f8a'],
  bath: ['#f0d0a8', '#9a6a3a'],
  room: ['#f7e3c6', '#bf8d5c'],
  office: ['#e6e4cc', '#8d8c6c'],
  stage: ['#f2b56a', '#5e1515'],
  city: ['#f7cfa6', '#56659a'],
  sky: ['#dff2fb', '#6fa8d8'],
  sand: ['#fbe3ad', '#c88f4c'],
  vault: ['#e0aa52', '#3a2412'],
  cosmos: ['#7a55a0', '#120a20'],
  storm: ['#b8c0c8', '#4a525a'],
  road: ['#e3f0bf', '#6f9150'],
  lab: ['#cdeee5', '#3a5e5e'],
  study: ['#f0cf98', '#6a3f22'],
  salon: ['#5f8a6a', '#142a1e'],
  dungeon: ['#8a7660', '#1a1410'],
  forge: ['#f6b878', '#4a2414'],
  dawn: ['#fff0d8', '#d290b0'],
  burning: ['#f7a54a', '#3a120c'],
  ice: ['#eef8ff', '#5a86b8'],
  street: ['#f6e6cc', '#9a8266'],
  tiles: ['#f2fafb', '#8ab4bc'],
}

const fir = (x: number, base: number, h: number) =>
  `M${x} ${base - h}L${x + h * 0.26} ${base - h * 0.5}L${x + h * 0.14} ${base - h * 0.5}L${x + h * 0.36} ${base - h * 0.12}L${x + h * 0.2} ${base - h * 0.12}L${x + h * 0.42} ${base}L${x - h * 0.42} ${base}L${x - h * 0.2} ${base - h * 0.12}L${x - h * 0.36} ${base - h * 0.12}L${x - h * 0.14} ${base - h * 0.5}L${x - h * 0.26} ${base - h * 0.5}Z`
const star = (x: number, y: number, r: number) =>
  `M${x} ${y - r}Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y}Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r}Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y}Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z`
const flake = (x: number, y: number, r: number, k: number) => (
  <path key={k} d={`M${x - r} ${y}h${2 * r}M${x - r / 2} ${y - r * 0.87}l${r} ${r * 1.74}M${x + r / 2} ${y - r * 0.87}l${-r} ${r * 1.74}`} stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
)
const sparkle = (pts: [number, number, number][], fill: string, op = 1) => pts.map(([x, y, r], i) => <path key={i} d={star(x, y, r)} fill={fill} opacity={op} />)
const cloud = (x: number, y: number, s: number, fill = '#fff', op = 0.85) => (
  <path d={`M${x - 14 * s} ${y}a${7 * s} ${7 * s} 0 0 1 ${6 * s} ${-9 * s}a${9 * s} ${9 * s} 0 0 1 ${16 * s} ${-2 * s}a${7 * s} ${7 * s} 0 0 1 ${7 * s} ${11 * s}z`} fill={fill} opacity={op} />
)

const SCENE_ART: Record<Scene, () => ReactNode> = {
  forest: () => (
    <g>
      <g fill="#2a4a2c" opacity="0.55">
        <path d={fir(30, 120, 56)} />
        <path d={fir(132, 118, 60)} />
      </g>
      <g fill="#1d3320">
        <path d={fir(14, 150, 80)} />
        <path d={fir(146, 152, 84)} />
      </g>
      <ellipse cx="80" cy="160" rx="90" ry="22" fill="#2f4d2a" />
    </g>
  ),
  night: () => (
    <g>
      <circle cx="122" cy="36" r="20" fill="#fff6d0" opacity="0.15" />
      <circle cx="122" cy="36" r="12" fill="#fbf0c4" />
      <circle cx="118" cy="33" r="2.5" fill="#e6d8a2" />
      <circle cx="125" cy="40" r="1.8" fill="#e6d8a2" />
      {sparkle([[30, 30, 3], [48, 18, 2], [22, 62, 2], [140, 70, 2.5], [96, 14, 2], [62, 34, 1.5]], '#fff6d0')}
    </g>
  ),
  swamp: () => (
    <g>
      <ellipse cx="80" cy="150" rx="95" ry="24" fill="#2f4a3e" opacity="0.75" />
      <ellipse cx="40" cy="146" rx="14" ry="3" fill="#a5c59a" opacity="0.4" />
      <ellipse cx="124" cy="152" rx="12" ry="2.5" fill="#a5c59a" opacity="0.4" />
      {[14, 22, 136, 146].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 150Q${x + (i % 2 ? 3 : -3)} 110 ${x + (i % 2 ? -2 : 2)} ${84 + i * 6}`} stroke="#3e5a2a" strokeWidth="2.5" fill="none" />
          <ellipse cx={x + (i % 2 ? -2 : 2)} cy={92 + i * 6} rx="3" ry="8" fill="#6b4a2a" />
        </g>
      ))}
      <ellipse cx="80" cy="120" rx="80" ry="10" fill="#fff" opacity="0.12" />
    </g>
  ),
  water: () => (
    <g>
      <path d="M40 0L60 0L30 160L10 160Z M100 0L112 0L120 160L96 160Z" fill="#fff" opacity="0.08" />
      {[[24, 120, 5], [32, 100, 3], [136, 110, 6], [128, 88, 3], [140, 60, 2.5], [18, 70, 2.5]].map(([x, y, r]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="none" stroke="#e9fbff" strokeWidth="1.4" opacity="0.8" />
      ))}
      <path d="M0 150Q20 140 40 150T80 150T120 150T160 150V160H0Z" fill="#164052" opacity="0.6" />
    </g>
  ),
  snow: () => (
    <g>
      <ellipse cx="20" cy="160" rx="70" ry="26" fill="#fff" />
      <ellipse cx="140" cy="164" rx="70" ry="30" fill="#f4f9fc" />
      <g fill="#7ea0bf" opacity="0.5">
        <path d={fir(22, 132, 40)} />
        <path d={fir(140, 136, 46)} />
      </g>
      {[[20, 28, 4], [44, 50, 3], [134, 26, 4], [146, 58, 3], [116, 12, 2.5], [30, 90, 2.5]].map(([x, y, r], i) => flake(x!, y!, r!, i))}
    </g>
  ),
  fire: () => (
    <g>
      {[[22, 130, 3], [36, 100, 2], [130, 120, 3], [144, 90, 2], [118, 40, 2], [30, 50, 2]].map(([x, y, r]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="#ffe08a" />
      ))}
      <path d="M0 160Q10 130 22 140Q26 118 40 130Q50 150 60 160Z M100 160Q110 136 122 146Q130 120 142 134Q152 140 160 128V160Z" fill="#c2401e" opacity="0.7" />
    </g>
  ),
  castle: () => (
    <g>
      <circle cx="40" cy="34" r="11" fill="#d8f0c0" opacity="0.85" />
      <path d="M0 160V118H10V100L16 86L22 100V118H34V108H40V118H52V160Z M108 160V112H118V92L125 72L132 92V112H140V100L146 88L152 100V112H160V160Z" fill="#1c1226" />
      {sparkle([[70, 20, 1.8], [104, 30, 2], [140, 40, 1.5]], '#e8dff5')}
    </g>
  ),
  hut: () => (
    <g>
      <g fill="#16201a">
        <path d={fir(150, 128, 70)} />
      </g>
      <g fill="#2a2016">
        <path d="M8 96L22 82L36 96Z" />
        <rect x="11" y="96" width="22" height="16" />
        <path d="M16 112L12 124L6 128M16 112L12 124L14 130M28 112L32 124L26 130M28 112L32 124L38 128" stroke="#2a2016" strokeWidth="2.5" fill="none" />
      </g>
      <rect x="19" y="100" width="6" height="5" fill="#f6c75a" />
      {sparkle([[60, 18, 2], [100, 24, 1.6], [130, 14, 2]], '#fff6d0')}
      <ellipse cx="80" cy="162" rx="90" ry="22" fill="#18221a" />
    </g>
  ),
  field: () => (
    <g>
      <circle cx="34" cy="34" r="20" fill="#fff" opacity="0.35" />
      <circle cx="34" cy="34" r="13" fill="#fff6c0" />
      <path d="M0 128Q80 112 160 128V160H0Z" fill="#d9952e" />
      {Array.from({ length: 14 }, (_, i) => (
        <g key={i} stroke="#b0701e" strokeWidth="1.6" fill="#f0c25a">
          <path d={`M${6 + i * 11} 160L${8 + i * 11} ${124 - (i % 3) * 4}`} />
          <ellipse cx={8 + i * 11} cy={122 - (i % 3) * 4} rx="2.4" ry="5" />
        </g>
      ))}
    </g>
  ),
  mountain: () => (
    <g>
      <path d="M-10 140L30 70L56 110L80 80L112 124L136 60L170 140V160H-10Z" fill="#2a5a40" />
      <path d="M30 70L40 88L34 92L46 104L56 110Z M136 60L146 84L140 90L154 108Z" fill="#4f9c72" />
      {[[22, 126], [128, 118], [146, 132]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y}l4 -10l4 10l-4 4z`} fill="#7fe0b0" stroke="#1e4030" strokeWidth="1" />
      ))}
    </g>
  ),
  sea: () => (
    <g>
      {cloud(36, 30, 1)}
      {cloud(130, 46, 0.8)}
      <path d="M0 124Q10 116 20 124T40 124T60 124T80 124T100 124T120 124T140 124T160 124V160H0Z" fill="#2a76a6" />
      <path d="M0 140Q10 132 20 140T40 140T60 140T80 140T100 140T120 140T140 140T160 140V160H0Z" fill="#1b5a86" />
      <path d="M8 124q6 -6 12 0M48 124q6 -6 12 0M128 124q6 -6 12 0" stroke="#fff" strokeWidth="1.6" fill="none" opacity="0.7" />
    </g>
  ),
  bath: () => (
    <g>
      {[16, 36, 56, 104, 124, 144].map((x) => (
        <path key={x} d={`M${x} 0V160`} stroke="#7a4a2a" strokeWidth="1.6" opacity="0.35" />
      ))}
      <path d="M0 50H160M0 104H160" stroke="#7a4a2a" strokeWidth="1.2" opacity="0.25" />
      {[[26, 70], [134, 60], [120, 110]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y}q-6 -8 0 -16t0 -16`} stroke="#fff" strokeWidth="4" fill="none" opacity="0.45" strokeLinecap="round" />
      ))}
    </g>
  ),
  room: () => (
    <g>
      {Array.from({ length: 30 }, (_, i) => (
        <path key={i} d={star(8 + (i % 6) * 29 + ((i / 6) | 0) % 2 * 14, 10 + ((i / 6) | 0) * 26, 2.5)} fill="#a06a3a" opacity="0.25" />
      ))}
      <rect x="10" y="24" width="30" height="36" rx="2" fill="#2c3a66" stroke="#6a4424" strokeWidth="3" />
      <path d="M25 24V60M10 42H40" stroke="#6a4424" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="3" fill="#fbf0c4" />
      <rect x="0" y="136" width="160" height="24" fill="#8a5a32" />
    </g>
  ),
  office: () => (
    <g>
      {[30, 66].map((y) => (
        <g key={y}>
          <rect x="0" y={y} width="34" height="3" fill="#6a644a" />
          <rect x="126" y={y} width="34" height="3" fill="#6a644a" />
          {[2, 9, 16, 24].map((x, i) => (
            <rect key={x} x={x} y={y - 18 + (i % 2) * 3} width="6" height={18 - (i % 2) * 3} fill={['#a8543a', '#3f6fa8', '#c08a2b', '#5b7a4a'][i]} opacity="0.8" />
          ))}
          {[128, 136, 145, 152].map((x, i) => (
            <rect key={x} x={x} y={y - 16 + (i % 2) * 2} width="7" height={16 - (i % 2) * 2} fill={['#c08a2b', '#5b7a4a', '#a8543a', '#3f6fa8'][i]} opacity="0.8" />
          ))}
        </g>
      ))}
    </g>
  ),
  stage: () => (
    <g>
      <ellipse cx="80" cy="150" rx="70" ry="16" fill="#fff3c0" opacity="0.3" />
      <path d="M0 0H34Q26 60 36 160H0Z" fill="#9e1f1f" />
      <path d="M160 0H126Q134 60 124 160H160Z" fill="#9e1f1f" />
      <path d="M10 0Q6 80 12 160M22 0Q18 80 26 160M150 0Q154 80 148 160M138 0Q142 80 134 160" stroke="#5e1010" strokeWidth="2" fill="none" />
      <path d="M0 0H160V12Q150 22 140 12Q130 22 120 12Q110 22 100 12Q90 22 80 12Q70 22 60 12Q50 22 40 12Q30 22 20 12Q10 22 0 12Z" fill="#c8402a" stroke="#5e1010" strokeWidth="1.5" />
      <path d="M0 12H160" stroke="#e8c34a" strokeWidth="2" />
    </g>
  ),
  city: () => (
    <g>
      <path d="M26 112V64L30 58L34 64V112Z" fill="#3a3f66" />
      <path d="M30 58L30 18" stroke="#e8c34a" strokeWidth="2.5" />
      <circle cx="30" cy="16" r="2" fill="#e8c34a" />
      <path d="M0 124V100H14V92H48V100H64V124Z M110 124V96H122V88H140V96H160V124Z" fill="#3a3f66" />
      <rect x="0" y="122" width="160" height="38" fill="#3c5a8a" />
      <path d="M8 132h20M50 140h30M110 134h24M20 150h18M120 152h26" stroke="#c8dcf0" strokeWidth="1.6" opacity="0.6" />
    </g>
  ),
  sky: () => (
    <g>
      {cloud(36, 40, 1.2)}
      {cloud(128, 28, 0.9)}
      {cloud(140, 92, 0.8)}
      <path d="M0 140L30 120L60 140Z M100 146L136 118L170 146Z" fill="#a8432e" />
      <rect x="0" y="138" width="160" height="22" fill="#c06a4a" />
      <rect x="18" y="112" width="8" height="18" fill="#6a3a2a" />
      <path d="M0 146H160M0 154H160" stroke="#7a3a2a" strokeWidth="1" opacity="0.5" />
    </g>
  ),
  sand: () => (
    <g>
      <circle cx="128" cy="32" r="12" fill="#fff4c8" />
      <path d="M0 132L24 96L48 132Z M110 132L136 90L164 132Z" fill="#c9954c" />
      <path d="M24 96L48 132H30Z M136 90L164 132H146Z" fill="#a8763a" />
      <rect x="0" y="130" width="160" height="30" fill="#d9a85c" />
    </g>
  ),
  vault: () => (
    <g>
      {Array.from({ length: 8 }, (_, r) => (
        <g key={r} stroke="#2a1a0c" strokeWidth="1" opacity="0.35" fill="none">
          <path d={`M0 ${r * 20}H160`} />
          {Array.from({ length: 6 }, (_, c) => (
            <path key={c} d={`M${c * 32 + (r % 2) * 16} ${r * 20}v20`} />
          ))}
        </g>
      ))}
      <circle cx="80" cy="70" r="70" fill="#ffd27a" opacity="0.18" />
    </g>
  ),
  cosmos: () => (
    <g>
      <ellipse cx="50" cy="50" rx="60" ry="22" fill="#c08ad8" opacity="0.18" transform="rotate(-25 50 50)" />
      {sparkle([[20, 24, 2.5], [52, 12, 1.8], [138, 26, 3], [116, 50, 1.6], [26, 80, 1.5], [146, 84, 2], [90, 16, 1.5]], '#fff4e0')}
      <path d="M-10 160L20 112L40 136L64 104L90 150L120 100L140 124L170 96V160Z" fill="#0c0616" />
      <path d="M64 104L70 116L60 118Z M120 100L128 114L118 112Z" fill="#e8e0f0" opacity="0.8" />
    </g>
  ),
  storm: () => (
    <g>
      {cloud(32, 26, 1.3, '#6a727a', 0.9)}
      {cloud(132, 20, 1.2, '#6a727a', 0.9)}
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${8 + i * 14} ${44 + (i % 3) * 18}l-5 12`} stroke="#dfe6ee" strokeWidth="1.5" opacity="0.7" strokeLinecap="round" />
      ))}
      <ellipse cx="80" cy="162" rx="90" ry="18" fill="#3a4248" />
    </g>
  ),
  road: () => (
    <g>
      <path d="M0 112Q80 96 160 112V160H0Z" fill="#7faa5a" />
      <path d="M56 160Q70 132 96 122Q110 116 104 108L112 108Q120 120 104 130Q84 142 92 160Z" fill="#ead6a0" />
      {[[18, 96], [142, 98], [128, 84]].map(([x, y]) => (
        <g key={x}>
          <rect x={x! - 2} y={y} width="4" height="14" fill="#6a4a2a" />
          <circle cx={x} cy={y! - 4} r="10" fill="#3f7a35" />
        </g>
      ))}
    </g>
  ),
  lab: () => (
    <g>
      <path d="M0 140H160" stroke="#2a3e3e" strokeWidth="2" opacity="0.5" />
      {[12, 30, 132, 148].map((x, i) => (
        <g key={x} opacity="0.75">
          <path d={`M${x - 3} ${40 + (i % 2) * 8}v10l-6 14h18l-6 -14v-10z`} fill={['#7fd08a', '#d07fb8', '#7fb8d0', '#d0c07f'][i]} stroke="#2a3e3e" strokeWidth="1.2" />
          <circle cx={x} cy={58 + (i % 2) * 8} r="1.5" fill="#fff" />
        </g>
      ))}
      <path d="M0 70H44M116 70H160" stroke="#2a3e3e" strokeWidth="2.5" opacity="0.5" />
    </g>
  ),
  study: () => (
    <g>
      {[10, 52, 94].map((y) => (
        <g key={y}>
          <rect x="0" y={y + 34} width="36" height="4" fill="#4a2a14" />
          <rect x="124" y={y + 34} width="36" height="4" fill="#4a2a14" />
          {[0, 6, 12, 19, 26].map((x, i) => (
            <rect key={x} x={x + 2} y={y + 10 + (i % 3) * 3} width="5" height={24 - (i % 3) * 3} fill={['#8e1c1c', '#2f5a8a', '#c8911a', '#3f6a3a', '#6a3a7a'][(i + y) % 5]} />
          ))}
          {[0, 7, 14, 20, 27].map((x, i) => (
            <rect key={x} x={x + 126} y={y + 12 + (i % 2) * 3} width="6" height={22 - (i % 2) * 3} fill={['#3f6a3a', '#8e1c1c', '#6a3a7a', '#c8911a', '#2f5a8a'][(i + y) % 5]} />
          ))}
        </g>
      ))}
    </g>
  ),
  salon: () => (
    <g>
      <rect x="10" y="22" width="26" height="32" fill="#3a2a1a" stroke="#c8a24a" strokeWidth="3" />
      <rect x="124" y="22" width="26" height="32" fill="#3a2a1a" stroke="#c8a24a" strokeWidth="3" />
      {[[22, 74], [138, 74]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y! - 8} r="9" fill="#ffd27a" opacity="0.25" />
          <path d={`M${x! - 1.5} ${y}h3v40h-3z`} fill="#f2e6c9" />
          <path d={`M${x} ${y! - 10}q3 4 0 8q-3 -4 0 -8z`} fill="#ffcf4a" />
        </g>
      ))}
      <rect x="0" y="140" width="160" height="20" fill="#0e2016" />
    </g>
  ),
  dungeon: () => (
    <g>
      <path d="M20 160V60Q80 0 140 60V160" stroke="#3a2e22" strokeWidth="6" fill="none" opacity="0.7" />
      {[[14, 40], [146, 40], [14, 90], [146, 90]].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x! - 10} y={y} width="20" height="12" fill="#5a4a3a" stroke="#2a2018" strokeWidth="1" />
      ))}
      <g>
        <circle cx="144" cy="20" r="14" fill="#ffb84a" opacity="0.3" />
        <path d="M142 26h4v14h-4z" fill="#5a3a1a" />
        <path d="M144 12q6 8 0 14q-6 -6 0 -14z" fill="#ffb02e" />
      </g>
    </g>
  ),
  forge: () => (
    <g>
      <circle cx="30" cy="120" r="40" fill="#ff9a3a" opacity="0.3" />
      <path d="M112 128h40l-6 8h-10v12h8v6h-30v-6h8v-12h-4q-6 -2 -6 -8z" fill="#2a2018" />
      {[[40, 60, 2], [54, 40, 1.5], [24, 44, 2], [116, 54, 1.5], [132, 70, 2]].map(([x, y, r]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="#ffe08a" />
      ))}
    </g>
  ),
  dawn: () => (
    <g>
      <circle cx="80" cy="150" r="60" fill="#fff6d8" opacity="0.5" />
      {cloud(30, 120, 1.1, '#fff', 0.7)}
      {cloud(136, 110, 1, '#fff', 0.7)}
      {sparkle([[24, 26, 3], [140, 30, 2.5], [120, 60, 1.6], [40, 60, 1.6]], '#fff')}
    </g>
  ),
  burning: () => (
    <g>
      <g fill="#140806">
        <path d={fir(16, 150, 74)} />
        <path d={fir(146, 150, 80)} />
        <path d={fir(124, 156, 50)} />
      </g>
      {[[16, 92], [146, 86], [124, 116], [30, 120]].map(([x, y]) => (
        <path key={x} d={`M${x! - 6} ${y! + 10}q0 -10 6 -16q2 6 4 4q3 4 2 12z`} fill="#ffb02e" />
      ))}
      <ellipse cx="60" cy="20" rx="40" ry="12" fill="#2a1a16" opacity="0.4" />
    </g>
  ),
  ice: () => (
    <g>
      {[[6, 160, 18, 70], [26, 160, 12, 44], [136, 160, 16, 76], [154, 160, 12, 50], [118, 160, 9, 34]].map(([x, b, w, hh]) => (
        <g key={x}>
          <path d={`M${x! - w!} ${b}L${x} ${b! - hh!}L${x! + w!} ${b}Z`} fill="#cfe8fb" stroke="#4a76a8" strokeWidth="1.5" />
          <path d={`M${x} ${b! - hh!}L${x! + w! * 0.3} ${b}`} stroke="#fff" strokeWidth="1.5" opacity="0.8" />
        </g>
      ))}
      {[[30, 30, 4], [130, 24, 5], [110, 50, 2.5], [46, 60, 2.5]].map(([x, y, r], i) => flake(x!, y!, r!, i))}
    </g>
  ),
  street: () => (
    <g>
      <path d="M0 130V60H20V50H40V130Z M120 130V56H134V44H160V130Z" fill="#c8a888" />
      {[[6, 70], [24, 70], [6, 96], [24, 96], [126, 66], [144, 66], [126, 94], [144, 94]].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x} y={y} width="9" height="13" fill="#fbe8a8" stroke="#7a6048" strokeWidth="1.2" />
      ))}
      <path d="M50 130V40" stroke="#2a2a2a" strokeWidth="3" />
      <path d="M44 40h12l-2 -10h-8z" fill="#fbe8a8" stroke="#2a2a2a" strokeWidth="1.5" />
      <rect x="0" y="128" width="160" height="32" fill="#8a7a6a" />
      <path d="M0 140H160M20 128V160M60 128V160M100 128V160M140 128V160" stroke="#6a5a4a" strokeWidth="1" opacity="0.5" />
    </g>
  ),
  tiles: () => (
    <g stroke="#6a9aa4" strokeWidth="1" opacity="0.6">
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${i * 20} 0V160M0 ${i * 20}H160`} />
      ))}
    </g>
  ),
}

export function SceneArt({ scene, uid }: { scene: Scene; uid: string }) {
  const [a, b] = SCENE_BG[scene]
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}bg`} cx="50%" cy="40%" r="70%">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </radialGradient>
      </defs>
      <rect width="160" height="160" fill={`url(#${uid}bg)`} />
      {SCENE_ART[scene]()}
    </g>
  )
}

// ---------------------------------------------------------------- faces

export type EyeStyle = 'angry' | 'sly' | 'kind' | 'round' | 'one' | 'glow' | 'hollow' | 'specs' | 'monocle' | 'mismatch' | 'sleepy' | 'calm' | 'slit'
export type NoseStyle = 'button' | 'big' | 'hook' | 'long' | 'pointy' | 'none' | 'tap'
export type MouthStyle = 'grin' | 'fangs' | 'smirk' | 'frown' | 'o' | 'smile' | 'tooth' | 'flat' | 'lips' | 'roar'

export function Eyes({ h, style, iris, glow = '#f6e05a', brow = INK, skin, out }: { h: H; style: EyeStyle; iris?: string; glow?: string; brow?: string; skin: string; out: boolean }) {
  const ey = h.cy - h.ry * 0.08
  const dx = h.rx * 0.42
  if (out)
    return (
      <g stroke={INK} strokeWidth="2.6" strokeLinecap="round">
        {(style === 'one' ? [0] : [-dx, dx]).map((d) => (
          <path key={d} d={`M${h.cx + d - 4} ${ey - 4}l8 8m0 -8l-8 8`} />
        ))}
      </g>
    )
  if (style === 'one')
    return (
      <g>
        <ellipse cx={h.cx} cy={ey - 2} rx="11" ry="9" fill="#fffbe8" {...O} />
        <circle cx={h.cx} cy={ey - 1} r="5.5" fill={iris ?? '#b3262a'} />
        <circle cx={h.cx} cy={ey - 1} r="2.6" fill={INK} />
        <circle cx={h.cx - 2} cy={ey - 3.5} r="1.3" fill="#fff" />
        <path d={`M${h.cx - 15} ${ey - 16}Q${h.cx} ${ey - 8} ${h.cx + 15} ${ey - 16}`} stroke={brow} strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    )
  return (
    <g>
      {[-1, 1].map((s) => {
        const x = h.cx + s * dx
        const lid = dk(skin, 0.12)
        const browD = (lift: number, slant: number) => `M${x - s * 6} ${ey - 8 - lift + slant}Q${x} ${ey - 10 - lift} ${x + s * 6} ${ey - 8 - lift - slant}`
        const pupil = (px: number, py: number, r = 2.2) => (
          <g>
            {iris && <circle cx={px} cy={py} r={r + 1.4} fill={iris} />}
            <circle cx={px} cy={py} r={iris ? r * 0.65 : r} fill={INK} />
            <circle cx={px - 0.8} cy={py - 0.9} r="0.8" fill="#fff" />
          </g>
        )
        const browPath = <path d={browD(0, style === 'kind' || style === 'calm' ? -1 : 3.5)} stroke={brow} strokeWidth="3" fill="none" strokeLinecap="round" />
        switch (style) {
          case 'kind':
            return (
              <g key={s}>
                <path d={`M${x - 4.5} ${ey + 1}Q${x} ${ey - 4} ${x + 4.5} ${ey + 1}`} stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
                <path d={browD(2, -1)} stroke={brow} strokeWidth="3" fill="none" strokeLinecap="round" />
              </g>
            )
          case 'calm':
            return (
              <g key={s}>
                <path d={`M${x - 4.5} ${ey - 0.5}Q${x} ${ey + 3.5} ${x + 4.5} ${ey - 0.5}`} stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
                <path d={`M${x - 4.5} ${ey - 0.5}l-1.5 -1.5M${x + 4.5} ${ey - 0.5}l1.5 -1.5`} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
                <path d={browD(1, -1)} stroke={brow} strokeWidth="2.2" fill="none" strokeLinecap="round" />
              </g>
            )
          case 'glow':
          case 'slit':
            return (
              <g key={s}>
                <ellipse cx={x} cy={ey} rx="7" ry="5" fill={glow} opacity="0.35" />
                <path d={`M${x - 5} ${ey}Q${x} ${ey - 4.5} ${x + 5} ${ey}Q${x} ${ey + 3.5} ${x - 5} ${ey}Z`} fill={glow} {...thin} />
                {style === 'slit' && <ellipse cx={x} cy={ey} rx="1" ry="3" fill={INK} />}
                <path d={browD(0, 4)} stroke={brow} strokeWidth="3" fill="none" strokeLinecap="round" />
              </g>
            )
          case 'hollow':
            return (
              <g key={s}>
                <ellipse cx={x} cy={ey} rx="5.5" ry="5" fill="#1a1012" />
                <circle cx={x} cy={ey + 0.5} r="1.8" fill={glow} />
                <circle cx={x} cy={ey + 0.5} r="3.5" fill={glow} opacity="0.3" />
                <path d={browD(0, 4)} stroke={brow} strokeWidth="2.6" fill="none" strokeLinecap="round" />
              </g>
            )
          case 'round':
            return (
              <g key={s}>
                <circle cx={x} cy={ey} r="5.2" fill="#fffbe8" {...thin} />
                {pupil(x + s * 0.6, ey + 0.6, 2.6)}
                <path d={browD(2, -0.5)} stroke={brow} strokeWidth="2.6" fill="none" strokeLinecap="round" />
              </g>
            )
          case 'specs':
          case 'monocle': {
            const lens = style === 'specs' || s > 0
            return (
              <g key={s}>
                <ellipse cx={x} cy={ey} rx="4.4" ry="3.4" fill="#fffbe8" {...thin} />
                {pupil(x + 0.4, ey + 0.3, 1.9)}
                {browPath}
                {lens && <circle cx={x} cy={ey} r="7" fill="#dff2fb" fillOpacity="0.25" stroke={style === 'monocle' ? '#c8a24a' : INK} strokeWidth="2" />}
                {style === 'specs' && s < 0 && <path d={`M${x + 7} ${ey}Q${h.cx} ${ey - 3} ${h.cx + dx - 7} ${ey}`} stroke={INK} strokeWidth="2" fill="none" />}
                {style === 'monocle' && s > 0 && <path d={`M${x + 5} ${ey + 5}Q${x + 10} ${ey + 20} ${x + 4} ${ey + 34}`} stroke="#c8a24a" strokeWidth="1.2" fill="none" />}
              </g>
            )
          }
          case 'mismatch':
            return (
              <g key={s}>
                <ellipse cx={x} cy={ey} rx="4.6" ry="3.6" fill="#fffbe8" {...thin} />
                {s < 0 ? <circle cx={x} cy={ey + 0.3} r="2.9" fill={INK} /> : pupil(x, ey + 0.3, 2)}
                <path d={browD(s < 0 ? 0 : 3, s < 0 ? 4 : -2)} stroke={brow} strokeWidth="3" fill="none" strokeLinecap="round" />
              </g>
            )
          case 'sly':
          case 'sleepy': {
            const cut = style === 'sleepy' ? 0.6 : -0.3
            return (
              <g key={s}>
                <ellipse cx={x} cy={ey} rx="4.8" ry="3.6" fill="#fffbe8" {...thin} />
                {pupil(x + (style === 'sly' ? 1.8 : 0), ey + 0.8, 2)}
                <path d={`M${x - 5.4} ${ey + cut}A5.4 4.2 0 0 1 ${x + 5.4} ${ey + cut}Z`} fill={lid} {...thin} />
                {browPath}
              </g>
            )
          }
          default:
            return (
              <g key={s}>
                <path d={`M${x - 5} ${ey}Q${x} ${ey - 4.5} ${x + 5} ${ey}Q${x} ${ey + 4} ${x - 5} ${ey}Z`} fill="#fffbe8" {...thin} />
                {pupil(x + s * -0.4, ey + 0.3, 2.1)}
                {browPath}
              </g>
            )
        }
      })}
    </g>
  )
}

export function Nose({ h, style, skin }: { h: H; style: NoseStyle; skin: string }) {
  const x = h.cx
  const y = h.cy + h.ry * 0.22
  switch (style) {
    case 'none':
      return null
    case 'big':
      return <Ball cx={x} cy={y + 1} rx={5.5} ry={4.8} c={mix(skin, '#d0503a', 0.35)} sw={2} />
    case 'hook':
      return <path d={`M${x - 1} ${y - 10}Q${x + 9} ${y - 2} ${x + 6} ${y + 8}Q${x + 2} ${y + 5} ${x - 3} ${y + 5}`} fill={dk(skin, 0.06)} {...O} strokeWidth={2} />
    case 'long':
      return <path d={`M${x - 2} ${y - 8}L${x + 15} ${y + 9}Q${x + 4} ${y + 6} ${x - 3} ${y + 4}Z`} fill={dk(skin, 0.06)} {...O} strokeWidth={2} />
    case 'pointy':
      return <path d={`M${x} ${y - 6}L${x + 3.5} ${y + 3}L${x - 2.5} ${y + 3}`} fill={dk(skin, 0.08)} {...thin} />
    case 'tap':
      return (
        <g>
          <rect x={x - 3} y={y - 5} width="6" height="9" fill="#c8ccd4" {...thin} />
          <path d={`M${x - 3} ${y + 4}h6l-1 4h-4z`} fill="#9aa0aa" {...thin} />
          <circle cx={x} cy={y + 11} r="1.8" fill="#8fd0f0" />
        </g>
      )
    default:
      return <path d={`M${x - 3} ${y + 1}Q${x} ${y + 5} ${x + 3} ${y + 1}`} fill="none" {...thin} strokeWidth={2} />
  }
}

export function Mouth({ h, style, out, lipColor = '#b8333a' }: { h: H; style: MouthStyle; out: boolean; lipColor?: string }) {
  const x = h.cx
  const y = h.cy + h.ry * 0.55
  if (out) return <path d={`M${x - 7} ${y + 1}q2.3 -3 4.6 0t4.6 0t4.6 0`} fill="none" {...O} strokeWidth={2} />
  switch (style) {
    case 'grin':
      return (
        <g>
          <path d={`M${x - 9} ${y - 1}Q${x} ${y + 9} ${x + 9} ${y - 1}Q${x} ${y + 2} ${x - 9} ${y - 1}Z`} fill="#4a1410" {...O} strokeWidth={2} />
          <path d={`M${x - 7.5} ${y}Q${x} ${y + 3.2} ${x + 7.5} ${y}L${x + 6.5} ${y + 2.4}Q${x} ${y + 5} ${x - 6.5} ${y + 2.4}Z`} fill="#fffbe8" />
        </g>
      )
    case 'fangs':
    case 'roar':
      return (
        <g>
          <path d={`M${x - 8} ${y - 1}Q${x} ${y - 3} ${x + 8} ${y - 1}Q${x + 6} ${y + (style === 'roar' ? 11 : 7)} ${x} ${y + (style === 'roar' ? 11 : 7)}Q${x - 6} ${y + (style === 'roar' ? 11 : 7)} ${x - 8} ${y - 1}Z`} fill="#4a1410" {...O} strokeWidth={2} />
          <path d={`M${x - 6} ${y - 1}l1.5 5l1.5 -5zM${x + 3} ${y - 1}l1.5 5l1.5 -5z`} fill="#fffbe8" {...thin} strokeWidth={1} />
        </g>
      )
    case 'smirk':
      return <path d={`M${x - 7} ${y + 1}Q${x} ${y + 3.5} ${x + 7} ${y - 2.5}`} fill="none" {...O} strokeWidth={2.2} />
    case 'frown':
      return <path d={`M${x - 6} ${y + 2.5}Q${x} ${y - 2.5} ${x + 6} ${y + 2.5}`} fill="none" {...O} strokeWidth={2.2} />
    case 'o':
      return <ellipse cx={x} cy={y + 1} rx="3" ry="3.6" fill="#4a1410" {...thin} />
    case 'smile':
      return <path d={`M${x - 7} ${y - 0.5}Q${x} ${y + 6} ${x + 7} ${y - 0.5}`} fill="none" {...O} strokeWidth={2.2} />
    case 'tooth':
      return (
        <g>
          <path d={`M${x - 8} ${y}Q${x} ${y + 7} ${x + 8} ${y}Q${x} ${y + 2.5} ${x - 8} ${y}Z`} fill="#4a1410" {...O} strokeWidth={2} />
          <path d={`M${x + 1} ${y + 1.3}h3.4v3.6h-3.4z`} fill="#fffbe8" />
        </g>
      )
    case 'lips':
      return <path d={`M${x - 6} ${y}Q${x - 3} ${y - 2.4} ${x} ${y - 0.6}Q${x + 3} ${y - 2.4} ${x + 6} ${y}Q${x} ${y + 4.5} ${x - 6} ${y}Z`} fill={lipColor} {...thin} strokeWidth={1.4} />
    default:
      return <path d={`M${x - 5} ${y + 1}H${x + 5}`} {...O} strokeWidth={2.2} />
  }
}

// ---------------------------------------------------------------- hair and beards

export type HairStyle = 'long' | 'wild' | 'bun' | 'short' | 'braids' | 'wave' | 'tufts' | 'curly' | 'slick' | 'swept'

export function HairBack({ h, style, c }: { h: H; style: HairStyle; c: string }) {
  const { cx, cy, rx, ry } = h
  switch (style) {
    case 'long':
    case 'braids':
      return style === 'long' ? (
        <path d={`M${cx - rx - 5} ${cy - 6}Q${cx - rx - 12} ${cy + 36} ${cx - rx - 6} ${cy + ry + 34}L${cx + rx + 6} ${cy + ry + 34}Q${cx + rx + 12} ${cy + 36} ${cx + rx + 5} ${cy - 6}Q${cx + rx + 2} ${cy - ry - 7} ${cx} ${cy - ry - 6}Q${cx - rx - 2} ${cy - ry - 7} ${cx - rx - 5} ${cy - 6}Z`} fill={c} {...O} />
      ) : (
        <g>
          {[-1, 1].map((s) => (
            <g key={s}>
              {[0, 1, 2, 3].map((i) => (
                <ellipse key={i} cx={cx + s * (rx + 2)} cy={cy + 10 + i * 9} rx="5.5" ry="6" fill={c} {...thin} />
              ))}
              <path d={`M${cx + s * (rx + 2) - 4} ${cy + 46}h8l-2 6h-4z`} fill="#b3262a" {...thin} />
            </g>
          ))}
        </g>
      )
    case 'wave':
      return (
        <path d={`M${cx - rx - 5} ${cy - 8}Q${cx - rx - 18} ${cy + 20} ${cx - rx - 8} ${cy + 40}Q${cx - rx - 20} ${cy + 60} ${cx - rx - 10} ${cy + 84}L${cx + rx + 10} ${cy + 84}Q${cx + rx + 20} ${cy + 60} ${cx + rx + 8} ${cy + 40}Q${cx + rx + 18} ${cy + 20} ${cx + rx + 5} ${cy - 8}Q${cx + rx + 2} ${cy - ry - 8} ${cx} ${cy - ry - 7}Q${cx - rx - 2} ${cy - ry - 8} ${cx - rx - 5} ${cy - 8}Z`} fill={c} {...O} />
      )
    case 'wild': {
      const pts = Array.from({ length: 13 }, (_, i) => {
        const a = Math.PI * (0.95 + (i / 12) * 1.1)
        const r = i % 2 ? 1.0 : 1.38
        return `${(cx + Math.cos(a) * (rx + 4) * r).toFixed(1)} ${(cy - 2 + Math.sin(a) * (ry + 4) * r).toFixed(1)}`
      })
      return <path d={`M${cx - rx - 2} ${cy + 16}L${pts.join('L')}L${cx + rx + 2} ${cy + 16}Z`} fill={c} {...O} />
    }
    case 'curly':
      return (
        <g>
          {[-1, 1].map((s) =>
            [0, 1, 2, 3].map((i) => <circle key={`${s}${i}`} cx={cx + s * (rx + 3 + (i % 2) * 3)} cy={cy - 8 + i * 9} r="6.5" fill={c} {...thin} />),
          )}
        </g>
      )
    case 'bun':
      return <Ball cx={cx} cy={cy - ry - 6} rx={9} ry={8} c={c} />
    default:
      return null
  }
}

export function HairFront({ h, style, c }: { h: H; style: HairStyle; c: string }) {
  const { cx, cy, rx, ry } = h
  const top = cy - ry
  switch (style) {
    case 'tufts':
      return (
        <g>
          {[-1, 1].map((s) => (
            <path key={s} d={`M${cx + s * (rx - 3)} ${cy - 12}q${s * 9} -4 ${s * 8} 6q${s * 5} 2 ${s * 1} 9q${s * -3} 0 ${s * -4} -4z`} fill={c} {...thin} />
          ))}
        </g>
      )
    case 'slick':
      return <path d={`M${cx - rx - 1} ${cy - 2}Q${cx - rx - 2} ${top - 4} ${cx} ${top - 3}Q${cx + rx + 2} ${top - 4} ${cx + rx + 1} ${cy - 2}Q${cx + rx - 3} ${top + 7} ${cx} ${top + 4}L${cx - 3} ${top + 14}Q${cx - 6} ${top + 5} ${cx - rx + 2} ${cy - 4}Z`} fill={c} {...O} />
    case 'swept':
      return <path d={`M${cx - rx - 1} ${cy - 1}Q${cx - rx - 3} ${top - 6} ${cx + 4} ${top - 4}Q${cx + rx + 4} ${top - 2} ${cx + rx + 1} ${cy - 3}Q${cx + rx - 4} ${top + 5} ${cx + 6} ${top + 7}Q${cx - 8} ${top + 9} ${cx - rx + 2} ${cy + 2}Z`} fill={c} {...O} />
    case 'wild':
      return <path d={`M${cx - rx} ${cy - 2}L${cx - rx + 4} ${top + 8}L${cx - rx + 2} ${top - 2}L${cx - 6} ${top + 6}L${cx - 2} ${top - 6}L${cx + 4} ${top + 7}L${cx + 10} ${top - 4}L${cx + 12} ${top + 8}L${cx + rx - 1} ${top}L${cx + rx - 3} ${top + 10}L${cx + rx} ${cy - 2}Q${cx + rx} ${top - 6} ${cx} ${top - 6}Q${cx - rx} ${top - 6} ${cx - rx} ${cy - 2}Z`} fill={c} {...O} />
    case 'curly':
      return (
        <g>
          {[-14, -5, 5, 14].map((d, i) => (
            <circle key={d} cx={cx + d} cy={top + 2 - (i % 3 ? 2 : 0)} r="7" fill={c} {...thin} />
          ))}
        </g>
      )
    case 'bun':
    case 'braids':
      return <path d={`M${cx - rx - 1} ${cy}Q${cx - rx - 1} ${top - 4} ${cx} ${top - 3}Q${cx + rx + 1} ${top - 4} ${cx + rx + 1} ${cy}Q${cx + rx - 2} ${top + 6} ${cx} ${top + 5}Q${cx - rx + 2} ${top + 6} ${cx - rx - 1} ${cy}Z M${cx} ${top - 3}V${top + 5}`} fill={c} {...O} />
    default:
      return <path d={`M${cx - rx - 2} ${cy + 2}Q${cx - rx - 3} ${top - 5} ${cx} ${top - 4}Q${cx + rx + 3} ${top - 5} ${cx + rx + 2} ${cy + 2}Q${cx + rx - 2} ${top + 10} ${cx + 8} ${top + 7}Q${cx + 2} ${top + 13} ${cx - 4} ${top + 8}Q${cx - 10} ${top + 12} ${cx - rx + 2} ${cy + 2}Z`} fill={c} {...O} />
  }
}

export type BeardStyle = 'long' | 'full' | 'forked' | 'huge' | 'goatee' | 'moustache' | 'curled' | 'stubble'

export function Beard({ h, style, c }: { h: H; style: BeardStyle; c: string }) {
  const { cx, cy, rx, ry } = h
  const my = cy + ry * 0.38
  const strands = (top: number, bottom: number, w: number) => (
    <path d={`M${cx - w * 0.5} ${top}Q${cx - w * 0.55} ${(top + bottom) / 2} ${cx - w * 0.3} ${bottom - 6}M${cx} ${top + 4}V${bottom - 4}M${cx + w * 0.5} ${top}Q${cx + w * 0.55} ${(top + bottom) / 2} ${cx + w * 0.3} ${bottom - 6}`} stroke={INK} strokeWidth="1.2" opacity="0.35" fill="none" />
  )
  const tache = (curl: boolean) => (
    <path
      d={
        curl
          ? `M${cx} ${my - 2}Q${cx - 8} ${my - 5} ${cx - 15} ${my + 1}Q${cx - 20} ${my - 6} ${cx - 15} ${my - 9}Q${cx - 18} ${my - 1} ${cx - 13} ${my - 3}Q${cx - 6} ${my - 9} ${cx} ${my - 5}Q${cx + 6} ${my - 9} ${cx + 13} ${my - 3}Q${cx + 18} ${my - 1} ${cx + 15} ${my - 9}Q${cx + 20} ${my - 6} ${cx + 15} ${my + 1}Q${cx + 8} ${my - 5} ${cx} ${my - 2}Z`
          : `M${cx} ${my - 4}Q${cx - 7} ${my - 8} ${cx - 12} ${my - 2}Q${cx - 15} ${my + 4} ${cx - 10} ${my + 4}Q${cx - 6} ${my} ${cx} ${my}Q${cx + 6} ${my} ${cx + 10} ${my + 4}Q${cx + 15} ${my + 4} ${cx + 12} ${my - 2}Q${cx + 7} ${my - 8} ${cx} ${my - 4}Z`
      }
      fill={c}
      {...O}
      strokeWidth={1.8}
    />
  )
  const body = (bottom: number, wide: number, fork = false) => (
    <g>
      <path
        d={`M${cx - rx - wide} ${cy - 2}Q${cx - rx - wide - 2} ${bottom - 14} ${cx - (fork ? 9 : 0)} ${bottom}${fork ? `L${cx} ${bottom - 12}L${cx + 9} ${bottom}` : ''}Q${cx + rx + wide + 2} ${bottom - 14} ${cx + rx + wide} ${cy - 2}Q${cx + rx - 4} ${my + 4} ${cx} ${my + 6}Q${cx - rx + 4} ${my + 4} ${cx - rx - wide} ${cy - 2}Z`}
        fill={c}
        {...O}
      />
      {strands(my + 10, bottom, rx)}
    </g>
  )
  switch (style) {
    case 'long':
      return (
        <g>
          {body(cy + ry + 34, 0)}
          {tache(false)}
        </g>
      )
    case 'full':
      return (
        <g>
          {body(cy + ry + 20, 5)}
          {tache(false)}
        </g>
      )
    case 'forked':
      return (
        <g>
          {body(cy + ry + 34, 1, true)}
          {tache(false)}
        </g>
      )
    case 'huge':
      return (
        <g>
          {body(176, 6)}
          {tache(false)}
        </g>
      )
    case 'goatee':
      return (
        <g>
          <path d={`M${cx - 6} ${cy + ry - 4}Q${cx} ${cy + ry + 2} ${cx + 6} ${cy + ry - 4}L${cx} ${cy + ry + 16}Z`} fill={c} {...O} strokeWidth={2} />
          {tache(false)}
        </g>
      )
    case 'moustache':
      return tache(false)
    case 'curled':
      return tache(true)
    case 'stubble':
      return <path d={`M${cx - rx + 3} ${cy + 6}Q${cx} ${cy + ry + 8} ${cx + rx - 3} ${cy + 6}`} stroke={c} strokeWidth="7" opacity="0.35" fill="none" />
  }
}

// ---------------------------------------------------------------- hats

export type HatStyle =
  | 'crown' | 'ironcrown' | 'icecrown' | 'kokoshnik' | 'kerchief' | 'witch' | 'wizard' | 'helmet' | 'greathelm' | 'turban'
  | 'beret' | 'tricorn' | 'tophat' | 'boyar' | 'nightcap' | 'frost' | 'kolpak' | 'bandana' | 'skullcap' | 'laurel'
  | 'lacecap' | 'smallhat' | 'funnel' | 'headband' | 'nemes' | 'hood' | 'branches' | 'flowers' | 'wig' | 'cap' | 'veil'

export function Hat({ h, style, c, c2 = '#e8c34a', out }: { h: H; style: HatStyle; c: string; c2?: string; out: boolean }) {
  const { cx, cy, rx, ry } = h
  const top = cy - ry
  switch (style) {
    case 'crown':
    case 'ironcrown':
    case 'icecrown': {
      const spikes = style === 'crown' ? 5 : 7
      const tall = style === 'crown' ? 14 : 20
      const w = rx * 0.92
      const by = top + 9
      const pts: string[] = []
      for (let i = 0; i <= spikes * 2; i++) {
        const x = cx - w + (i / (spikes * 2)) * 2 * w
        const up = i % 2 ? 0 : tall - Math.abs(i - spikes) * (style === 'crown' ? 1.2 : 2)
        pts.push(`${x.toFixed(1)} ${(by - 6 - up).toFixed(1)}`)
      }
      const fill = style === 'crown' ? c2 : style === 'icecrown' ? '#d8f0ff' : '#3a3440'
      return (
        <g>
          <path d={`M${cx - w} ${by}L${pts.join('L')}L${cx + w} ${by}Q${cx} ${by + 4} ${cx - w} ${by}Z`} fill={fill} {...O} strokeWidth={2} />
          {style === 'crown' && (
            <g>
              <path d={`M${cx - w} ${by - 5}Q${cx} ${by - 2} ${cx + w} ${by - 5}`} stroke={dk(c2, 0.3)} strokeWidth="1.5" fill="none" />
              <circle cx={cx} cy={by - 2} r="2.6" fill="#b3262a" {...thin} strokeWidth={1} />
              <circle cx={cx - w * 0.55} cy={by - 2.5} r="1.8" fill="#2f6db3" />
              <circle cx={cx + w * 0.55} cy={by - 2.5} r="1.8" fill="#2f6db3" />
              {[-1, 0, 1].map((d) => <circle key={d} cx={cx + d * w * 0.5} cy={by - 6 - tall + Math.abs(d) * 3} r="1.8" fill="#fffbe8" />)}
            </g>
          )}
          {style === 'icecrown' && <path d={`M${cx - w * 0.5} ${by - 4}l2 -8M${cx + w * 0.3} ${by - 5}l2 -10`} stroke="#fff" strokeWidth="1.5" />}
          {style === 'ironcrown' && <circle cx={cx} cy={by - 4} r="2.4" fill="#7fe07f" />}
        </g>
      )
    }
    case 'kokoshnik':
      return (
        <g>
          <path d={`M${cx - rx - 3} ${top + 12}Q${cx - rx - 6} ${top - 26} ${cx} ${top - 28}Q${cx + rx + 6} ${top - 26} ${cx + rx + 3} ${top + 12}Q${cx} ${top - 2} ${cx - rx - 3} ${top + 12}Z`} fill={c} {...O} />
          <path d={`M${cx - rx + 2} ${top + 4}Q${cx} ${top - 22} ${cx + rx - 2} ${top + 4}`} stroke={c2} strokeWidth="3" fill="none" />
          <path d={`M${cx} ${top - 18}l5 7l-5 7l-5 -7z`} fill={c2} {...thin} strokeWidth={1.2} />
          {[-12, -6, 6, 12].map((d) => (
            <circle key={d} cx={cx + d} cy={top - 6 - (12 - Math.abs(d)) * 0.8} r="1.6" fill="#fffbe8" />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <circle key={i} cx={cx - rx + 2 + i * ((rx * 2 - 4) / 8)} cy={top + 6 + Math.abs(i - 4) * 1.6} r="1.4" fill="#fffbe8" stroke={INK} strokeWidth="0.6" />
          ))}
        </g>
      )
    case 'kerchief':
    case 'hood':
    case 'veil':
    case 'nemes': {
      const long = style === 'hood' || style === 'nemes' || style === 'veil'
      const bottom = long ? cy + ry + 40 : cy + ry - 4
      return (
        <g opacity={style === 'veil' ? 0.85 : 1}>
          <path
            d={`M${cx - rx - 7} ${bottom}Q${cx - rx - 10} ${top - 12} ${cx} ${top - 12}Q${cx + rx + 10} ${top - 12} ${cx + rx + 7} ${bottom}L${cx + rx + 1} ${bottom}Q${cx + rx + 3} ${top + 2} ${cx} ${top + 1}Q${cx - rx - 3} ${top + 2} ${cx - rx - 1} ${bottom}Z`}
            fill={c}
            {...O}
          />
          {style === 'nemes' &&
            [0, 1, 2, 3, 4, 5].map((i) => (
              <path key={i} d={`M${cx - rx - 8} ${top + 6 + i * 13}h8M${cx + rx} ${top + 6 + i * 13}h8M${cx - 14 + i * 6} ${top - 11}v10`} stroke={c2} strokeWidth="3" />
            ))}
          {style === 'kerchief' && (
            <g>
              {[[-10, -4], [8, -6], [-rx, 10], [rx, 8], [0, -9]].map(([dx, dy]) => (
                <circle key={`${dx}${dy}`} cx={cx + dx!} cy={top + dy!} r="2" fill={c2} />
              ))}
              <path d={`M${cx - 4} ${cy + ry - 3}l-8 10l7 1zM${cx + 4} ${cy + ry - 3}l8 10l-7 1z`} fill={c} {...thin} />
              <circle cx={cx} cy={cy + ry - 2} r="3.5" fill={c} {...thin} />
            </g>
          )}
          {style === 'hood' && <path d={`M${cx - rx} ${top + 8}Q${cx} ${top - 4} ${cx + rx} ${top + 8}`} stroke="#000" strokeWidth="4" opacity="0.25" fill="none" />}
        </g>
      )
    }
    case 'witch':
    case 'wizard':
      return (
        <g>
          <ellipse cx={cx} cy={top + 4} rx={rx + 14} ry="6" fill={c} {...O} />
          <path d={`M${cx - rx + 3} ${top + 3}Q${cx - 4} ${top - 22} ${cx + 4} ${top - 40}Q${cx + 16} ${top - 46} ${cx + 22} ${top - 38}Q${cx + 10} ${top - 30} ${cx + 12} ${top - 18}Q${cx + rx - 2} ${top - 8} ${cx + rx - 3} ${top + 3}Z`} fill={c} {...O} />
          <path d={`M${cx - rx + 4} ${top - 1}Q${cx} ${top + 2} ${cx + rx - 4} ${top - 1}L${cx + rx - 5} ${top - 6}Q${cx} ${top - 3} ${cx - rx + 5} ${top - 6}Z`} fill={c2} {...thin} />
          {style === 'wizard' && sparkle([[cx - 4, top - 16, 3], [cx + 8, top - 28, 2.5], [cx + 4, top - 6, 0]], '#fff6c0')}
          {style === 'witch' && <rect x={cx - 3} y={top - 7} width="6" height="5" fill="none" stroke="#e8c34a" strokeWidth="1.5" />}
        </g>
      )
    case 'helmet':
      return (
        <g>
          <path d={`M${cx - rx - 2} ${top + 10}Q${cx - rx} ${top - 14} ${cx} ${top - 22}Q${cx + rx} ${top - 14} ${cx + rx + 2} ${top + 10}Z`} fill={c} {...O} />
          <path d={`M${cx} ${top - 22}L${cx} ${top - 32}`} stroke={INK} strokeWidth="3" />
          <path d={`M${cx - rx - 2} ${top + 10}Q${cx} ${top + 4} ${cx + rx + 2} ${top + 10}L${cx + rx + 1} ${top + 4}Q${cx} ${top - 2} ${cx - rx - 1} ${top + 4}Z`} fill={c2} {...thin} />
          <path d={`M${cx - 2.5} ${top + 7}h5v16l-2.5 3l-2.5 -3z`} fill={c} {...thin} />
          <path d={`M${cx - rx + 6} ${top - 4}Q${cx - 6} ${top - 16} ${cx - 2} ${top - 18}`} stroke="#fff" strokeWidth="2" opacity="0.45" fill="none" />
        </g>
      )
    case 'greathelm':
      return (
        <g>
          <path d={`M${cx - rx - 3} ${cy + ry}V${top + 4}Q${cx - rx} ${top - 8} ${cx} ${top - 9}Q${cx + rx} ${top - 8} ${cx + rx + 3} ${top + 4}V${cy + ry}Q${cx} ${cy + ry + 6} ${cx - rx - 3} ${cy + ry}Z`} fill={c} {...O} />
          <path d={`M${cx} ${top - 9}V${cy + ry + 3}`} stroke={INK} strokeWidth="2" opacity="0.5" />
          <rect x={cx - rx + 2} y={cy - 6} width={rx * 2 - 4} height="5" rx="1" fill="#0a0808" />
          {!out && [-1, 1].map((s) => <ellipse key={s} cx={cx + s * 8} cy={cy - 3.5} rx="3.5" ry="1.6" fill="#ff5a3a" />)}
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={cx - 7 + i * 4.6} cy={cy + 10} r="1.2" fill="#0a0808" />
          ))}
          <path d={`M${cx - rx + 2} ${top + 6}Q${cx - rx + 4} ${cy} ${cx - rx + 2} ${cy + ry - 4}`} stroke="#fff" strokeWidth="2" opacity="0.25" fill="none" />
          <path d={`M${cx} ${top - 9}Q${cx + 6} ${top - 36} ${cx + 30} ${top - 30}Q${cx + 16} ${top - 22} ${cx + 22} ${top - 12}Q${cx + 10} ${top - 18} ${cx + 4} ${top - 8}Z`} fill={c2} {...O} strokeWidth={2} />
        </g>
      )
    case 'turban':
      return (
        <g>
          <path d={`M${cx - rx - 4} ${top + 10}Q${cx - rx - 8} ${top - 22} ${cx} ${top - 24}Q${cx + rx + 8} ${top - 22} ${cx + rx + 4} ${top + 10}Q${cx} ${top + 2} ${cx - rx - 4} ${top + 10}Z`} fill={c} {...O} />
          <path d={`M${cx - rx - 2} ${top + 2}Q${cx} ${top - 14} ${cx + rx + 2} ${top - 4}M${cx - rx} ${top - 6}Q${cx + 4} ${top - 22} ${cx + rx} ${top - 10}`} stroke={dk(c, 0.25)} strokeWidth="2" fill="none" />
          <path d={`M${cx} ${top - 6}l4 5l-4 5l-4 -5z`} fill="#2f8a6a" stroke={c2} strokeWidth="1.5" />
          <path d={`M${cx + 1} ${top - 8}Q${cx + 10} ${top - 28} ${cx + 4} ${top - 36}Q${cx + 2} ${top - 22} ${cx - 1} ${top - 8}`} fill="#fff" {...thin} />
        </g>
      )
    case 'beret':
      return (
        <g>
          <path d={`M${cx - rx - 4} ${top + 4}Q${cx - rx - 6} ${top - 14} ${cx + 4} ${top - 14}Q${cx + rx + 14} ${top - 12} ${cx + rx + 6} ${top + 2}Q${cx} ${top + 8} ${cx - rx - 4} ${top + 4}Z`} fill={c} {...O} />
          <path d={`M${cx + 2} ${top - 14}l1 -5`} stroke={INK} strokeWidth="2.5" />
        </g>
      )
    case 'tricorn':
      return (
        <g>
          <path d={`M${cx - rx - 14} ${top + 2}Q${cx - rx} ${top - 26} ${cx} ${top - 18}Q${cx + rx} ${top - 26} ${cx + rx + 14} ${top + 2}Q${cx} ${top - 6} ${cx - rx - 14} ${top + 2}Z`} fill={c} {...O} />
          <path d={`M${cx - rx - 12} ${top + 1}Q${cx} ${top - 8} ${cx + rx + 12} ${top + 1}`} stroke={c2} strokeWidth="2.5" fill="none" />
          <path d={`M${cx - 2} ${top - 18}Q${cx + 10} ${top - 34} ${cx + 22} ${top - 28}`} stroke="#fffbe8" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      )
    case 'tophat':
      return (
        <g>
          <ellipse cx={cx} cy={top + 2} rx={rx + 10} ry="5" fill={c} {...O} />
          <path d={`M${cx - rx + 4} ${top + 1}V${top - 30}Q${cx} ${top - 34} ${cx + rx - 4} ${top - 30}V${top + 1}Z`} fill={c} {...O} />
          <path d={`M${cx - rx + 4} ${top - 6}H${cx + rx - 4}V${top - 1}H${cx - rx + 4}Z`} fill={c2} />
        </g>
      )
    case 'boyar':
      return (
        <g>
          <path d={`M${cx - rx + 4} ${top - 4}Q${cx - rx + 2} ${top - 34} ${cx} ${top - 36}Q${cx + rx - 2} ${top - 34} ${cx + rx - 4} ${top - 4}Z`} fill={c2} {...O} />
          <path d={`M${cx - rx - 4} ${top + 8}Q${cx - rx - 8} ${top - 14} ${cx} ${top - 14}Q${cx + rx + 8} ${top - 14} ${cx + rx + 4} ${top + 8}Q${cx} ${top + 2} ${cx - rx - 4} ${top + 8}Z`} fill={c} {...O} />
          {[-12, -4, 4, 12].map((d) => (
            <path key={d} d={`M${cx + d} ${top - 8}l2 6`} stroke={dk(c, 0.3)} strokeWidth="1.5" />
          ))}
          <circle cx={cx} cy={top - 24} r="3" fill="#e8c34a" {...thin} />
        </g>
      )
    case 'nightcap':
    case 'kolpak':
    case 'frost': {
      const droop = style === 'nightcap'
      return (
        <g>
          {style === 'frost' ? (
            <path d={`M${cx - rx - 2} ${top + 6}Q${cx - rx} ${top - 22} ${cx} ${top - 24}Q${cx + rx} ${top - 22} ${cx + rx + 2} ${top + 6}Z`} fill={c} {...O} />
          ) : (
            <path d={`M${cx - rx - 1} ${top + 6}Q${cx - 8} ${top - 26} ${cx + (droop ? 26 : 6)} ${top - (droop ? 20 : 34)}Q${cx + 12} ${top - 12} ${cx + rx + 1} ${top + 6}Z`} fill={c} {...O} />
          )}
          {style === 'frost' && [-10, 0, 10].map((d) => <path key={d} d={star(cx + d, top - 10 - (d ? 0 : 4), 2.6)} fill="#fff" />)}
          <path d={`M${cx - rx - 4} ${top + 9}Q${cx} ${top - 2} ${cx + rx + 4} ${top + 9}`} stroke={c2} strokeWidth="7" strokeLinecap="round" fill="none" />
          {style !== 'frost' && <circle cx={cx + (droop ? 28 : 6)} cy={top - (droop ? 17 : 35)} r="4.5" fill={c2} {...thin} />}
        </g>
      )
    }
    case 'bandana':
      return (
        <g>
          <path d={`M${cx - rx - 2} ${top + 10}Q${cx - rx - 2} ${top - 8} ${cx} ${top - 8}Q${cx + rx + 2} ${top - 8} ${cx + rx + 2} ${top + 10}Q${cx} ${top + 2} ${cx - rx - 2} ${top + 10}Z`} fill={c} {...O} />
          <path d={`M${cx + rx} ${top + 6}l12 -2l-4 12zM${cx + rx} ${top + 6}l14 8l-10 6z`} fill={c} {...thin} />
          {[[-8, -2], [4, -4], [12, 2], [-14, 4]].map(([dx, dy]) => (
            <circle key={dx} cx={cx + dx!} cy={top + dy!} r="1.8" fill="#fffbe8" />
          ))}
        </g>
      )
    case 'skullcap':
      return <path d={`M${cx - rx + 4} ${top + 5}Q${cx} ${top - 12} ${cx + rx - 4} ${top + 5}Q${cx} ${top + 1} ${cx - rx + 4} ${top + 5}Z`} fill={c} {...O} strokeWidth={2} />
    case 'cap':
      return (
        <g>
          <path d={`M${cx - rx - 2} ${top + 8}Q${cx - rx} ${top - 14} ${cx} ${top - 14}Q${cx + rx} ${top - 14} ${cx + rx + 2} ${top + 8}Z`} fill={c} {...O} />
          <path d={`M${cx - rx - 4} ${top + 8}Q${cx} ${top + 2} ${cx + rx + 12} ${top + 10}Q${cx} ${top + 14} ${cx - rx - 4} ${top + 8}Z`} fill={dk(c, 0.2)} {...O} strokeWidth={2} />
          <path d={`M${cx - rx + 2} ${top + 2}Q${cx} ${top - 6} ${cx + rx - 2} ${top + 2}`} stroke={c2} strokeWidth="3" fill="none" />
          <circle cx={cx} cy={top - 4} r="3" fill={c2} {...thin} />
        </g>
      )
    case 'laurel':
    case 'flowers':
    case 'branches': {
      if (style === 'branches')
        return (
          <g stroke="#5a3a1a" strokeWidth="4" strokeLinecap="round" fill="none">
            {[-1, 1].map((s) => (
              <g key={s}>
                <path d={`M${cx + s * 10} ${top + 4}Q${cx + s * 18} ${top - 14} ${cx + s * 30} ${top - 28}M${cx + s * 20} ${top - 12}l${s * 14} 2M${cx + s * 26} ${top - 22}l${s * -2} -12`} />
                <ellipse cx={cx + s * 34} cy={top - 10} rx="5" ry="3" fill="#6aa046" stroke={INK} strokeWidth="1.2" />
                <ellipse cx={cx + s * 24} cy={top - 36} rx="3" ry="5" fill="#8ab84a" stroke={INK} strokeWidth="1.2" />
              </g>
            ))}
          </g>
        )
      const n = 11
      return (
        <g>
          {Array.from({ length: n }, (_, i) => {
            const a = Math.PI * (1.05 + (i / (n - 1)) * 0.9)
            const x = cx + Math.cos(a) * (rx + 1)
            const y = top + 10 + Math.sin(a) * 12
            return style === 'laurel' ? (
              <ellipse key={i} cx={x} cy={y} rx="5" ry="2.4" transform={`rotate(${(a * 180) / Math.PI + 60} ${x} ${y})`} fill={c} {...thin} strokeWidth={1} />
            ) : (
              <g key={i}>
                <circle cx={x} cy={y} r="3.6" fill={i % 3 === 0 ? '#3a6fd8' : i % 3 === 1 ? c : '#f0c25a'} {...thin} strokeWidth={1} />
                <circle cx={x} cy={y} r="1.2" fill="#fff6c0" />
              </g>
            )
          })}
        </g>
      )
    }
    case 'lacecap':
      return (
        <g>
          <path d={`M${cx - rx - 6} ${cy}Q${cx - rx - 8} ${top - 14} ${cx} ${top - 14}Q${cx + rx + 8} ${top - 14} ${cx + rx + 6} ${cy}Q${cx + rx} ${top + 2} ${cx} ${top + 2}Q${cx - rx} ${top + 2} ${cx - rx - 6} ${cy}Z`} fill={c} {...O} />
          {Array.from({ length: 9 }, (_, i) => {
            const a = Math.PI * (1.05 + (i / 8) * 0.9)
            return <circle key={i} cx={cx + Math.cos(a) * (rx + 8)} cy={cy - 2 + Math.sin(a) * (ry + 12)} r="3.2" fill={c} {...thin} strokeWidth={1} />
          })}
          <path d={`M${cx + rx} ${cy - 2}q6 8 2 16`} stroke={c2} strokeWidth="3" fill="none" />
        </g>
      )
    case 'smallhat':
      return (
        <g transform={`rotate(-8 ${cx} ${top})`}>
          <ellipse cx={cx} cy={top + 1} rx={rx * 0.8} ry="3.5" fill={c} {...O} strokeWidth={2} />
          <path d={`M${cx - rx * 0.5} ${top}V${top - 10}Q${cx} ${top - 13} ${cx + rx * 0.5} ${top - 10}V${top}Z`} fill={c} {...O} strokeWidth={2} />
          <path d={`M${cx + 4} ${top - 11}q-1 -10 6 -14`} stroke="#3f7a35" strokeWidth="1.6" fill="none" />
          <circle cx={cx + 10} cy={top - 25} r="4" fill={c2} {...thin} />
          <circle cx={cx + 10} cy={top - 25} r="1.4" fill="#fff6c0" />
        </g>
      )
    case 'funnel':
      return (
        <g>
          <path d={`M${cx - rx + 2} ${top + 6}L${cx - 4} ${top - 14}H${cx + 4}L${cx + rx - 2} ${top + 6}Z`} fill={c} {...O} />
          <rect x={cx - 3} y={top - 30} width="6" height="17" fill={c} {...O} strokeWidth={2} />
          <path d={`M${cx - rx + 8} ${top + 2}L${cx - 2} ${top - 12}`} stroke="#fff" strokeWidth="2" opacity="0.5" />
        </g>
      )
    case 'headband':
      return (
        <g>
          <path d={`M${cx - rx} ${top + 8}Q${cx} ${top + 2} ${cx + rx} ${top + 8}`} stroke={c} strokeWidth="5" fill="none" />
          <path d={`M${cx + rx - 1} ${top + 8}l8 6l-2 -10z`} fill={c} {...thin} />
        </g>
      )
    case 'wig':
      return (
        <g>
          <path d={`M${cx - rx - 2} ${cy + 2}Q${cx - rx - 4} ${top - 8} ${cx} ${top - 8}Q${cx + rx + 4} ${top - 8} ${cx + rx + 2} ${cy + 2}Q${cx + rx - 2} ${top + 6} ${cx} ${top + 4}Q${cx - rx + 2} ${top + 6} ${cx - rx - 2} ${cy + 2}Z`} fill={c} {...O} />
          {[-1, 1].map((s) => [0, 1].map((i) => <ellipse key={`${s}${i}`} cx={cx + s * (rx + 4)} cy={cy - 6 + i * 9} rx="7" ry="4.2" fill={c} {...thin} />))}
        </g>
      )
  }
}

// ---------------------------------------------------------------- clothes

export type Outfit =
  | 'plain' | 'kaftan' | 'fur' | 'armor' | 'mail' | 'suit' | 'robe' | 'stripes' | 'sarafan' | 'cape' | 'lace' | 'uniform'
  | 'malachite' | 'rags' | 'tin' | 'shirt' | 'gown' | 'vest'

const SHOULDERS = 'M12 160C14 124 44 104 80 104C116 104 146 124 148 160Z'

export function Body({ outfit, c, c2 = '#e8c34a', skin }: { outfit: Outfit; c: string; c2?: string; skin: string }) {
  const shade = <path d="M102 107C128 114 146 132 148 160H124C122 138 114 120 102 107Z" fill="#000" opacity="0.14" />
  const base = (
    <g>
      <path d={SHOULDERS} fill={c} />
      {shade}
    </g>
  )
  const outline = <path d={SHOULDERS} fill="none" {...O} />
  let deco: ReactNode = null
  switch (outfit) {
    case 'kaftan':
      deco = (
        <g>
          <path d="M72 106H88V160H72Z" fill={c2} {...thin} />
          {[116, 128, 140, 152].map((y) => (
            <g key={y}>
              <path d={`M66 ${y}h28`} stroke={INK} strokeWidth="1.5" />
              <circle cx="80" cy={y} r="2.2" fill="#fffbe8" {...thin} strokeWidth={1} />
            </g>
          ))}
          <path d="M58 108Q80 120 102 108L100 104Q80 112 60 104Z" fill={c2} {...thin} />
        </g>
      )
      break
    case 'fur':
      deco = (
        <g>
          <path d="M40 116Q80 132 120 116Q126 104 112 100Q80 112 48 100Q34 104 40 116Z" fill={c2} {...O} />
          {[48, 60, 72, 88, 100, 112].map((x) => (
            <path key={x} d={`M${x} ${110 + Math.abs(80 - x) * -0.1}l2 5`} stroke={dk(c2, 0.3)} strokeWidth="1.4" />
          ))}
          <path d="M80 122V160" stroke={dk(c, 0.3)} strokeWidth="2" />
        </g>
      )
      break
    case 'armor':
    case 'tin':
      deco = (
        <g>
          {[-1, 1].map((s) => (
            <path key={s} d={`M${80 + s * 34} 112Q${80 + s * 64} 112 ${80 + s * 66} 140L${80 + s * 40} 132Z`} fill={lt(c, 0.15)} {...O} strokeWidth={2} />
          ))}
          <path d="M58 106H102L98 160H62Z" fill={lt(c, 0.08)} {...O} strokeWidth={2} />
          {outfit === 'armor' ? (
            <path d="M80 106V160M62 124H98M64 142H96" stroke={INK} strokeWidth="1.5" opacity="0.6" />
          ) : (
            [114, 126, 138, 150].map((y) => [-1, 1].map((s) => <circle key={`${y}${s}`} cx={80 + s * 15} cy={y} r="1.4" fill={dk(c, 0.4)} />))
          )}
          {outfit === 'tin' && <path d="M72 120q8 -8 16 0q-8 10 -16 0z" fill="#b3262a" {...thin} />}
        </g>
      )
      break
    case 'mail':
      deco = (
        <g opacity="0.45">
          {Array.from({ length: 5 }, (_, r) =>
            Array.from({ length: 12 }, (_, i) => <path key={`${r}${i}`} d={`M${18 + i * 11 + (r % 2) * 5} ${114 + r * 9}q5.5 6 11 0`} stroke={INK} strokeWidth="1.2" fill="none" />),
          )}
        </g>
      )
      break
    case 'suit':
      deco = (
        <g>
          <path d="M66 105L80 136L94 105Z" fill="#f4f1e8" {...thin} />
          <path d="M77 112h6l2 3l-3 20l-2 3l-2 -3l-3 -20z" fill={c2} {...thin} strokeWidth={1.2} />
          <path d="M64 104L80 140L70 160M96 104L80 140L90 160" stroke={INK} strokeWidth="2" fill="none" />
          <path d="M64 104L58 118L68 122ZM96 104L102 118L92 122Z" fill={dk(c, 0.15)} {...thin} />
        </g>
      )
      break
    case 'robe':
    case 'gown':
      deco = (
        <g>
          <path d="M60 104Q80 140 100 104" fill={outfit === 'gown' ? skin : dk(c, 0.3)} stroke={c2} strokeWidth="4" />
          {outfit === 'gown' && <path d="M66 108Q80 132 94 108" fill="none" stroke={c2} strokeWidth="1.5" strokeDasharray="1 3" />}
        </g>
      )
      break
    case 'stripes':
      deco = (
        <g>
          {[112, 122, 132, 142, 152].map((y) => (
            <path key={y} d={`M10 ${y}H150`} stroke={c2} strokeWidth="4.5" />
          ))}
        </g>
      )
      break
    case 'sarafan':
      deco = (
        <g>
          <path d="M44 112Q80 100 116 112L124 160H36Z" fill="#f6f1e6" {...O} strokeWidth={2} />
          <path d="M56 160V118Q80 128 104 118V160Z" fill={c} {...O} strokeWidth={2} />
          <path d="M60 128Q80 136 100 128" stroke={c2} strokeWidth="3" fill="none" />
          {[64, 72, 80, 88, 96].map((x) => (
            <circle key={x} cx={x} cy={138 + Math.abs(80 - x) * -0.15} r="1.6" fill={c2} />
          ))}
          <path d="M58 104L62 124M102 104L98 124" stroke={c} strokeWidth="5" />
        </g>
      )
      break
    case 'cape':
      deco = (
        <g>
          <path d="M42 112L30 70Q54 86 64 104ZM118 112L130 70Q106 86 96 104Z" fill="#9e1f1f" {...O} strokeWidth={2} />
          <path d="M42 112L30 70L36 74L46 108ZM118 112L130 70L124 74L114 108Z" fill={c} />
          <path d="M70 104L80 124L90 104" fill="#f4f1e8" {...thin} />
          <circle cx="80" cy="112" r="3" fill={c2} {...thin} />
        </g>
      )
      break
    case 'lace':
      deco = (
        <g>
          <path d="M52 106Q80 122 108 106L104 116Q80 132 56 116Z" fill="#fbf7ee" {...thin} />
          {Array.from({ length: 9 }, (_, i) => (
            <circle key={i} cx={57 + i * 5.8} cy={117 + Math.abs(4 - i) * -1.4 + 4} r="2.4" fill="#fbf7ee" {...thin} strokeWidth={0.8} />
          ))}
          <circle cx="80" cy="128" r="3.5" fill={c2} {...thin} />
        </g>
      )
      break
    case 'uniform':
      deco = (
        <g>
          <path d="M64 102H96V112Q80 116 64 112Z" fill={dk(c, 0.15)} {...thin} />
          <path d="M66 104h6M88 104h6" stroke={c2} strokeWidth="2.5" />
          {[122, 134, 146, 158].map((y) => (
            <g key={y}>
              <circle cx="74" cy={y} r="2" fill={c2} {...thin} strokeWidth={0.8} />
              <circle cx="86" cy={y} r="2" fill={c2} {...thin} strokeWidth={0.8} />
            </g>
          ))}
          {[-1, 1].map((s) => (
            <path key={s} d={`M${80 + s * 36} 110q${s * 14} 0 ${s * 18} 8l${s * -4} 3q${s * -8} -4 ${s * -16} -4z`} fill={c2} {...thin} />
          ))}
        </g>
      )
      break
    case 'malachite':
      deco = (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${20 + i * 34} 160Q${30 + i * 34} ${124 + (i % 2) * 6} ${54 + i * 26} 116`} stroke={dk(c, 0.35)} strokeWidth="2.5" fill="none" opacity="0.7" />
          ))}
          <path d="M60 104Q80 124 100 104" fill="none" stroke={c2} strokeWidth="3" />
          {[66, 74, 80, 86, 94].map((x, i) => (
            <circle key={x} cx={x} cy={110 + (i === 2 ? 6 : Math.abs(80 - x) * -0.25 + 4)} r={i === 2 ? 3.2 : 2} fill="#e0603a" {...thin} strokeWidth={0.8} />
          ))}
        </g>
      )
      break
    case 'rags':
      deco = (
        <g>
          <rect x="36" y="130" width="14" height="12" fill={lt(c, 0.2)} {...thin} transform="rotate(-10 43 136)" />
          <rect x="104" y="122" width="12" height="10" fill={dk(c, 0.2)} {...thin} transform="rotate(8 110 127)" />
          <path d="M38 132l10 8M108 124l6 6" stroke={INK} strokeWidth="1" strokeDasharray="2 2" />
        </g>
      )
      break
    case 'shirt':
      deco = (
        <g>
          <path d="M70 104L80 118L90 104" fill={skin} stroke={INK} strokeWidth="1.5" />
          <path d="M80 118V160" stroke={INK} strokeWidth="1.5" />
          {[126, 138, 150].map((y) => <circle key={y} cx="84" cy={y} r="1.6" fill={c2} />)}
        </g>
      )
      break
    case 'vest':
      deco = (
        <g>
          <path d="M56 106L80 160L104 106" fill="#fffbe8" {...thin} />
          <path d="M56 106L80 160H40Q36 128 56 106ZM104 106L80 160H120Q124 128 104 106Z" fill={c2} {...thin} />
        </g>
      )
      break
  }
  return (
    <g>
      {base}
      {deco}
      {outline}
    </g>
  )
}

export { star, sparkle, flake, cloud, thin }

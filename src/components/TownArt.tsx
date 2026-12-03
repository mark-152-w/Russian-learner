// Town drawings: each building has its own architecture and grows through levels 1–5; level 0 is an empty plot
// with the building's ghost. TownScene puts the whole town in one landscape that fills in as buildings grow.
import type { ReactNode } from 'react'

const I = '#2a1d0f'
const o = { stroke: I, strokeWidth: 1.6, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const thin = { stroke: I, strokeWidth: 1, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const GOLD = '#e8c34a'
const LIT = '#f6d77a'
const GLASS = '#bcd8e6'
const G = 82 // ground line

function shade(c: string, t: number): string {
  const n = parseInt(c.slice(1), 16)
  const f = (v: number) => Math.round(t < 0 ? v * (1 + t) : v + (255 - v) * t)
  return `#${[n >> 16, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join('')}`
}

const Wall = ({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={c} />
    <rect x={x + w * 0.78} y={y} width={w * 0.22} height={h} fill="#000" opacity="0.12" />
    <rect x={x} y={y} width={w} height={h} fill="none" {...o} />
  </g>
)
const Win = ({ x, y, w = 6, h = 8, lit, arch, trim }: { x: number; y: number; w?: number; h?: number; lit: boolean; arch?: boolean; trim?: string }) => (
  <g>
    {trim && <path d={`M${x - 2} ${y - 1}L${x + w / 2} ${y - 5}L${x + w + 2} ${y - 1}Z M${x - 1.5} ${y + h}h${w + 3}v2h${-w - 3}z`} fill={trim} {...thin} />}
    <path d={arch ? `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z` : `M${x} ${y}h${w}v${h}h${-w}Z`} fill={lit ? LIT : GLASS} {...thin} />
    <path d={`M${x + w / 2} ${y + (arch ? 1 : 0)}V${y + h}M${x} ${y + h * 0.5}H${x + w}`} stroke={I} strokeWidth="0.7" />
  </g>
)
const Door = ({ x, y, w = 8, h = 12, c = '#5a3a1f' }: { x: number; y: number; w?: number; h?: number; c?: string }) => (
  <g>
    <path d={`M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`} fill={c} {...o} strokeWidth={1.2} />
    <circle cx={x + w * 0.75} cy={y + h * 0.6} r="0.8" fill={GOLD} />
  </g>
)
const Gable = ({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c: string }) => (
  <g>
    <path d={`M${x - 4} ${y}L${x + w / 2} ${y - h}L${x + w + 4} ${y}Z`} fill={c} {...o} />
    <path d={`M${x + w / 2} ${y - h}L${x + w + 4} ${y}H${x + w / 2 + 6}Z`} fill="#000" opacity="0.15" />
  </g>
)
const Tent = ({ cx, y, w, h, c, tip = GOLD }: { cx: number; y: number; w: number; h: number; c: string; tip?: string }) => (
  <g>
    <path d={`M${cx - w / 2} ${y}L${cx} ${y - h}L${cx + w / 2} ${y}Z`} fill={c} {...o} />
    <path d={`M${cx} ${y - h}L${cx + w / 2} ${y}H${cx + w / 6}Z`} fill="#000" opacity="0.15" />
    <path d={`M${cx} ${y - h}V${y - h - 5}`} stroke={I} strokeWidth="1.2" />
    <circle cx={cx} cy={y - h - 6} r="1.8" fill={tip} {...thin} />
  </g>
)
const Onion = ({ cx, y, r, c }: { cx: number; y: number; r: number; c: string }) => (
  <g>
    <path d={`M${cx - r * 0.7} ${y}Q${cx - r * 1.4} ${y - r * 1.2} ${cx} ${y - r * 2.3}Q${cx + r * 1.4} ${y - r * 1.2} ${cx + r * 0.7} ${y}Z`} fill={c} {...o} />
    <path d={`M${cx} ${y - r * 2.3}Q${cx + r * 1.4} ${y - r * 1.2} ${cx + r * 0.7} ${y}H${cx + r * 0.2}Q${cx + r * 0.7} ${y - r * 1.2} ${cx} ${y - r * 2.3}Z`} fill="#000" opacity="0.15" />
    <path d={`M${cx} ${y - r * 2.3}V${y - r * 2.3 - 4}`} stroke={I} strokeWidth="1.2" />
    <circle cx={cx} cy={y - r * 2.3 - 5} r="1.5" fill={GOLD} {...thin} />
  </g>
)
const Dome = ({ cx, y, r, c }: { cx: number; y: number; r: number; c: string }) => (
  <g>
    <rect x={cx - r * 0.8} y={y - 4} width={r * 1.6} height="4" fill={shade(c, 0.2)} {...thin} />
    <path d={`M${cx - r} ${y - 4}A${r} ${r * 0.9} 0 0 1 ${cx + r} ${y - 4}Z`} fill={c} {...o} />
    <path d={`M${cx} ${y - 4 - r * 0.9}V${y - 8 - r * 0.9}`} stroke={I} strokeWidth="1.2" />
    <circle cx={cx} cy={y - 9 - r * 0.9} r="1.5" fill={GOLD} {...thin} />
  </g>
)
const Flag = ({ x, y, c = '#b3262a' }: { x: number; y: number; c?: string }) => (
  <g>
    <path d={`M${x} ${y}V${y - 14}`} stroke={I} strokeWidth="1.2" />
    <path d={`M${x} ${y - 14}q5 -2 10 1q-5 3 -10 5z`} fill={c} {...thin} />
  </g>
)
const Smoke = ({ x, y }: { x: number; y: number }) => (
  <g fill="#fff" opacity="0.75">
    <circle cx={x} cy={y} r="2.5" />
    <circle cx={x + 3} cy={y - 5} r="3.2" />
    <circle cx={x + 1} cy={y - 11} r="3.8" />
  </g>
)
const Tree = ({ x, kind, s = 1 }: { x: number; kind: 'fir' | 'birch' | 'round'; s?: number }) =>
  kind === 'fir' ? (
    <g>
      <path d={`M${x} ${G - 26 * s}L${x + 8 * s} ${G - 8 * s}H${x + 3 * s}V${G}H${x - 3 * s}V${G - 8 * s}H${x - 8 * s}Z`} fill="#3f6b3a" {...thin} />
    </g>
  ) : kind === 'birch' ? (
    <g>
      <rect x={x - 1.2 * s} y={G - 18 * s} width={2.4 * s} height={18 * s} fill="#f4f1e8" {...thin} />
      <path d={`M${x - 1.2 * s} ${G - 12 * s}h1.4M${x} ${G - 6 * s}h1.2`} stroke={I} strokeWidth="0.8" />
      <ellipse cx={x} cy={G - 22 * s} rx={7 * s} ry={9 * s} fill="#8ab84a" {...thin} />
    </g>
  ) : (
    <g>
      <rect x={x - 1.4 * s} y={G - 10 * s} width={2.8 * s} height={10 * s} fill="#6a4a2a" {...thin} />
      <circle cx={x} cy={G - 15 * s} r={8 * s} fill="#5f9a3a" {...thin} />
      <circle cx={x - 3 * s} cy={G - 18 * s} r={2.5 * s} fill="#fff" opacity="0.2" />
    </g>
  )
const Fence = ({ x, w }: { x: number; w: number }) => (
  <g>
    <path d={`M${x} ${G - 5}H${x + w}`} stroke="#8a6a3a" strokeWidth="1.4" />
    {Array.from({ length: Math.floor(w / 4) + 1 }, (_, i) => (
      <path key={i} d={`M${x + i * 4} ${G}V${G - 8}l1 -1.5l1 1.5V${G}`} fill="#c8a070" {...thin} strokeWidth={0.7} />
    ))}
  </g>
)
const Bunting = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => {
  const n = 7
  return (
    <g>
      <path d={`M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 5} ${x2} ${y2}`} stroke={I} strokeWidth="0.7" fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n
        const x = x1 + (x2 - x1) * t
        const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 4
        return <path key={i} d={`M${x - 2} ${y}h4l-2 4z`} fill={['#b3262a', GOLD, '#2f6db3'][i % 3]} />
      })}
    </g>
  )
}
/** Row(s) of windows across a wall. */
const Windows = ({ x, w, y, rows, lit, arch, step = 10, trim }: { x: number; w: number; y: number; rows: number; lit: boolean; arch?: boolean; step?: number; trim?: string }) => {
  const n = Math.max(1, Math.floor((w - 4) / step))
  const pad = (w - n * step) / 2 + (step - 6) / 2
  return (
    <g>
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: n }, (_, i) => <Win key={`${r}-${i}`} x={x + pad + i * step} y={y + r * 15} lit={lit && (i + r) % 3 !== 1} arch={arch} trim={trim} />),
      )}
    </g>
  )
}
const Columns = ({ x, w, y, h, n }: { x: number; w: number; y: number; h: number; n: number }) => (
  <g>
    <rect x={x - 2} y={y - 3} width={w + 4} height="3" fill="#f4efe4" {...thin} />
    {Array.from({ length: n }, (_, i) => {
      const cx = x + (i + 0.5) * (w / n)
      return <rect key={i} x={cx - 1.8} y={y} width="3.6" height={h} fill="#f4efe4" {...thin} />
    })}
    <rect x={x - 3} y={y + h} width={w + 6} height="3" fill="#e4ddd0" {...thin} />
  </g>
)
const Pediment = ({ x, w, y, h = 9 }: { x: number; w: number; y: number; h?: number }) => (
  <g>
    <path d={`M${x - 3} ${y}L${x + w / 2} ${y - h}L${x + w + 3} ${y}Z`} fill="#f4efe4" {...o} strokeWidth={1.2} />
    <circle cx={x + w / 2} cy={y - h / 2 + 0.5} r="1.8" fill={GOLD} {...thin} />
  </g>
)
const Steps = ({ x, w }: { x: number; w: number }) => (
  <g>
    <rect x={x} y={G - 2} width={w} height="2" fill="#d8d0c0" {...thin} strokeWidth={0.7} />
    <rect x={x + 3} y={G - 4} width={w - 6} height="2" fill="#e4ddd0" {...thin} strokeWidth={0.7} />
  </g>
)

type Draw = (L: number, c: string, lit: boolean) => ReactNode

const HOUSE: Draw = (L, c, lit) => {
  const w = L >= 3 ? 50 : 40
  const x = 60 - w / 2
  const top = G - 24
  return (
    <g>
      {L >= 3 && <Fence x={6} w={22} />}
      {L >= 3 && <Tree x={104} kind="birch" s={1.1} />}
      {L >= 5 && (
        <g>
          <Wall x={x - 14} y={top - 10} w={14} h={34} c={shade(c, -0.1)} />
          <Onion cx={x - 7} y={top - 10} r={7} c="#3f7a4a" />
          <Win x={x - 10} y={top - 2} lit={lit} trim="#f4f1e8" />
        </g>
      )}
      {L >= 2 && (
        <g>
          <rect x={x + w - 14} y={top - 22} width="6" height="12" fill="#8a5a3a" {...o} />
          <Smoke x={x + w - 10} y={top - 26} />
        </g>
      )}
      <Wall x={x} y={top} w={w} h={24} c={c} />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${x} ${top + 4 + i * 4.5}H${x + w}`} stroke={I} strokeWidth="0.6" opacity="0.5" />)}
      {[x, x + w].map((ex) => <circle key={ex} cx={ex} cy={top + 6} r="1.2" fill={shade(c, -0.3)} />)}
      <Gable x={x} y={top} w={w} h={L >= 4 ? 30 : 20} c="#6a4a2a" />
      {L >= 4 && (
        <g>
          <path d={`M${60 - 7} ${top - 4}V${top - 13}L60 ${top - 19}L${60 + 7} ${top - 13}V${top - 4}Z`} fill={c} {...thin} />
          <Win x={57} y={top - 14} w={6} h={7} lit={lit} arch />
          <path d={`M${60 - 10} ${top - 4}h20`} stroke="#f4f1e8" strokeWidth="2" />
        </g>
      )}
      {L >= 5 && <path d={`M60 ${top - 30}q4 -6 8 -2q-2 2 -5 1z`} fill="#6a4a2a" {...thin} />}
      <Door x={x + 6} y={G - 14} h={14} />
      <Win x={x + w - 16} y={top + 7} w={8} h={9} lit={lit} trim={L >= 2 ? '#f4f1e8' : undefined} />
      {L >= 3 && <Win x={x + 20} y={top + 7} w={8} h={9} lit={lit} trim="#f4f1e8" />}
      {L >= 5 && <Flag x={60} y={top - 30} />}
    </g>
  )
}

const POST: Draw = (L, c, lit) => {
  if (L === 1)
    return (
      <g>
        <Wall x={44} y={G - 22} w={26} h={22} c={c} />
        <path d={`M41 ${G - 22}h32v-4h-32z`} fill={shade(c, -0.3)} {...o} />
        <Door x={50} y={G - 13} h={13} />
        <Win x={60} y={G - 17} lit={lit} />
        <rect x="80" y={G - 20} width="10" height="9" rx="2" fill={c} {...o} />
        <rect x="84" y={G - 11} width="2" height="11" fill={I} />
        <path d={`M82 ${G - 17}h6`} stroke="#fff" strokeWidth="1" />
      </g>
    )
  const floors = L >= 3 ? 2 : 1
  const w = L >= 4 ? 52 : 42
  const x = 60 - w / 2
  const top = G - floors * 16 - 4
  return (
    <g>
      {L >= 4 && [x - 16, x + w].map((wx) => (
        <g key={wx}>
          <Wall x={wx} y={G - 20} w={16} h={20} c={shade(c, 0.1)} />
          <Win x={wx + 5} y={G - 15} lit={lit} />
          <path d={`M${wx - 1} ${G - 20}h18`} stroke={I} strokeWidth="2" />
        </g>
      ))}
      {L >= 5 && (
        <g>
          <Wall x={53} y={top - 22} w={14} h={22} c={c} />
          <circle cx="60" cy={top - 13} r="4.5" fill="#fbf7ee" {...thin} />
          <path d={`M60 ${top - 13}v-3M60 ${top - 13}h2.5`} stroke={I} strokeWidth="0.8" />
          <Tent cx={60} y={top - 22} w={18} h={14} c="#3f5a8a" />
        </g>
      )}
      <Wall x={x} y={top} w={w} h={G - top} c={c} />
      <path d={`M${x - 3} ${top}H${x + w + 3}L${x + w} ${top - 7}H${x}Z`} fill={shade(c, -0.35)} {...o} />
      <Windows x={x} w={w} y={top + 5} rows={floors} lit={lit} />
      <rect x={52} y={G - 16} width="16" height="16" fill={c} />
      <Door x={55} y={G - 14} w={10} h={14} />
      <g transform={`translate(54 ${top - (L >= 5 ? 0 : 14)})`}>
        {L < 5 && <rect x="-1" y="0" width="14" height="10" rx="1" fill="#fbf7ee" {...thin} />}
        {L < 5 && <path d="M0 1l6 5l6 -5" fill="none" stroke="#b3262a" strokeWidth="1.2" />}
      </g>
      {L >= 3 && <path d={`M${x + 4} ${top + 20}q3 -3 7 -1v3q-4 -2 -7 1z`} fill={GOLD} {...thin} />}
    </g>
  )
}

const MARKET: Draw = (L, c, lit) => {
  const stall = (x: number, color: string, goods: string) => (
    <g key={x}>
      <rect x={x + 1} y={G - 16} width="2" height="16" fill="#6a4a2a" />
      <rect x={x + 19} y={G - 16} width="2" height="16" fill="#6a4a2a" />
      <rect x={x} y={G - 8} width="22" height="8" fill="#a8743a" {...o} strokeWidth={1.2} />
      {[4, 9, 14, 18].map((d, i) => <circle key={d} cx={x + d} cy={G - 10} r="2.4" fill={i % 2 ? goods : shade(goods, 0.25)} {...thin} strokeWidth={0.7} />)}
      <path d={`M${x - 2} ${G - 16}L${x + 2} ${G - 24}H${x + 20}L${x + 24} ${G - 16}Z`} fill="#fbf7ee" {...o} strokeWidth={1.2} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${x + 3 + i * 6} ${G - 24}L${x + i * 8 - 1} ${G - 16}h4l${3 - i} -8z`} fill={color} />)}
      <path d={`M${x - 2} ${G - 16}q3 3 6.5 0t6.5 0t6.5 0t6.5 0`} fill="none" stroke={I} strokeWidth="1" />
    </g>
  )
  if (L <= 3)
    return (
      <g>
        {L >= 3 && <Tree x={12} kind="round" />}
        {stall(L === 1 ? 49 : L === 2 ? 34 : 22, c, '#d8402a')}
        {L >= 2 && stall(L === 2 ? 64 : 49, '#3f7a4a', '#f0b030')}
        {L >= 3 && stall(76, '#2f6db3', '#7ab040')}
      </g>
    )
  const w = 70
  const x = 25
  return (
    <g>
      {L >= 5 && <Bunting x1={6} y1={G - 36} x2={114} y2={G - 36} />}
      <Wall x={x} y={G - 24} w={w} h={24} c={c} />
      <path d={`M${x - 4} ${G - 24}Q60 ${G - 46} ${x + w + 4} ${G - 24}Z`} fill="#8c3b2b" {...o} />
      <path d={`M${x + 8} ${G - 28}Q60 ${G - 42} ${x + w - 8} ${G - 28}`} stroke="#fff" strokeWidth="1" opacity="0.4" fill="none" />
      {[x + 6, x + 22, x + 42, x + 58].map((ax) => <Win key={ax} x={ax} y={G - 19} w={6} h={11} lit={lit} arch />)}
      <path d={`M52 ${G}V${G - 12}A8 8 0 0 1 68 ${G - 12}V${G}Z`} fill="#4a3220" {...o} />
      <path d={`M48 ${G - 13}L52 ${G - 18}H68L72 ${G - 13}Z`} fill="#fbf7ee" {...thin} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${54 + i * 5} ${G - 18}l-2 5h3l2 -5z`} fill="#b3262a" />)}
      {L >= 5 && <Tent cx={60} y={G - 38} w={14} h={18} c="#3f7a4a" />}
      {L >= 5 && <Wall x={54} y={G - 38} w={12} h={6} c={c} />}
      {[10, 104].map((sx) => (
        <g key={sx}>
          <rect x={sx - 6} y={G - 6} width="12" height="6" fill="#c8a070" {...thin} />
          {[-3, 0, 3].map((d) => <circle key={d} cx={sx + d} cy={G - 7.5} r="2" fill={sx < 50 ? '#d8402a' : '#f0b030'} {...thin} strokeWidth={0.6} />)}
        </g>
      ))}
    </g>
  )
}

const SCHOOL: Draw = (L, c, lit) => {
  const floors = L >= 3 ? 2 : 1
  const w = L >= 2 ? 50 : 36
  const x = 60 - w / 2
  const top = G - floors * 16 - 4
  return (
    <g>
      {L >= 5 && [x - 18, x + w].map((wx) => (
        <g key={wx}>
          <Wall x={wx} y={G - 26} w={18} h={26} c={shade(c, 0.08)} />
          <Windows x={wx} w={18} y={G - 21} rows={2} lit={lit} step={9} />
          <path d={`M${wx - 1} ${G - 26}h20l-2 -4h-16z`} fill={shade(c, -0.35)} {...thin} />
        </g>
      ))}
      <Wall x={x} y={top} w={w} h={G - top} c={c} />
      {Array.from({ length: Math.floor((G - top) / 4) }, (_, i) => (
        <path key={i} d={`M${x} ${top + 3 + i * 4}H${x + w}`} stroke="#fff" strokeWidth="0.4" opacity="0.25" />
      ))}
      <Gable x={x} y={top} w={w} h={12} c="#5a5a62" />
      <Windows x={x} w={w} y={top + 5} rows={floors} lit={lit} step={11} />
      <Door x={56} y={G - 13} h={13} />
      <path d={`M54 ${G - 14}h12`} stroke="#f4f1e8" strokeWidth="2" />
      {L >= 4 ? (
        <g>
          <circle cx="60" cy={top - 5} r="3.6" fill="#fbf7ee" {...thin} />
          <path d={`M60 ${top - 5}v-2.4M60 ${top - 5}h2`} stroke={I} strokeWidth="0.7" />
        </g>
      ) : null}
      <g>
        <path d={`M56 ${top - 12}V${top - 20}H64V${top - 12}`} fill="none" stroke={I} strokeWidth="1.2" />
        <path d={`M55 ${top - 20}L60 ${top - 25}L65 ${top - 20}Z`} fill="#5a5a62" {...thin} />
        <path d={`M58 ${top - 13}q2 -6 4 0z`} fill={GOLD} {...thin} />
      </g>
      {L >= 5 && <Flag x={x + w - 4} y={top - 2} />}
      {L >= 3 && <Tree x={10} kind="round" />}
      {L >= 2 && <Tree x={110} kind="birch" />}
    </g>
  )
}

const LIBRARY: Draw = (L, c, lit) => {
  if (L === 1)
    return (
      <g>
        <Wall x={46} y={G - 26} w={28} h={26} c={c} />
        <path d={`M43 ${G - 26}h34l-4 -6h-26z`} fill={shade(c, -0.35)} {...o} />
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3, 4].map((i) => <rect key={`${r}${i}`} x={49 + i * 4.6} y={G - 22 + r * 7} width="3.4" height="6" fill={['#b3262a', '#2f6db3', GOLD, '#3f7a4a', '#f4f1e8'][(i + r) % 5]} {...thin} strokeWidth={0.5} />),
        )}
      </g>
    )
  const w = L >= 5 ? 56 : 46
  const x = 60 - w / 2
  const top = G - 30
  const cols = L >= 3 ? 4 : 2
  return (
    <g>
      {L >= 5 && [x - 16, x + w].map((wx) => (
        <g key={wx}>
          <Wall x={wx} y={G - 22} w={16} h={22} c={shade(c, 0.1)} />
          <Win x={wx + 5} y={G - 17} h={10} lit={lit} arch />
        </g>
      ))}
      {L >= 4 && <Dome cx={60} y={top - 8} r={14} c="#4f8f8a" />}
      <Wall x={x} y={top} w={w} h={30} c={c} />
      <Windows x={x} w={w} y={top + 6} rows={1} lit={lit} arch step={12} />
      <Columns x={60 - (cols * 6)} w={cols * 12} y={G - 24} h={20} n={cols} />
      <Door x={56} y={G - 14} h={13} c="#3a2a4a" />
      <Pediment x={60 - cols * 6 - 2} w={cols * 12 + 4} y={G - 27} />
      <path d={`M${x - 2} ${top}h${w + 4}v-3h${-w - 4}z`} fill={shade(c, -0.35)} {...thin} />
      <Steps x={60 - cols * 6 - 6} w={cols * 12 + 12} />
      {L >= 5 && [x - 4, x + w + 4].map((sx) => (
        <g key={sx}>
          <rect x={sx - 3} y={G - 6} width="6" height="6" fill="#e4ddd0" {...thin} />
          <path d={`M${sx} ${G - 6}l-3 -4q3 -4 6 0z`} fill="#9a9a9a" {...thin} />
        </g>
      ))}
    </g>
  )
}

const THEATRE: Draw = (L, c, lit) => {
  if (L === 1)
    return (
      <g>
        <rect x="40" y={G - 30} width="40" height="30" fill="#c8a070" {...o} />
        <path d={`M40 ${G - 30}h40l4 -6h-48z`} fill={c} {...o} />
        <rect x="44" y={G - 26} width="32" height="16" fill="#2a1a2a" {...thin} />
        <path d={`M44 ${G - 26}q6 10 0 16zM76 ${G - 26}q-6 10 0 16z`} fill="#b3262a" {...thin} />
        <circle cx="60" cy={G - 17} r="3" fill="#f0c9a8" {...thin} />
        <path d={`M57 ${G - 20}l3 -4l3 4z`} fill="#b3262a" {...thin} />
        <Flag x={60} y={G - 36} c={GOLD} />
      </g>
    )
  const w = L >= 4 ? 60 : 48
  const x = 60 - w / 2
  const top = G - 34
  const cols = L >= 3 ? 6 : 4
  return (
    <g>
      {L >= 5 && <Dome cx={60} y={top - 2} r={18} c="#4f8f8a" />}
      <Wall x={x} y={top} w={w} h={34} c={c} />
      <path d={`M${x - 2} ${top}h${w + 4}v-3h${-w - 4}z`} fill={shade(c, -0.35)} {...thin} />
      {L >= 4 && <Windows x={x} w={w} y={top + 5} rows={1} lit={lit} arch step={10} />}
      <Columns x={60 - cols * 4.5} w={cols * 9} y={G - 22} h={18} n={cols} />
      <Pediment x={60 - cols * 4.5 - 2} w={cols * 9 + 4} y={G - 25} h={8} />
      <Door x={56} y={G - 14} h={13} c="#5a1a2a" />
      <Steps x={60 - cols * 4.5 - 4} w={cols * 9 + 8} />
      {L >= 3 && (
        <g transform={`translate(60 ${top + (L >= 4 ? -8 : 8)})`}>
          <path d="M-9 -4q4 -2 8 0v4q-4 5 -8 0z" fill="#fbf7ee" {...thin} />
          <path d="M1 -3q4 -2 8 0v4q-4 5 -8 0z" fill={GOLD} {...thin} />
          <path d="M-7 -1h1.5M-3.5 -1h1.5M3 0h1.5M6.5 0h1.5" stroke={I} strokeWidth="1" />
          <path d="M-7 2q2 1 4 0M3 3q2 -1 4 0" stroke={I} strokeWidth="0.7" fill="none" />
        </g>
      )}
      {L >= 5 && (
        <g>
          <Flag x={x + 2} y={top - 3} c={GOLD} />
          <Flag x={x + w - 2} y={top - 3} c={GOLD} />
          {[x - 6, x + w + 6].map((lx) => (
            <g key={lx}>
              <path d={`M${lx} ${G}V${G - 18}`} stroke={I} strokeWidth="1.2" />
              <circle cx={lx} cy={G - 19} r="2.4" fill={LIT} {...thin} />
            </g>
          ))}
        </g>
      )}
    </g>
  )
}

const STATION: Draw = (L, c, lit) => {
  const train = (x: number, cars: number) => (
    <g>
      {Array.from({ length: cars }, (_, i) => (
        <g key={i}>
          <rect x={x + 26 + i * 22} y={G - 13} width="20" height="10" rx="1.5" fill="#3f7a4a" {...thin} />
          {[3, 9, 15].map((d) => <rect key={d} x={x + 26 + i * 22 + d} y={G - 11} width="3" height="3" fill={LIT} />)}
        </g>
      ))}
      <rect x={x} y={G - 14} width="20" height="11" fill="#2a2a32" {...thin} />
      <rect x={x + 12} y={G - 20} width="9" height="8" fill="#b3262a" {...thin} />
      <rect x={x + 2} y={G - 20} width="4" height="7" fill="#2a2a32" {...thin} />
      <path d={`M${x - 3} ${G - 4}l3 -6v6z`} fill="#8a8f98" {...thin} />
      {[x + 4, x + 14].map((wx) => <circle key={wx} cx={wx} cy={G - 3} r="3" fill="#5a5a62" {...thin} />)}
      <Smoke x={x + 4} y={G - 24} />
    </g>
  )
  const platform = <rect x="4" y={G - 3} width="112" height="3" fill="#a89a88" {...thin} />
  if (L === 1)
    return (
      <g>
        {platform}
        <path d={`M30 ${G - 3}V${G - 24}`} stroke={I} strokeWidth="1.6" />
        <rect x="22" y={G - 30} width="22" height="8" rx="1" fill="#fbf7ee" {...thin} />
        <path d={`M26 ${G - 26}h14`} stroke={c} strokeWidth="2" />
        <rect x="56" y={G - 9} width="24" height="2" fill="#8a5a3a" {...thin} />
        <path d={`M58 ${G - 7}v4M78 ${G - 7}v4M56 ${G - 9}v-5h24v5`} stroke={I} strokeWidth="1" fill="none" />
        <path d={`M96 ${G - 3}V${G - 20}`} stroke={I} strokeWidth="1.4" />
        <circle cx="96" cy={G - 22} r="2.6" fill={LIT} {...thin} />
      </g>
    )
  const w = L >= 5 ? 64 : 44
  const x = 60 - w / 2
  return (
    <g>
      <Wall x={x} y={G - 24} w={w} h={24} c={c} />
      <path d={`M${x - 3} ${G - 24}L${x + 4} ${G - 32}H${x + w - 4}L${x + w + 3} ${G - 24}Z`} fill="#8c3b2b" {...o} />
      <Windows x={x} w={w} y={G - 19} rows={1} lit={lit} arch step={10} />
      {L >= 3 && (
        <g>
          <Wall x={53} y={G - 46} w={14} h={22} c={shade(c, 0.1)} />
          <circle cx="60" cy={G - 38} r="4.5" fill="#fbf7ee" {...thin} />
          <path d={`M60 ${G - 38}v-3M60 ${G - 38}l2 1.5`} stroke={I} strokeWidth="0.8" />
          <Tent cx={60} y={G - 46} w={18} h={12} c="#8c3b2b" />
        </g>
      )}
      {L >= 5 &&
        [x + 4, x + w - 4].map((tx) => (
          <g key={tx}>
            <Wall x={tx - 5} y={G - 36} w={10} h={12} c={shade(c, 0.1)} />
            <Tent cx={tx} y={G - 36} w={13} h={10} c="#8c3b2b" />
          </g>
        ))}
      <Door x={56} y={G - 13} h={13} />
      {platform}
      {L >= 4 && <g transform={`translate(0 ${12})`}>{train(L >= 5 ? -4 : 30, L >= 5 ? 4 : 2)}</g>}
    </g>
  )
}

const STADIUM: Draw = (L, c, lit) => {
  const field = (
    <g>
      <ellipse cx="60" cy={G - 4} rx="44" ry="8" fill="#5f9a3a" {...o} />
      <path d={`M60 ${G - 12}V${G + 4}`} stroke="#fff" strokeWidth="1" opacity="0.8" />
      <ellipse cx="60" cy={G - 4} rx="7" ry="2.5" fill="none" stroke="#fff" strokeWidth="1" opacity="0.8" />
    </g>
  )
  const goals = (
    <g stroke="#fff" strokeWidth="1.4" fill="none">
      <path d={`M22 ${G - 2}V${G - 10}H30V${G - 2}M90 ${G - 2}V${G - 10}H98V${G - 2}`} />
    </g>
  )
  if (L <= 2)
    return (
      <g>
        {L === 2 &&
          [16, 82].map((bx) => (
            <g key={bx}>
              {[0, 1, 2].map((r) => <rect key={r} x={bx + r * 2} y={G - 14 - r * 5} width={22 - r * 4} height="5" fill={r % 2 ? c : shade(c, 0.2)} {...thin} />)}
            </g>
          ))}
        {field}
        {goals}
      </g>
    )
  return (
    <g>
      <path d={`M8 ${G - 2}Q8 ${G - 30} 60 ${G - 32}Q112 ${G - 30} 112 ${G - 2}Z`} fill={c} {...o} />
      {[0, 1, 2, 3].map((r) => (
        <path key={r} d={`M${12 + r * 3} ${G - 4 - r * 6}Q60 ${G - 30 + r * 2} ${108 - r * 3} ${G - 4 - r * 6}`} stroke={shade(c, 0.35)} strokeWidth="1.2" fill="none" />
      ))}
      {Array.from({ length: 18 }, (_, i) => (
        <circle key={i} cx={16 + i * 5} cy={G - 18 - Math.sin((i / 17) * Math.PI) * 8 + (i % 3)} r="1.1" fill={['#b3262a', GOLD, '#fbf7ee', '#2f6db3'][i % 4]} />
      ))}
      {field}
      {goals}
      {L >= 4 &&
        [10, 110].map((fx) => (
          <g key={fx}>
            <path d={`M${fx} ${G}V${G - 44}`} stroke={I} strokeWidth="1.6" />
            <rect x={fx - 5} y={G - 50} width="10" height="6" fill={lit ? LIT : '#e8e4dc'} {...thin} />
            {lit && <path d={`M${fx - 5} ${G - 44}L${60} ${G - 6}L${fx + 5} ${G - 44}Z`} fill={LIT} opacity="0.18" />}
          </g>
        ))}
      {L >= 5 && (
        <g>
          <Flag x={36} y={G - 30} c="#b3262a" />
          <Flag x={60} y={G - 32} c={GOLD} />
          <Flag x={84} y={G - 30} c="#2f6db3" />
          <path d={`M55 ${G - 54}h10q0 8 -5 9q-5 -1 -5 -9zM58 ${G - 45}h4v4h3v2h-10v-2h3z`} fill={GOLD} {...thin} />
        </g>
      )}
    </g>
  )
}

const FORTRESS: Draw = (L, c) => {
  if (L <= 2)
    return (
      <g>
        {Array.from({ length: 22 }, (_, i) => (
          <path key={i} d={`M${10 + i * 4.6} ${G}V${G - 18 - (i % 2)}l2.3 -3l2.3 3V${G}Z`} fill="#a87a4a" {...thin} strokeWidth={0.8} />
        ))}
        <path d={`M10 ${G - 8}H112`} stroke="#6a4a2a" strokeWidth="1.4" />
        <rect x="52" y={G - 14} width="16" height="14" fill="#5a3a1f" {...thin} />
        {L === 2 && (
          <g>
            <path d={`M84 ${G}V${G - 30}M100 ${G}V${G - 30}M84 ${G - 14}L100 ${G - 26}M100 ${G - 14}L84 ${G - 26}`} stroke="#6a4a2a" strokeWidth="2" />
            <rect x="80" y={G - 40} width="24" height="10" fill="#a87a4a" {...o} />
            <Tent cx={92} y={G - 40} w={30} h={14} c="#6a4a2a" />
          </g>
        )}
      </g>
    )
  const stone = L >= 5 ? '#b3402e' : c
  const crenel = (x: number, w: number, y: number) =>
    Array.from({ length: Math.floor(w / 5) }, (_, i) => <path key={i} d={`M${x + i * 5 + 0.5} ${y}v-4l2 1.5l2 -1.5v4z`} fill={stone} {...thin} strokeWidth={0.7} />)
  const tower = (cx: number, h: number, w: number, roof: string) => (
    <g>
      <Wall x={cx - w / 2} y={G - h} w={w} h={h} c={stone} />
      <Win x={cx - 2} y={G - h + 6} w={4} h={6} lit={false} arch />
      <Tent cx={cx} y={G - h} w={w + 4} h={w * 1.3} c={roof} />
    </g>
  )
  return (
    <g>
      <Wall x={10} y={G - 18} w={100} h={18} c={stone} />
      {crenel(10, 100, G - 18)}
      {Array.from({ length: 5 }, (_, r) => <path key={r} d={`M10 ${G - 15 + r * 3.5}H110`} stroke="#000" strokeWidth="0.4" opacity="0.25" />)}
      {L >= 4 && tower(14, 30, 12, '#3f7a4a')}
      {L >= 4 && tower(106, 30, 12, '#3f7a4a')}
      {tower(60, L >= 5 ? 46 : 34, 16, L >= 5 ? '#3f7a4a' : '#5a5a62')}
      <path d={`M54 ${G}V${G - 8}A6 6 0 0 1 66 ${G - 8}V${G}Z`} fill="#3a2a1a" {...o} />
      {L >= 5 && (
        <g>
          <circle cx="60" cy={G - 30} r="4.5" fill="#fbf7ee" {...thin} />
          <path d={`M60 ${G - 30}v-3M60 ${G - 30}l2 1`} stroke={I} strokeWidth="0.8" />
          <Flag x={14} y={G - 52} />
          <Flag x={106} y={G - 52} />
        </g>
      )}
    </g>
  )
}

const MUSEUM: Draw = (L, c, lit) => {
  if (L === 1)
    return (
      <g>
        <path d={`M50 ${G}L58 ${G - 30}M70 ${G}L62 ${G - 30}M60 ${G - 30}V${G}`} stroke="#6a4a2a" strokeWidth="1.6" />
        <rect x="44" y={G - 34} width="32" height="22" fill={GOLD} {...o} />
        <rect x="47" y={G - 31} width="26" height="16" fill="#cfe7f2" {...thin} />
        <path d={`M47 ${G - 15}L56 ${G - 24}L62 ${G - 19}L66 ${G - 22}L73 ${G - 15}Z`} fill="#5f9a3a" />
        <circle cx="67" cy={G - 27} r="2.2" fill="#f6d77a" />
      </g>
    )
  const w = L >= 4 ? 62 : 48
  const x = 60 - w / 2
  const top = G - 30
  const cols = L >= 3 ? 6 : 4
  return (
    <g>
      {L >= 4 && <Dome cx={60} y={top - 10} r={L >= 5 ? 16 : 12} c={L >= 5 ? GOLD : '#4f8f8a'} />}
      <Wall x={x} y={top} w={w} h={30} c={c} />
      <path d={`M${x - 2} ${top}h${w + 4}v-3h${-w - 4}z`} fill={shade(c, -0.35)} {...thin} />
      <Columns x={60 - cols * 4.5} w={cols * 9} y={G - 24} h={20} n={cols} />
      <Pediment x={60 - cols * 4.5 - 2} w={cols * 9 + 4} y={G - 27} h={10} />
      {[x + 3, x + w - 9].map((wx) => <Win key={wx} x={wx} y={top + 8} h={12} lit={lit} arch />)}
      <Door x={56} y={G - 14} h={13} c="#3a2a1a" />
      <Steps x={60 - cols * 4.5 - 4} w={cols * 9 + 8} />
      {L >= 5 && (
        <g>
          {[x + 8, x + w - 8].map((bx) => (
            <g key={bx}>
              <path d={`M${bx} ${top - 3}V${top - 16}`} stroke={I} strokeWidth="1" />
              <path d={`M${bx - 4} ${top - 16}h8v12l-4 -3l-4 3z`} fill="#b3262a" {...thin} />
            </g>
          ))}
          {[x - 6, x + w + 6].map((sx) => (
            <g key={sx}>
              <rect x={sx - 4} y={G - 8} width="8" height="8" fill="#e4ddd0" {...thin} />
              <circle cx={sx} cy={G - 12} r="3.5" fill="#b8b0a2" {...thin} />
            </g>
          ))}
        </g>
      )}
    </g>
  )
}

const DRAW: Record<string, Draw> = {
  house: HOUSE, post: POST, market: MARKET, school: SCHOOL, library: LIBRARY,
  theatre: THEATRE, station: STATION, stadium: STADIUM, fortress: FORTRESS, museum: MUSEUM,
}

/** Just the building (no sky or ground), for placing in a scene. */
export function BuildingShape({ id, color, level }: { id: string; color: string; level: number }) {
  const draw = DRAW[id] ?? HOUSE
  if (level === 0)
    return (
      <g>
        <g opacity="0.22" style={{ filter: 'grayscale(1)' }}>
          {draw(1, color, false)}
        </g>
        <rect x="14" y={G - 2} width="92" height="3" fill="#9b8a6a" />
        {[18, 102].map((x) => <path key={x} d={`M${x} ${G}V${G - 10}`} stroke="#8b6f47" strokeWidth="2" />)}
        <path d={`M18 ${G - 8}H102`} stroke="#c8a24a" strokeWidth="1" strokeDasharray="3 2" />
        <path d={`M86 ${G}V${G - 22}`} stroke="#6a4a2a" strokeWidth="2" />
        <rect x="76" y={G - 32} width="20" height="12" rx="1.5" fill="#f2e6c9" {...o} strokeWidth={1.2} />
        <text x="86" y={G - 23} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#8b6f47">
          ?
        </text>
      </g>
    )
  return <g>{draw(level, color, level >= 2)}</g>
}

/** A building on its own little plot of sky and grass. */
export function BuildingArt({ id, color, level, className = 'h-24 w-full' }: { id: string; color: string; level: number; className?: string }) {
  const gold = level >= 5
  return (
    <svg viewBox="0 0 120 96" className={className} aria-hidden="true">
      <rect x="1" y="1" width="118" height="94" rx="8" fill={level === 0 ? '#e6ddca' : gold ? '#fbe9b8' : '#d6ecf5'} />
      {level > 0 && <circle cx="100" cy="18" r="7" fill={gold ? '#fff3c0' : '#fff8dc'} opacity="0.9" />}
      {level > 0 && (
        <g fill="#fff" opacity="0.8">
          <ellipse cx="26" cy="20" rx="10" ry="3.5" />
          <ellipse cx="32" cy="17" rx="6" ry="3.5" />
        </g>
      )}
      <path d={`M1 ${G}H119V87a8 8 0 0 1 -8 8H9a8 8 0 0 1 -8 -8Z`} fill={level === 0 ? '#c9b892' : '#8fba5e'} />
      <path d={`M1 ${G}H119`} stroke="#5f8a3a" strokeWidth="1" opacity={level === 0 ? 0 : 0.6} />
      <BuildingShape id={id} color={color} level={level} />
    </svg>
  )
}

/** The whole town in one landscape: river, hills and a road, with every building at its level. */
export function TownScene({ buildings }: { buildings: { id: string; color: string; level: number }[] }) {
  const total = buildings.reduce((a, b) => a + b.level, 0)
  const back = buildings.slice(0, 5)
  const front = buildings.slice(5)
  const dusk = total >= 42
  return (
    <svg viewBox="0 0 400 170" className="w-full rounded-xl" role="img" aria-label={`Your town: ${buildings.filter((b) => b.level > 0).length} of ${buildings.length} buildings built`}>
      <defs>
        <linearGradient id="town-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dusk ? '#f6c98a' : '#bfe0f0'} />
          <stop offset="1" stopColor={dusk ? '#fbe9c8' : '#eef7fb'} />
        </linearGradient>
      </defs>
      <rect width="400" height="170" fill="url(#town-sky)" />
      <circle cx="340" cy="32" r="14" fill="#fff6c8" />
      <g fill="#fff" opacity="0.85">
        <ellipse cx="70" cy="28" rx="22" ry="6" />
        <ellipse cx="82" cy="23" rx="12" ry="6" />
        <ellipse cx="230" cy="20" rx="16" ry="5" />
      </g>
      <path d="M0 78Q60 50 130 66T260 60T400 70V170H0Z" fill="#a8cf86" />
      <path d="M0 78Q60 50 130 66T260 60T400 70" fill="none" stroke="#7faa5a" strokeWidth="1.5" />
      {[[20, 72], [44, 66], [360, 66], [384, 70], [300, 62]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y! - 16}l6 12h-3v4h-6v-4h-3z`} fill="#4f7f45" />
      ))}
      <path d="M0 140Q100 124 200 136T400 128V170H0Z" fill="#7fb0d0" />
      <path d="M20 146q20 -4 40 0M140 142q20 -4 40 0M260 140q20 -4 40 0" stroke="#fff" strokeWidth="1.5" opacity="0.6" fill="none" />
      <path d="M176 170Q190 120 200 100Q206 90 230 84" stroke="#e8d6a8" strokeWidth="9" fill="none" />
      <path d="M172 134h36l-2 6h-32z" fill="#8a5a3a" stroke={I} strokeWidth="1" />
      {back.map((b, i) => (
        <svg key={b.id} x={8 + i * 78} y={14} width="74" height="60" viewBox="0 0 120 96" overflow="visible">
          <BuildingShape id={b.id} color={b.color} level={b.level} />
        </svg>
      ))}
      {front.map((b, i) => (
        <svg key={b.id} x={-2 + i * 82} y={62} width="86" height="70" viewBox="0 0 120 96" overflow="visible">
          <BuildingShape id={b.id} color={b.color} level={b.level} />
        </svg>
      ))}
      {total >= 20 && <Bunting x1={10} y1={118} x2={390} y2={118} />}
    </svg>
  )
}

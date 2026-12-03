// Boss props (things held, worn or floating around) and the non-human figures: animals, dragons and objects.
import type { ReactNode } from 'react'
import { Ball, Body, dk, Eyes, flake, Hat, INK, lt, Mouth, Nose, O, sparkle, star, thin, type EyeStyle, type H, type HatStyle, type MouthStyle, type Outfit } from './bossParts'

const Fist = ({ x, y, c }: { x: number; y: number; c: string }) => (
  <g>
    <ellipse cx={x} cy={y} rx="7.5" ry="7" fill={c} {...O} strokeWidth={2} />
    <path d={`M${x - 6} ${y - 1.5}h6M${x - 6} ${y + 2.5}h6`} stroke={INK} strokeWidth="1.1" opacity="0.55" />
  </g>
)
/** A stick with an ink outline. */
const Stick = ({ d, c, w = 6 }: { d: string; c: string; w?: number }) => (
  <g strokeLinecap="round" fill="none">
    <path d={d} stroke={INK} strokeWidth={w + 4} />
    <path d={d} stroke={c} strokeWidth={w} />
  </g>
)

export type Prop =
  | 'staff' | 'staffOrb' | 'staffStar' | 'mace' | 'cane' | 'broom' | 'venik' | 'mortar' | 'sword' | 'sabre' | 'egg' | 'whip'
  | 'lamp' | 'propeller' | 'coins' | 'chest' | 'candle' | 'book' | 'quill' | 'papers' | 'stamp' | 'card' | 'lyre' | 'sickle'
  | 'spindle' | 'rat' | 'handbag' | 'hammer' | 'cannonball' | 'axe' | 'chain' | 'primus' | 'bow' | 'tubes' | 'lizard'
  | 'speech' | 'notes' | 'flakes' | 'steam' | 'wingsBat' | 'wingsDark' | 'wingsDragon' | 'abacus' | 'torch' | 'gems'
  | 'tail' | 'bubbles' | 'leaves' | 'stars' | 'pearls' | 'medal' | 'cauldron' | 'fire'

interface PropCtx {
  skin: string
  glow: string
}

const WOOD = '#7a5230'
const GOLD = '#e8c34a'

/** Parts drawn behind the figure. */
export function PropBack({ p, ctx }: { p: Prop; ctx: PropCtx }): ReactNode {
  switch (p) {
    case 'staff':
      return (
        <g>
          <Stick d="M129 46L131 160" c={WOOD} />
          <Ball cx={128} cy={42} rx={7} ry={7} c={WOOD} />
        </g>
      )
    case 'staffOrb':
      return (
        <g>
          <Stick d="M128 52L131 160" c="#4a3a5a" />
          <path d="M119 50Q128 42 137 50" stroke={GOLD} strokeWidth="3" fill="none" />
          <circle cx="128" cy="40" r="17" fill={ctx.glow} opacity="0.3" />
          <Ball cx={128} cy={40} rx={9} ry={9} c={ctx.glow} />
        </g>
      )
    case 'staffStar':
      return (
        <g>
          <Stick d="M128 50L131 160" c="#dfe8f0" />
          <circle cx="128" cy="42" r="15" fill="#fff" opacity="0.35" />
          <path d={star(128, 42, 12)} fill="#e8f6ff" {...O} strokeWidth={2} />
        </g>
      )
    case 'mace':
      return (
        <g>
          <Stick d="M128 74L130 150" c={WOOD} />
          <Ball cx={128} cy={66} rx={10} ry={11} c={GOLD} />
          {[-1, 1].map((s) => <path key={s} d={`M${128 + s * 9} ${66}l${s * 6} -4v8z`} fill={GOLD} {...thin} />)}
          <path d="M128 55l-4 -6h8z" fill={GOLD} {...thin} />
        </g>
      )
    case 'cane':
      return (
        <g>
          <Stick d="M126 96L128 160" c="#141418" w={4} />
          <circle cx="126" cy="90" r="7" fill="#d8dde4" {...O} strokeWidth={2} />
          <circle cx="120" cy="86" r="3.6" fill="#d8dde4" {...thin} />
          <circle cx="132" cy="86" r="3.6" fill="#d8dde4" {...thin} />
          <circle cx="124" cy="90" r="1" fill={INK} />
          <circle cx="128" cy="90" r="1" fill={INK} />
        </g>
      )
    case 'broom':
      return (
        <g>
          <Stick d="M133 14L131 122" c={WOOD} w={5} />
          <path d="M126 114Q131 110 136 114L150 160H112Z" fill="#d8b25a" {...O} />
          <path d="M120 140L118 160M128 132L126 160M136 132L138 160M142 140L146 160" stroke="#8a6a2a" strokeWidth="1.4" />
          <path d="M124 122h14" stroke="#8e1c1c" strokeWidth="3" />
        </g>
      )
    case 'venik':
      return (
        <g>
          <Stick d="M118 140L130 80" c="#8a6a3a" w={5} />
          {[[132, 60, 0], [124, 66, -30], [140, 68, 30], [130, 74, 10], [136, 52, 20], [122, 54, -20], [144, 58, 40]].map(([x, y, r]) => (
            <ellipse key={`${x}${y}`} cx={x} cy={y} rx="5" ry="8" transform={`rotate(${r} ${x} ${y})`} fill="#5f9a3a" {...thin} strokeWidth={1.2} />
          ))}
        </g>
      )
    case 'wingsBat':
      return (
        <g>
          {[-1, 1].map((s) => (
            <path
              key={s}
              d={`M${80 + s * 30} 112L${80 + s * 50} 50L${80 + s * 60} 66L${80 + s * 72} 48L${80 + s * 74} 70L${80 + s * 86} 66L${80 + s * 70} 110Q${80 + s * 60} 100 ${80 + s * 54} 116Q${80 + s * 46} 108 ${80 + s * 30} 120Z`}
              fill="#2a2030"
              {...O}
            />
          ))}
          {[-1, 1].map((s) => <path key={s} d={`M${80 + s * 50} 50L${80 + s * 52} 112M${80 + s * 72} 48L${80 + s * 62} 104`} stroke="#4a3a50" strokeWidth="1.6" />)}
        </g>
      )
    case 'wingsDark':
      return (
        <g>
          {[-1, 1].map((s) => (
            <g key={s}>
              <path d={`M${80 + s * 26} 116Q${80 + s * 40} 40 ${80 + s * 82} 20Q${80 + s * 74} 60 ${80 + s * 84} 70Q${80 + s * 66} 80 ${80 + s * 80} 104Q${80 + s * 60} 104 ${80 + s * 66} 130Q${80 + s * 46} 120 ${80 + s * 30} 134Z`} fill="#3a2850" {...O} />
              {[0, 1, 2, 3].map((i) => (
                <path key={i} d={`M${80 + s * (36 + i * 4)} ${110 - i * 8}Q${80 + s * (52 + i * 6)} ${86 - i * 14} ${80 + s * (70 + i * 3)} ${74 - i * 14}`} stroke="#8a7ab0" strokeWidth="1.5" fill="none" />
              ))}
            </g>
          ))}
        </g>
      )
    case 'wingsDragon':
      return (
        <g>
          {[-1, 1].map((s) => (
            <g key={s}>
              <path d={`M${80 + s * 28} 114L${80 + s * 56} 40L${80 + s * 82} 64Q${80 + s * 70} 74 ${80 + s * 78} 90Q${80 + s * 64} 92 ${80 + s * 70} 110Q${80 + s * 54} 106 ${80 + s * 50} 124Z`} fill="#5a7a3a" {...O} />
              <path d={`M${80 + s * 56} 40L${80 + s * 60} 108M${80 + s * 56} 40L${80 + s * 74} 88`} stroke="#2f4a20" strokeWidth="1.6" />
            </g>
          ))}
        </g>
      )
    case 'propeller':
      return (
        <g>
          <Stick d="M108 104L114 64" c="#8a8f98" w={4} />
          <ellipse cx="114" cy="60" rx="30" ry="5" fill="#c8ccd4" {...O} strokeWidth={2} transform="rotate(-8 114 60)" />
          <circle cx="114" cy="60" r="4" fill="#b3262a" {...thin} />
          <path d="M80 50q34 -12 66 0M84 70q30 8 60 -4" stroke="#fff" strokeWidth="1.6" fill="none" opacity="0.7" />
        </g>
      )
    default:
      return null
  }
}

/** Props drawn in a lower corner, moved in so the round frame doesn't cut them off. */
const SHIFT: Partial<Record<Prop, [number, number]>> = {
  chest: [16, -18], candle: [10, -12], lamp: [14, -14], handbag: [12, -14], lyre: [10, -10], cannonball: [8, -12],
  gems: [8, -14], primus: [-6, -10], book: [0, -8], abacus: [24, -18],
}

/** Parts drawn in front of the figure. */
export function PropFront({ p, ctx }: { p: Prop; ctx: PropCtx }): ReactNode {
  const d = SHIFT[p]
  const art = propFront(p, ctx)
  return d ? <g transform={`translate(${d[0]} ${d[1]})`}>{art}</g> : art
}

function propFront(p: Prop, ctx: PropCtx): ReactNode {
  const { skin } = ctx
  switch (p) {
    case 'staff':
    case 'staffOrb':
    case 'staffStar':
      return <Fist x={130} y={126} c={skin} />
    case 'mace':
      return <Fist x={129} y={124} c={skin} />
    case 'cane':
      return <Fist x={127} y={112} c={skin} />
    case 'broom':
      return <Fist x={132} y={92} c={skin} />
    case 'venik':
      return <Fist x={120} y={132} c={skin} />
    case 'mortar':
      return (
        <g>
          <Stick d="M110 126L132 38" c="#9a7a4a" w={6} />
          <Fist x={124} y={70} c={skin} />
          <path d="M26 118H134L124 160H36Z" fill="#7a5a3a" {...O} />
          <ellipse cx="80" cy="118" rx="54" ry="8" fill="#9a7a4a" {...O} />
          <ellipse cx="80" cy="118" rx="44" ry="5" fill="#4a3220" />
          <path d="M32 134H128M34 148H126" stroke="#4a3220" strokeWidth="2" />
          <path d="M42 126Q44 140 46 158" stroke="#fff" strokeWidth="2" opacity="0.25" fill="none" />
        </g>
      )
    case 'sword':
      return (
        <g>
          <path d="M124 116V42L128 30L132 42V116Z" fill="#dfe4ea" {...O} strokeWidth={2} />
          <path d="M128 34V114" stroke="#9aa4ae" strokeWidth="1.2" />
          <rect x="114" y="114" width="28" height="6" rx="3" fill={GOLD} {...thin} />
          <rect x="125" y="120" width="6" height="20" fill="#3a2a1a" {...thin} />
          <circle cx="128" cy="143" r="4" fill={GOLD} {...thin} />
          <Fist x={128} y={130} c={skin} />
        </g>
      )
    case 'sabre':
      return (
        <g>
          <path d="M124 118Q150 80 126 30Q144 76 130 118Z" fill="#dfe4ea" {...O} strokeWidth={2} />
          <path d="M116 118Q128 114 140 120" stroke={GOLD} strokeWidth="4" fill="none" strokeLinecap="round" />
          <Fist x={127} y={130} c={skin} />
        </g>
      )
    case 'egg':
      return (
        <g>
          <circle cx="44" cy="112" r="16" fill={ctx.glow} opacity="0.3" />
          <ellipse cx="44" cy="112" rx="9" ry="12" fill="#fbf7ee" {...O} strokeWidth={2} />
          <path d="M38 118L50 104" stroke={GOLD} strokeWidth="1.8" strokeDasharray="2 1.5" />
          <Fist x={44} y={128} c={skin} />
        </g>
      )
    case 'whip':
      return (
        <g>
          <Stick d="M126 116Q150 90 136 70Q124 52 140 40Q148 32 144 24" c="#a07a4a" w={2.2} />
          <Stick d="M118 146L126 116" c="#3a2a1a" w={5} />
          <Fist x={121} y={136} c={skin} />
        </g>
      )
    case 'lamp':
      return (
        <g>
          <path d="M40 132q-8 -12 2 -22q8 -8 0 -18" stroke="#c8b0e8" strokeWidth="5" fill="none" opacity="0.6" strokeLinecap="round" />
          {sparkle([[50, 100, 3], [30, 92, 2.4]], '#fff6c0')}
          <path d="M18 146Q20 134 40 134Q60 134 62 146Q54 154 40 154Q26 154 18 146Z" fill={GOLD} {...O} strokeWidth={2} />
          <path d="M60 142Q70 140 76 132L72 144Z" fill={GOLD} {...thin} />
          <path d="M20 142q-10 -2 -8 8q2 6 8 0" fill="none" stroke={INK} strokeWidth="2" />
          <ellipse cx="40" cy="134" rx="6" ry="2.5" fill={dk(GOLD, 0.2)} {...thin} />
        </g>
      )
    case 'coins':
      return (
        <g>
          {[[40, 0], [54, 1]].map(([x, k]) =>
            Array.from({ length: 5 + k! }, (_, i) => <ellipse key={`${x}${i}`} cx={x} cy={142 - i * 4} rx="8" ry="3.2" fill={GOLD} {...thin} strokeWidth={1.2} />),
          )}
          <path d="M98 150Q102 130 118 126Q134 130 138 150Z" fill={GOLD} {...O} strokeWidth={2} />
          {[[108, 142], [118, 134], [128, 142], [116, 146]].map(([x, y]) => (
            <ellipse key={`${x}${y}`} cx={x} cy={y} rx="4" ry="1.6" fill={dk(GOLD, 0.2)} />
          ))}
        </g>
      )
    case 'chest':
      return (
        <g>
          <path d="M16 138L24 118H70L76 138Z" fill="#6a4020" {...O} strokeWidth={2} />
          <path d="M24 118H70" stroke={GOLD} strokeWidth="3" />
          <circle cx="46" cy="134" r="14" fill="#ffe08a" opacity="0.4" />
          {[[34, 136], [44, 132], [54, 136], [40, 138], [50, 139]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="5" ry="2.4" fill={GOLD} {...thin} strokeWidth={1} />)}
          <rect x="14" y="138" width="64" height="24" fill="#8a5a2a" {...O} strokeWidth={2} />
          <path d="M14 146H78M30 138V162M62 138V162" stroke={GOLD} strokeWidth="3" />
          <rect x="42" y="142" width="8" height="9" fill={GOLD} {...thin} />
        </g>
      )
    case 'candle':
      return (
        <g>
          <circle cx="36" cy="110" r="20" fill="#ffd27a" opacity="0.3" />
          <rect x="31" y="116" width="10" height="32" fill="#f6efe1" {...O} strokeWidth={2} />
          <path d="M36 102q6 8 0 13q-6 -5 0 -13z" fill="#ffb02e" {...thin} strokeWidth={1} />
          <path d="M36 106q2 4 0 7q-2 -3 0 -7z" fill="#fff6c0" />
          <path d="M18 150Q36 156 54 150L52 146Q36 150 20 146Z" fill={GOLD} {...O} strokeWidth={2} />
        </g>
      )
    case 'book':
      return (
        <g>
          <path d="M44 132L80 138L116 132L118 158L80 162L42 158Z" fill="#6a2a2a" {...O} strokeWidth={2} />
          <path d="M48 130Q64 126 80 134V156Q64 150 48 154Z M112 130Q96 126 80 134V156Q96 150 112 154Z" fill="#fbf7ee" {...O} strokeWidth={1.8} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M53 ${136 + i * 4}q12 -2 22 2M85 ${138 + i * 4}q10 -4 22 -2`} stroke={INK} strokeWidth="0.8" opacity="0.5" fill="none" />
          ))}
          <Fist x={44} y={146} c={skin} />
          <Fist x={116} y={146} c={skin} />
        </g>
      )
    case 'quill':
      return (
        <g>
          <path d="M120 150Q126 112 148 84Q142 116 126 140Z" fill="#fbf7ee" {...O} strokeWidth={1.8} />
          <path d="M122 148Q132 116 146 88" stroke={INK} strokeWidth="1" fill="none" />
          <Fist x={122} y={140} c={skin} />
          <path d="M42 148V134H62V148Z" fill="#2a2a3a" {...O} strokeWidth={2} />
          <rect x="46" y="128" width="12" height="6" fill="#4a4a5a" {...thin} />
        </g>
      )
    case 'papers':
      return (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={28 + (i % 2) * 2} y={138 - i * 6} width="32" height="6" fill={i % 2 ? '#fbf7ee' : '#efe6d0'} {...thin} strokeWidth={1.2} transform={`rotate(${(i % 3) - 1} 44 ${138 - i * 6})`} />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={100 + (i % 2) * 3} y={140 - i * 6} width="32" height="6" fill={i % 2 ? '#fbf7ee' : '#efe6d0'} {...thin} strokeWidth={1.2} />
          ))}
          <path d="M102 116l10 -6l14 10" stroke="#8e1c1c" strokeWidth="1.5" fill="none" />
        </g>
      )
    case 'stamp':
      return (
        <g>
          <ellipse cx="54" cy="140" rx="12" ry="4.5" fill="none" stroke="#b3262a" strokeWidth="2" transform="rotate(-6 54 140)" />
          <path d="M120 140h18v8h-18z" fill="#3a3a42" {...O} strokeWidth={2} />
          <path d="M126 140v-14h6v14z" fill="#5a3a1a" {...thin} />
          <Ball cx={129} cy={122} rx={7} ry={6} c="#8a5a2a" sw={2} />
          <Fist x={129} y={132} c={skin} />
        </g>
      )
    case 'card':
      return (
        <g transform="rotate(12 124 114)">
          <rect x="110" y="92" width="28" height="40" rx="3" fill="#fbf7ee" {...O} strokeWidth={2} />
          <rect x="113" y="95" width="22" height="34" rx="2" fill="none" stroke="#8e1c1c" strokeWidth="1" />
          <path d="M124 104q-8 8 -6 13q2 4 6 1l-2 6h4l-2 -6q4 3 6 -1q2 -5 -6 -13z" fill={INK} />
          <Fist x={124} y={136} c={skin} />
        </g>
      )
    case 'lyre':
      return (
        <g>
          <path d="M26 156Q20 120 30 108Q34 122 40 126Q46 122 50 108Q60 120 54 156Z" fill="none" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <path d="M26 156Q20 120 30 108Q34 122 40 126Q46 122 50 108Q60 120 54 156Z" fill="none" stroke={GOLD} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M28 118H52M34 120V154M40 120V154M46 120V154" stroke={INK} strokeWidth="1" />
          <rect x="24" y="152" width="32" height="6" rx="2" fill={GOLD} {...thin} />
        </g>
      )
    case 'sickle':
      return (
        <g>
          <path d="M124 126Q156 104 136 70Q130 62 120 60Q140 78 130 104Q126 114 118 122Z" fill="#dfe4ea" {...O} strokeWidth={2} />
          <Stick d="M120 126L126 152" c={WOOD} w={5} />
          <Fist x={123} y={138} c={skin} />
        </g>
      )
    case 'spindle':
      return (
        <g>
          <Stick d="M38 156L46 100" c="#c8a070" w={3} />
          <path d="M34 128Q42 108 50 128Q42 136 34 128Z" fill="#e8dcc0" {...O} strokeWidth={1.8} />
          <path d="M36 126l12 -4M36 130l12 -4" stroke="#a89070" strokeWidth="1" />
          <ellipse cx="38" cy="148" rx="7" ry="2.6" fill={WOOD} {...thin} />
          <Fist x={40} y={140} c={skin} />
        </g>
      )
    case 'rat':
      return (
        <g>
          <path d="M22 120Q10 128 14 140Q18 148 10 154" stroke="#c8a0a0" strokeWidth="2" fill="none" />
          <ellipse cx="34" cy="114" rx="14" ry="9" fill="#8a8a90" {...O} strokeWidth={2} />
          <path d="M44 108Q56 104 58 112Q52 118 44 118Z" fill="#8a8a90" {...O} strokeWidth={2} />
          <circle cx="44" cy="104" r="5" fill="#b8a0a0" {...thin} />
          <circle cx="52" cy="110" r="1.4" fill={INK} />
          <circle cx="58" cy="112" r="1.4" fill="#e08080" />
        </g>
      )
    case 'handbag':
      return (
        <g>
          <path d="M24 134Q34 118 44 134" stroke={INK} strokeWidth="2.5" fill="none" />
          <path d="M18 134H50L54 158H14Z" fill="#2b2b2b" {...O} strokeWidth={2} />
          <rect x="30" y="132" width="8" height="4" fill={GOLD} {...thin} strokeWidth={1} />
        </g>
      )
    case 'hammer':
      return (
        <g>
          <Stick d="M118 148L132 104" c={WOOD} w={4} />
          <rect x="124" y="94" width="18" height="10" rx="1" fill="#8a8f98" {...O} strokeWidth={2} transform="rotate(18 133 99)" />
          <Fist x={122} y={140} c={skin} />
          <Fist x={50} y={132} c={skin} />
          <circle cx="50" cy="122" r="8" fill="#fff6c0" opacity="0.5" />
          <ellipse cx="50" cy="122" rx="3" ry="2" fill={GOLD} {...thin} strokeWidth={0.8} />
          <path d="M47 123l-2 2M53 123l2 2M48 124l-1 3M52 124l1 3" stroke={INK} strokeWidth="0.7" />
          {sparkle([[58, 114, 2.5]], '#fff')}
        </g>
      )
    case 'cannonball':
      return (
        <g>
          <path d="M4 132h20M8 142h16M2 150h22" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          <Ball cx={38} cy={142} rx={14} ry={14} c="#3a3a42" />
          <path d="M48 132q6 -6 4 -12" stroke="#d8a04a" strokeWidth="2" fill="none" />
        </g>
      )
    case 'axe':
      return (
        <g>
          <Stick d="M124 154L130 64" c={WOOD} w={5} />
          <path d="M130 70Q148 64 150 82Q148 98 132 92Z" fill="#c8ccd4" {...O} strokeWidth={2} />
          <path d="M148 72Q150 82 146 92" stroke="#fff" strokeWidth="1.5" opacity="0.7" fill="none" />
          <Fist x={126} y={130} c={skin} />
        </g>
      )
    case 'chain':
      return (
        <g>
          {Array.from({ length: 13 }, (_, i) => {
            const t = i / 12
            const x = 22 + t * 116
            const y = 118 + Math.sin(t * Math.PI) * 18
            return <ellipse key={i} cx={x} cy={y} rx="5.5" ry="3.6" transform={`rotate(${i % 2 ? 30 : -30} ${x} ${y})`} fill="none" stroke={INK} strokeWidth="4" />
          })}
          {Array.from({ length: 13 }, (_, i) => {
            const t = i / 12
            const x = 22 + t * 116
            const y = 118 + Math.sin(t * Math.PI) * 18
            return <ellipse key={i} cx={x} cy={y} rx="5.5" ry="3.6" transform={`rotate(${i % 2 ? 30 : -30} ${x} ${y})`} fill="none" stroke={GOLD} strokeWidth="2" />
          })}
        </g>
      )
    case 'primus':
      return (
        <g>
          <path d="M112 160L116 146M140 160L136 146" stroke={INK} strokeWidth="2.5" />
          <ellipse cx="126" cy="146" rx="16" ry="8" fill="#c89a3a" {...O} strokeWidth={2} />
          <rect x="123" y="128" width="6" height="12" fill="#a87a2a" {...thin} />
          <path d="M114 128h24" stroke={INK} strokeWidth="2.5" />
          <path d="M120 126q2 -8 6 -10q4 2 6 10" fill="#5ab0f0" {...thin} strokeWidth={1} />
          <Fist x={108} y={140} c={skin} />
        </g>
      )
    case 'bow':
      return (
        <g>
          <path d="M80 110L66 102V118ZM80 110L94 102V118Z" fill="#b3262a" {...O} strokeWidth={2} />
          <circle cx="80" cy="110" r="3.5" fill="#8e1c1c" {...thin} />
        </g>
      )
    case 'tubes':
      return (
        <g>
          <path d="M70 112Q54 118 48 134M90 112Q106 118 112 134M76 114Q72 130 66 144" stroke={INK} strokeWidth="5" fill="none" />
          <path d="M70 112Q54 118 48 134M90 112Q106 118 112 134M76 114Q72 130 66 144" stroke="#d07a7a" strokeWidth="3" fill="none" />
          {[[48, 138, '#d07a7a'], [112, 138, '#7ab8d0'], [66, 148, '#d0c07a']].map(([x, y, c]) => (
            <g key={x as number}>
              <ellipse cx={x as number} cy={y as number} rx="9" ry="7" fill={c as string} {...O} strokeWidth={2} opacity="0.9" />
              <circle cx={(x as number) - 2} cy={(y as number) - 2} r="1.5" fill="#fff" />
            </g>
          ))}
        </g>
      )
    case 'lizard':
      return (
        <g>
          <path d="M108 118Q100 128 92 126" stroke="#3f9a5a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx="118" cy="114" rx="11" ry="6" fill="#3f9a5a" {...O} strokeWidth={2} transform="rotate(-20 118 114)" />
          <circle cx="129" cy="108" r="5" fill="#3f9a5a" {...O} strokeWidth={2} />
          <path d="M126 102l1.5 -4l1.5 3l1.5 -3l1.5 4z" fill={GOLD} {...thin} strokeWidth={0.8} />
          <circle cx="131" cy="107" r="1.2" fill={INK} />
          <path d="M112 118l-3 5M122 118l2 5" stroke={INK} strokeWidth="1.5" />
        </g>
      )
    case 'gems':
      return (
        <g>
          {[[24, 152, 8, '#3fbf8a'], [36, 156, 6, '#2f9a6a'], [16, 160, 5, '#7fe0b0'], [140, 154, 7, '#3fbf8a']].map(([x, y, r, c]) => (
            <path key={`${x}${y}`} d={`M${x} ${(y as number) - (r as number) * 2}l${r} ${(r as number) * 1.2}v${(r as number) * 1.4}h${-(r as number) * 2}v${-(r as number) * 1.4}z`} fill={c as string} {...thin} />
          ))}
          {sparkle([[30, 134, 3], [144, 136, 2.5]], '#fff')}
        </g>
      )
    case 'speech':
      return (
        <g>
          {[[122, 44, 1], [138, 72, 0.8]].map(([x, y, s]) => (
            <g key={x}>
              <path d={`M${x! - 16 * s!} ${y}a${16 * s!} ${11 * s!} 0 1 1 ${8 * s!} ${9 * s!}l${-10 * s!} ${7 * s!}z`} fill="#fbf7ee" {...O} strokeWidth={2} />
              {[-6, 0, 6].map((d) => <circle key={d} cx={x! + d * s!} cy={y} r={1.6 * s!} fill={INK} />)}
            </g>
          ))}
        </g>
      )
    case 'notes':
      return (
        <g stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.9">
          <path d="M94 92Q116 84 130 92T156 86" />
          <path d="M96 100Q118 100 134 110T158 110" />
          <path d="M94 84Q112 70 128 72Q140 74 138 64" />
          <ellipse cx="146" cy="72" rx="4" ry="2" fill="#6aa046" stroke={INK} strokeWidth="1" transform="rotate(-30 146 72)" />
          <ellipse cx="150" cy="100" rx="4" ry="2" fill="#8ab84a" stroke={INK} strokeWidth="1" transform="rotate(20 150 100)" />
        </g>
      )
    case 'flakes':
      return (
        <g>
          {[[22, 40, 5], [138, 30, 6], [146, 104, 4], [16, 98, 4], [36, 140, 3.5]].map(([x, y, r], i) => (
            <g key={i}>
              <g stroke="#5a86b8" strokeWidth="3.2" strokeLinecap="round">
                <path d={`M${x! - r!} ${y}h${2 * r!}M${x! - r! / 2} ${y! - r! * 0.87}l${r} ${r! * 1.74}M${x! + r! / 2} ${y! - r! * 0.87}l${-r!} ${r! * 1.74}`} />
              </g>
              {flake(x!, y!, r!, i)}
            </g>
          ))}
        </g>
      )
    case 'steam':
      return (
        <g stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.5">
          <path d="M30 160q-8 -10 0 -20t0 -20" />
          <path d="M140 160q-8 -10 0 -20t0 -20" />
        </g>
      )
    case 'abacus':
      return (
        <g>
          <rect x="12" y="126" width="48" height="32" rx="2" fill="none" stroke={INK} strokeWidth="5" />
          <rect x="12" y="126" width="48" height="32" rx="2" fill="#f2e6c9" fillOpacity="0.5" stroke={WOOD} strokeWidth="3" />
          {[134, 142, 150].map((y, r) => (
            <g key={y}>
              <path d={`M14 ${y}H58`} stroke={INK} strokeWidth="1" />
              {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={(r === 1 ? 34 : 18) + i * 5.6} cy={y} rx="2.8" ry="2.4" fill={i === 2 && r !== 2 ? '#8e1c1c' : WOOD} {...thin} strokeWidth={0.8} />)}
            </g>
          ))}
        </g>
      )
    case 'torch':
      return (
        <g>
          <circle cx="128" cy="86" r="22" fill="#ffb84a" opacity="0.3" />
          <Stick d="M126 152L128 102" c="#5a3a1a" w={5} />
          <path d="M120 100h16l-2 6h-12z" fill="#3a3a42" {...thin} />
          <path d="M128 70q12 14 6 28h-12q-6 -14 6 -28z" fill="#ff8a2e" {...thin} />
          <path d="M128 80q6 8 3 16h-6q-3 -8 3 -16z" fill="#ffe08a" />
          <Fist x={127} y={130} c={skin} />
        </g>
      )
    case 'tail':
      return (
        <g>
          <path d="M136 160Q126 140 134 124Q140 112 132 100Q146 104 150 92Q148 110 142 124Q140 140 152 160Z" fill="#2f9a8a" {...O} strokeWidth={2} />
          <path d="M138 126q4 -6 4 -14M142 140q2 -8 4 -14" stroke="#1d6a5e" strokeWidth="1.5" fill="none" />
        </g>
      )
    case 'bubbles':
      return (
        <g fill="none" stroke="#e9fbff" strokeWidth="1.6">
          {[[120, 70, 4], [128, 52, 3], [132, 36, 5], [36, 58, 3.5], [30, 40, 2.5]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} />)}
        </g>
      )
    case 'leaves':
      return (
        <g>
          {[[22, 50, 30, '#c8902a'], [138, 40, -20, '#b84a2a'], [146, 120, 60, '#6aa046'], [20, 120, -40, '#c8902a']].map(([x, y, r, c]) => (
            <ellipse key={`${x}${y}`} cx={x as number} cy={y as number} rx="6" ry="3" transform={`rotate(${r} ${x} ${y})`} fill={c as string} {...thin} strokeWidth={1} />
          ))}
        </g>
      )
    case 'stars':
      return <g>{sparkle([[30, 40, 5], [134, 36, 6], [142, 92, 4], [20, 90, 3.5], [116, 14, 3]], '#fff6c0')}</g>
    case 'pearls':
      return (
        <g>
          {Array.from({ length: 11 }, (_, i) => (
            <circle key={i} cx={62 + i * 3.6} cy={106 + Math.sin((i / 10) * Math.PI) * 9} r="2" fill="#fbf7ee" {...thin} strokeWidth={0.7} />
          ))}
        </g>
      )
    case 'medal':
      return (
        <g>
          <path d="M56 116l4 10l-4 0l-2 -10z" fill="#b3262a" />
          <path d={star(58, 132, 8)} fill={GOLD} {...thin} />
          <circle cx="58" cy="132" r="2.5" fill="#b3262a" />
        </g>
      )
    case 'cauldron':
      return (
        <g>
          <ellipse cx="80" cy="128" rx="40" ry="12" fill="#9af05a" opacity="0.35" />
          {[[66, 118, 5], [84, 112, 4], [96, 120, 3], [76, 104, 2.5]].map(([x, y, r]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="#7fd04a" {...thin} strokeWidth={1} />
          ))}
          <path d="M40 130Q38 160 80 162Q122 160 120 130Z" fill="#26222a" {...O} />
          <ellipse cx="80" cy="130" rx="42" ry="8" fill="#5aa03a" {...O} />
          <path d="M50 138Q52 150 60 156" stroke="#fff" strokeWidth="2" opacity="0.2" fill="none" />
        </g>
      )
    case 'fire':
      return (
        <g>
          <path d="M80 104Q60 120 64 160H96Q100 120 80 104Z" fill="#ff8a2e" opacity="0.85" />
          <path d="M80 118Q70 132 72 160H88Q90 132 80 118Z" fill="#ffe08a" />
        </g>
      )
    default:
      return null
  }
}

// ---------------------------------------------------------------- non-human figures

export interface FigureLook {
  skin: string
  skin2?: string
  eyes?: EyeStyle
  iris?: string
  glow?: string
  mouth?: MouthStyle
  hat?: [HatStyle, string, string?]
  heads?: 1 | 3
  stripes?: string
  sea?: boolean
  outfit?: string
  cloth?: string
  trim?: string
}

const furBody = (c: string, belly?: string) => (
  <g>
    <path d="M16 160C18 124 46 106 80 106C114 106 142 124 144 160Z" fill={c} {...O} />
    <path d="M104 110C128 118 142 134 144 160H122C120 138 114 122 104 110Z" fill="#000" opacity="0.13" />
    {belly && <ellipse cx="80" cy="146" rx="26" ry="28" fill={belly} {...O} strokeWidth={2} />}
  </g>
)

export function Cat({ l, out }: { l: FigureLook; out: boolean }) {
  const h: H = { cx: 80, cy: 76, rx: 31, ry: 26 }
  const belly = l.skin2 ?? lt(l.skin, 0.4)
  return (
    <g>
      {furBody(l.skin, l.outfit === 'stripes' ? undefined : belly)}
      {l.outfit === 'stripes' && (
        <g>
          <path d="M16 160C18 124 46 106 80 106C114 106 142 124 144 160Z" fill="#f4f1e8" />
          {[114, 124, 134, 144, 154].map((y) => <path key={y} d={`M14 ${y}H146`} stroke="#2a4a8a" strokeWidth="4.5" />)}
          <path d="M16 160C18 124 46 106 80 106C114 106 142 124 144 160Z" fill="none" {...O} />
        </g>
      )}
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${80 + s * 28} 62L${80 + s * 30} 26L${80 + s * 6} 52Z`} fill={l.skin} {...O} />
          <path d={`M${80 + s * 25} 56L${80 + s * 27} 34L${80 + s * 12} 51Z`} fill="#e8a0a0" />
        </g>
      ))}
      <path d="M48 76Q46 50 80 49Q114 50 112 76Q118 86 110 92Q114 96 104 100Q94 106 80 106Q66 106 56 100Q46 96 50 92Q42 86 48 76Z" fill={l.skin} {...O} />
      <path d="M100 56Q114 64 112 80Q116 88 108 94Q112 98 104 100Q110 80 100 56Z" fill="#000" opacity="0.13" />
      {l.stripes && (
        <g stroke={l.stripes} strokeWidth="3" strokeLinecap="round">
          <path d="M80 50V60M72 51L74 59M88 51L86 59M50 78h7M50 85h6M110 78h-7M110 85h-6" />
        </g>
      )}
      <Eyes h={h} style={l.eyes ?? 'slit'} glow={l.glow ?? '#a8e05a'} skin={l.skin} out={out} brow={dk(l.skin, 0.4)} />
      <ellipse cx="72" cy="91" rx="9" ry="7" fill={belly} />
      <ellipse cx="88" cy="91" rx="9" ry="7" fill={belly} />
      <path d="M76 84h8l-4 5z" fill="#e07a8a" {...thin} />
      {out ? (
        <path d="M72 96q2.6 -3 5.2 0t5.2 0t5.2 0" fill="none" {...thin} strokeWidth={2} />
      ) : (
        <g>
          <path d="M80 89v4M80 93q-4 4 -8 1M80 93q4 4 8 1" fill="none" {...thin} strokeWidth={1.8} />
          {l.mouth === 'fangs' && <path d="M74 95l1.5 4l1.5 -3.5M83 95.5l1.5 3.5l1.5 -4" fill="#fffbe8" {...thin} strokeWidth={0.8} />}
        </g>
      )}
      <g stroke={INK} strokeWidth="1.2" opacity="0.7">
        {[-1, 1].map((s) => (
          <path key={s} d={`M${80 + s * 14} 90L${80 + s * 44} 84M${80 + s * 14} 93L${80 + s * 44} 94M${80 + s * 14} 96L${80 + s * 40} 103`} />
        ))}
      </g>
      {l.hat && <Hat h={{ cx: 80, cy: 76, rx: 20, ry: 26 }} style={l.hat[0]} c={l.hat[1]} c2={l.hat[2]} out={out} />}
    </g>
  )
}

export function Bear({ l, out }: { l: FigureLook; out: boolean }) {
  const h: H = { cx: 80, cy: 74, rx: 30, ry: 27 }
  const muzzle = l.skin2 ?? lt(l.skin, 0.35)
  const shaggy = l.eyes === 'glow'
  return (
    <g>
      {l.outfit ? <Body outfit={l.outfit as Outfit} c={l.cloth ?? l.skin} c2={l.trim} skin={l.skin} /> : furBody(l.skin, muzzle)}
      {[-1, 1].map((s) => (
        <g key={s}>
          <circle cx={80 + s * 25} cy="52" r="11" fill={l.skin} {...O} />
          <circle cx={80 + s * 25} cy="53" r="5.5" fill={dk(muzzle, 0.15)} />
        </g>
      ))}
      {shaggy && (
        <path d="M50 70L42 62L50 60L44 50L54 52L52 42L62 48L64 38L72 46L80 36L88 46L96 38L98 48L108 42L106 52L116 50L110 60L118 62L110 70Z" fill={dk(l.skin, 0.1)} {...O} strokeWidth={2} />
      )}
      <path d="M50 74Q50 46 80 46Q110 46 110 74Q112 92 100 100Q90 106 80 106Q70 106 60 100Q48 92 50 74Z" fill={l.skin} {...O} />
      <path d="M100 52Q112 62 110 78Q110 94 98 102Q108 80 100 52Z" fill="#000" opacity="0.13" />
      {[-1, 1].map((s) => <path key={s} d={`M${80 + s * 30} 82l${s * 5} 4l${-s * 3} 2l${s * 3} 4`} fill={l.skin} {...thin} />)}
      <Eyes h={{ ...h, cy: 72 }} style={l.eyes ?? 'angry'} glow={l.glow} skin={l.skin} out={out} brow={dk(l.skin, 0.45)} />
      <ellipse cx="80" cy="91" rx="15" ry="11.5" fill={muzzle} {...O} strokeWidth={2} />
      <path d="M73 84Q80 80 87 84Q86 90 80 91Q74 90 73 84Z" fill={INK} />
      <ellipse cx="77" cy="84" rx="2" ry="1" fill="#fff" opacity="0.6" />
      {out ? (
        <path d="M72 98q2.6 -3 5.2 0t5.2 0t5.2 0" fill="none" {...thin} strokeWidth={2} />
      ) : l.mouth === 'roar' || l.mouth === 'fangs' ? (
        <g>
          <path d="M70 95Q80 91 90 95Q88 104 80 104Q72 104 70 95Z" fill="#4a1410" {...thin} strokeWidth={1.8} />
          <path d="M72 95l2 4l2 -4M84 95l2 4l2 -4" fill="#fffbe8" />
        </g>
      ) : (
        <path d="M80 91v4M80 95q-5 4 -9 0M80 95q5 4 9 0" fill="none" {...thin} strokeWidth={1.8} />
      )}
      {l.hat && <Hat h={{ cx: 80, cy: 74, rx: 22, ry: 27 }} style={l.hat[0]} c={l.hat[1]} c2={l.hat[2]} out={out} />}
    </g>
  )
}

export function Wolf({ l, out }: { l: FigureLook; out: boolean }) {
  const light = l.skin2 ?? lt(l.skin, 0.5)
  return (
    <g>
      <path d="M16 160C18 124 46 106 80 106C114 106 142 124 144 160Z" fill={l.skin} {...O} />
      <path d="M52 112L58 126L64 116L70 132L76 118L80 136L84 118L90 132L96 116L102 126L108 112Q80 100 52 112Z" fill={light} {...O} strokeWidth={2} />
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${80 + s * 20} 56L${80 + s * 32} 18L${80 + s * 6} 46Z`} fill={l.skin} {...O} />
          <path d={`M${80 + s * 19} 50L${80 + s * 28} 28L${80 + s * 11} 46Z`} fill="#3a2a2a" />
        </g>
      ))}
      <path d="M46 72L52 54Q62 42 80 42Q98 42 108 54L114 72L104 80L96 100Q88 114 80 114Q72 114 64 100L56 80Z" fill={l.skin} {...O} />
      <path d="M56 80L46 72L54 90L62 88ZM104 80L114 72L106 90L98 88Z" fill={light} {...thin} />
      <path d="M64 82Q72 78 80 82Q88 78 96 82L92 102Q86 112 80 112Q74 112 68 102Z" fill={light} />
      <path d="M80 50V64" stroke={dk(l.skin, 0.25)} strokeWidth="3" strokeLinecap="round" />
      <Eyes h={{ cx: 80, cy: 72, rx: 26, ry: 24 }} style={l.eyes ?? 'slit'} glow={l.glow ?? '#f6c344'} skin={l.skin} out={out} brow={dk(l.skin, 0.4)} />
      <ellipse cx="80" cy="98" rx="6" ry="4.5" fill={INK} />
      <ellipse cx="78" cy="96.5" rx="2" ry="1" fill="#fff" opacity="0.6" />
      {out ? (
        <path d="M73 107q2.3 -3 4.6 0t4.6 0" fill="none" {...thin} strokeWidth={2} />
      ) : (
        <g>
          <path d="M70 104Q80 112 90 104Q86 112 80 112Q74 112 70 104Z" fill="#4a1410" {...thin} />
          <path d="M72 104l2 5l2 -4M84 105l2 4l2 -5" fill="#fffbe8" {...thin} strokeWidth={0.8} />
        </g>
      )}
    </g>
  )
}

export function Frog({ l, out }: { l: FigureLook; out: boolean }) {
  const belly = l.skin2 ?? lt(l.skin, 0.45)
  return (
    <g>
      <path d="M14 160C16 128 46 110 80 110C114 110 144 128 146 160Z" fill={l.skin} {...O} />
      <ellipse cx="80" cy="150" rx="32" ry="30" fill={belly} {...O} strokeWidth={2} />
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${80 + s * 52} 160Q${80 + s * 50} 140 ${80 + s * 40} 136`} stroke={INK} strokeWidth="2" fill="none" />
        </g>
      ))}
      <ellipse cx="80" cy="88" rx="40" ry="24" fill={l.skin} {...O} />
      {[-1, 1].map((s) => (
        <g key={s}>
          <Ball cx={80 + s * 21} cy={66} rx={14} ry={13} c={l.skin} />
          {out ? (
            <path d={`M${80 + s * 21 - 5} 62l10 10m0 -10l-10 10`} stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          ) : (
            <g>
              <circle cx={80 + s * 21} cy="66" r="9" fill="#f0d060" {...thin} />
              <ellipse cx={80 + s * 21} cy="67" rx="6" ry="3" fill={INK} />
              <circle cx={80 + s * 21 - 3} cy="63" r="1.6" fill="#fff" />
              <path d={`M${80 + s * 21 - 10} 59Q${80 + s * 21} ${s < 0 ? 56 : 52} ${80 + s * 21 + 10} ${s < 0 ? 52 : 56}`} stroke={dk(l.skin, 0.4)} strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>
          )}
        </g>
      ))}
      <circle cx="74" cy="84" r="1.6" fill={INK} />
      <circle cx="86" cy="84" r="1.6" fill={INK} />
      <ellipse cx="54" cy="96" rx="7" ry="4" fill="#e0675a" opacity="0.35" />
      <ellipse cx="106" cy="96" rx="7" ry="4" fill="#e0675a" opacity="0.35" />
      <path d={out ? 'M56 98q6 -4 12 0t12 0t12 0t12 0' : 'M50 94Q80 110 110 94'} fill="none" {...O} />
      {!out && (
        <g>
          <path d="M22 116L136 88" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <path d="M22 116L136 88" stroke={WOOD} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M136 88l-8 -4l12 2l-6 8z" fill="#c8ccd4" {...thin} />
          <path d="M24 116l-8 -6l10 2zM24 116l-6 8l8 -4z" fill="#b3262a" {...thin} />
        </g>
      )}
      {l.hat && <Hat h={{ cx: 80, cy: 82, rx: 13, ry: 12 }} style={l.hat[0]} c={l.hat[1]} c2={l.hat[2]} out={out} />}
    </g>
  )
}

export function Bird({ l, out }: { l: FigureLook; out: boolean }) {
  const fire = l.glow !== undefined
  const c2 = l.skin2 ?? lt(l.skin, 0.3)
  return (
    <g>
      {fire &&
        [-3, -2, -1, 0, 1, 2, 3].map((i) => {
          const a = (-90 + i * 24) * (Math.PI / 180)
          const x = 80 + Math.cos(a) * 66
          const y = 116 + Math.sin(a) * 66
          return (
            <g key={i}>
              <path d={`M80 116Q${80 + Math.cos(a - 0.15) * 40} ${116 + Math.sin(a - 0.15) * 40} ${x} ${y}Q${80 + Math.cos(a + 0.15) * 40} ${116 + Math.sin(a + 0.15) * 40} 80 116Z`} fill={l.skin} {...thin} />
              <ellipse cx={x} cy={y} rx="8" ry="10" transform={`rotate(${i * 24} ${x} ${y})`} fill={c2} {...thin} />
              <ellipse cx={x} cy={y} rx="4" ry="5" transform={`rotate(${i * 24} ${x} ${y})`} fill="#b3262a" />
              <circle cx={x} cy={y} r="1.8" fill="#2f6db3" />
            </g>
          )
        })}
      {fire && <circle cx="80" cy="100" r="40" fill={l.glow} opacity="0.25" />}
      {!fire && <path d="M112 128Q140 96 146 70Q150 100 140 116Q150 112 152 96Q154 124 120 144Z" fill={dk(l.skin, 0.1)} {...O} strokeWidth={2} />}
      <ellipse cx="80" cy={fire ? 122 : 124} rx={fire ? 28 : 46} ry={fire ? 34 : 38} fill={l.skin} {...O} />
      {fire && <ellipse cx="80" cy="120" rx="16" ry="24" fill={c2} />}
      <path d={`M${fire ? 98 : 112} 96Q${fire ? 112 : 128} 120 ${fire ? 100 : 116} 150Q${fire ? 106 : 124} 122 ${fire ? 98 : 112} 96Z`} fill="#000" opacity="0.13" />
      {[-1, 1].map((s) => (
        <path key={s} d={`M${80 + s * (fire ? 22 : 34)} 110Q${80 + s * (fire ? 40 : 54)} 126 ${80 + s * (fire ? 30 : 46)} 152Q${80 + s * (fire ? 18 : 30)} 136 ${80 + s * (fire ? 20 : 30)} 112Z`} fill={fire ? l.skin : dk(l.skin, 0.1)} {...O} strokeWidth={2} />
      ))}
      {!fire &&
        [0, 1, 2].map((i) => (
          <path key={i} d={`M${60 + i * 20} ${132 + (i % 2) * 6}q4 6 8 0`} stroke={lt(l.skin, 0.3)} strokeWidth="1.6" fill="none" />
        ))}
      {fire ? (
        [-1, 0, 1].map((d) => (
          <g key={d}>
            <path d={`M${80 + d * 4} 50Q${80 + d * 14} 30 ${80 + d * 18} ${18 + Math.abs(d) * 6}`} stroke={l.skin} strokeWidth="2.5" fill="none" />
            <circle cx={80 + d * 18} cy={16 + Math.abs(d) * 6} r="4.5" fill={c2} {...thin} />
          </g>
        ))
      ) : (
        <path d="M68 52Q66 40 74 42Q76 34 82 38Q86 32 90 40Q96 40 92 52Z" fill="#c7432f" {...O} strokeWidth={2} />
      )}
      <Ball cx={80} cy={fire ? 66 : 70} rx={fire ? 18 : 21} ry={fire ? 18 : 20} c={l.skin} />
      <Eyes h={{ cx: 80, cy: fire ? 64 : 68, rx: 20, ry: 18 }} style={l.eyes ?? 'angry'} iris={l.iris} skin={l.skin} out={out} brow={fire ? '#8e1c1c' : '#888'} />
      <path d={`M73 ${fire ? 72 : 76}L87 ${fire ? 72 : 76}L80 ${fire ? 84 : 88}Z`} fill="#f0b030" {...O} strokeWidth={2} />
      {!fire && <path d="M76 86q4 10 8 0" fill="#c7432f" {...thin} />}
      {l.hat && <Hat h={{ cx: 80, cy: fire ? 66 : 70, rx: 14, ry: 17 }} style={l.hat[0]} c={l.hat[1]} c2={l.hat[2]} out={out} />}
    </g>
  )
}

function DragonHead({ x, y, s, l, out }: { x: number; y: number; s: number; l: FigureLook; out: boolean }) {
  const c = l.skin
  const c2 = l.skin2 ?? lt(c, 0.45)
  return (
    <g>
      {l.sea
        ? [-1, 1].map((d) => <path key={d} d={`M${x + d * 12 * s} ${y - 4 * s}L${x + d * 24 * s} ${y - 14 * s}L${x + d * 20 * s} ${y + 2 * s}Z`} fill={c2} {...O} strokeWidth={2} />)
        : [-1, 1].map((d) => (
            <path key={d} d={`M${x + d * 9 * s} ${y - 10 * s}Q${x + d * 20 * s} ${y - 16 * s} ${x + d * 20 * s} ${y - 28 * s}Q${x + d * 14 * s} ${y - 18 * s} ${x + d * 4 * s} ${y - 12 * s}Z`} fill="#efe3c2" {...O} strokeWidth={2} />
          ))}
      <path d={`M${x - 4 * s} ${y - 13 * s}l${4 * s} ${-8 * s}l${4 * s} ${8 * s}`} fill={c2} {...thin} />
      <ellipse cx={x} cy={y} rx={15 * s} ry={13 * s} fill={c} {...O} />
      <ellipse cx={x} cy={y + 10 * s} rx={12 * s} ry={8 * s} fill={lt(c, 0.15)} {...O} strokeWidth={2} />
      <circle cx={x - 4 * s} cy={y + 7 * s} r={1.4 * s} fill={INK} />
      <circle cx={x + 4 * s} cy={y + 7 * s} r={1.4 * s} fill={INK} />
      {out ? (
        <path d={`M${x - 7 * s} ${y + 13 * s}q${3.5 * s} -3 ${7 * s} 0t${7 * s} 0`} stroke={INK} strokeWidth="2" fill="none" />
      ) : (
        <g>
          <path d={`M${x - 10 * s} ${y + 12 * s}Q${x} ${y + 18 * s} ${x + 10 * s} ${y + 12 * s}`} stroke={INK} strokeWidth="2" fill="none" />
          <path d={`M${x - 8 * s} ${y + 13.5 * s}l${2 * s} ${3 * s}l${2 * s} ${-2.2 * s}M${x + 4 * s} ${y + 14.5 * s}l${2 * s} ${2 * s}l${2 * s} ${-3 * s}`} fill="#fffbe8" {...thin} strokeWidth={0.8} />
        </g>
      )}
      {out ? (
        [-1, 1].map((d) => <path key={d} d={`M${x + d * 6 * s - 3} ${y - 4 * s - 3}l6 6m0 -6l-6 6`} stroke={INK} strokeWidth="2.2" strokeLinecap="round" />)
      ) : (
        [-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${x + d * 6 * s - 4 * s} ${y - 3 * s}Q${x + d * 6 * s} ${y - 7 * s} ${x + d * 6 * s + 4 * s} ${y - 3 * s}Q${x + d * 6 * s} ${y} ${x + d * 6 * s - 4 * s} ${y - 3 * s}Z`} fill="#f6e05a" {...thin} strokeWidth={1.2} />
            <ellipse cx={x + d * 6 * s} cy={y - 3.2 * s} rx={0.9 * s} ry={2 * s} fill={INK} />
            <path d={`M${x + d * 2 * s} ${y - 7 * s}L${x + d * 10 * s} ${y - 9 * s}`} stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          </g>
        ))
      )}
    </g>
  )
}

export function Dragon({ l, out, fire }: { l: FigureLook; out: boolean; fire: boolean }) {
  const c = l.skin
  const c2 = l.skin2 ?? lt(c, 0.45)
  const heads: [number, number, number][] = l.heads === 3 ? [[38, 62, 0.95], [80, 46, 1.05], [122, 62, 0.95]] : [[80, 66, 1.4]]
  return (
    <g>
      {!l.sea && <PropBack p="wingsDragon" ctx={{ skin: c, glow: '' }} />}
      {heads.map(([x, y], i) => (
        <g key={i}>
          <path d={`M${80 + (x - 80) * 0.3} 130Q${80 + (x - 80) * 0.9} 110 ${x} ${y + 8}`} stroke={INK} strokeWidth="19" fill="none" strokeLinecap="round" />
          <path d={`M${80 + (x - 80) * 0.3} 130Q${80 + (x - 80) * 0.9} 110 ${x} ${y + 8}`} stroke={c} strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d={`M${80 + (x - 80) * 0.3 + 4} 128Q${80 + (x - 80) * 0.9 + 4} 110 ${x + 4} ${y + 12}`} stroke={c2} strokeWidth="4" fill="none" strokeDasharray="3 3" />
        </g>
      ))}
      {l.sea ? (
        <path d="M0 132Q20 120 40 132T80 132T120 132T160 132V160H0Z" fill="#2a76a6" {...O} />
      ) : (
        <g>
          <path d="M22 160C24 128 50 112 80 112C110 112 136 128 138 160Z" fill={c} {...O} />
          {[124, 134, 144, 154].map((y) => <path key={y} d={`M${62 - (y - 124) * 0.3} ${y}Q80 ${y + 4} ${98 + (y - 124) * 0.3} ${y}`} stroke={dk(c2, 0.2)} strokeWidth="1.5" fill="none" />)}
          <path d="M60 118Q80 112 100 118L104 160H56Z" fill={c2} opacity="0.85" />
        </g>
      )}
      {fire && !out && (
        <g>
          <path d="M80 64Q70 90 50 110Q66 104 80 84Q94 104 110 110Q90 90 80 64Z" fill="#ff8a2e" opacity="0.85" />
          <path d="M80 70Q74 88 64 100Q74 96 80 84Q86 96 96 100Q86 88 80 70Z" fill="#ffe08a" />
        </g>
      )}
      {heads.map(([x, y, s], i) => (
        <DragonHead key={i} x={x} y={y} s={s} l={l} out={out} />
      ))}
      {l.sea && <path d="M0 144Q20 136 40 144T80 144T120 144T160 144V160H0Z" fill="#1b5a86" opacity="0.9" />}
    </g>
  )
}

export function Horse({ l, out }: { l: FigureLook; out: boolean }) {
  const mane = l.skin2 ?? dk(l.skin, 0.4)
  return (
    <g>
      <path d="M20 160Q24 130 46 124Q54 110 66 120Q80 112 94 120Q106 110 114 124Q136 130 140 160Z" fill={l.skin} {...O} />
      <path d="M44 128q6 -10 14 -2M100 126q8 -8 14 2" stroke={dk(l.skin, 0.2)} strokeWidth="2" fill="none" />
      <path d="M40 140H120L116 160H44Z" fill="#b3262a" {...O} strokeWidth={2} />
      <path d="M44 148H116" stroke="#e8c34a" strokeWidth="2" strokeDasharray="4 3" />
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${80 + s * 10} 50Q${80 + s * 30} 20 ${80 + s * 40} 0Q${80 + s * 26} 30 ${80 + s * 18} 54Z`} fill={l.skin} {...O} />
          <path d={`M${80 + s * 14} 46Q${80 + s * 28} 22 ${80 + s * 36} 8Q${80 + s * 26} 32 ${80 + s * 18} 50Z`} fill={dk(l.skin, 0.25)} />
        </g>
      ))}
      <path d="M62 60Q60 44 80 42Q100 44 98 60L100 96Q98 118 80 118Q62 118 60 96Z" fill={l.skin} {...O} />
      <path d="M92 48Q100 60 98 96Q98 112 90 116Q96 90 92 48Z" fill="#000" opacity="0.13" />
      <path d="M70 46Q74 30 80 40Q84 28 90 44Q84 52 80 50Q74 52 70 46Z" fill={mane} {...O} strokeWidth={2} />
      <ellipse cx="80" cy="104" rx="17" ry="13" fill={lt(l.skin, 0.25)} {...O} strokeWidth={2} />
      <ellipse cx="73" cy="104" rx="2.4" ry="3.4" fill={INK} />
      <ellipse cx="87" cy="104" rx="2.4" ry="3.4" fill={INK} />
      <path d={out ? 'M72 112q2.6 -3 5.2 0t5.2 0t5.2 0' : 'M72 111Q80 116 88 111'} fill="none" {...thin} strokeWidth={2} />
      <Eyes h={{ cx: 80, cy: 72, rx: 30, ry: 26 }} style={l.eyes ?? 'sly'} iris={l.iris} skin={l.skin} out={out} brow={mane} />
    </g>
  )
}

export function Roach({ l, out }: { l: FigureLook; out: boolean }) {
  const c = l.skin
  return (
    <g>
      <g stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {[-1, 1].map((s) => (
          <g key={s}>
            <path d={`M${80 + s * 30} 118L${80 + s * 54} 104L${80 + s * 64} 84`} />
            <path d={`M${80 + s * 34} 132L${80 + s * 62} 130L${80 + s * 74} 116`} />
            <path d={`M${80 + s * 30} 146L${80 + s * 56} 156L${80 + s * 60} 166`} />
          </g>
        ))}
      </g>
      <ellipse cx="80" cy="136" rx="38" ry="34" fill={c} {...O} />
      <path d="M80 104V170" stroke={INK} strokeWidth="2" />
      <ellipse cx="66" cy="124" rx="8" ry="14" fill="#fff" opacity="0.18" transform="rotate(20 66 124)" />
      {[-1, 1].map((s) => (
        <path key={s} d={`M${80 + s * 8} 62Q${80 + s * 20} 30 ${80 + s * 44} 14Q${80 + s * 60} 6 ${80 + s * 66} 22`} stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      ))}
      <Ball cx={80} cy={80} rx={24} ry={22} c={dk(c, 0.15)} />
      <Eyes h={{ cx: 80, cy: 80, rx: 24, ry: 22 }} style="angry" skin={c} out={out} brow={INK} />
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${80} 90Q${80 + s * 20} 86 ${80 + s * 34} 92Q${80 + s * 56} 104 ${80 + s * 64} 76Q${80 + s * 68} 58 ${80 + s * 56} 56Q${80 + s * 48} 58 ${80 + s * 52} 66`} stroke={INK} strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d={`M${80} 90Q${80 + s * 20} 86 ${80 + s * 34} 92Q${80 + s * 56} 104 ${80 + s * 64} 76Q${80 + s * 68} 58 ${80 + s * 56} 56Q${80 + s * 48} 58 ${80 + s * 52} 66`} stroke="#4a2a14" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <Mouth h={{ cx: 80, cy: 82, rx: 24, ry: 22 }} style={l.mouth ?? 'grin'} out={out} />
    </g>
  )
}

export function Bun({ out }: { out: boolean }) {
  const h: H = { cx: 80, cy: 98, rx: 30, ry: 28 }
  return (
    <g>
      <ellipse cx="80" cy="146" rx="46" ry="8" fill="#000" opacity="0.18" />
      <ellipse cx="80" cy="98" rx="46" ry="44" fill="#e8a83a" />
      <path d="M80 54A46 44 0 0 1 80 142A34 44 0 0 0 80 54Z" fill="#b8701e" opacity="0.5" />
      <path d="M36 110Q80 150 124 110Q118 138 80 142Q42 138 36 110Z" fill="#b8701e" opacity="0.45" />
      <ellipse cx="62" cy="72" rx="14" ry="8" fill="#fff6d0" opacity="0.45" transform="rotate(-25 62 72)" />
      {[[56, 62], [98, 66], [108, 90], [50, 118], [104, 122], [72, 132]].map(([x, y]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx="2.2" ry="1.2" fill="#fff3c8" transform={`rotate(${x! * 3} ${x} ${y})`} />
      ))}
      <ellipse cx="80" cy="98" rx="46" ry="44" fill="none" {...O} />
      <ellipse cx="57" cy="106" rx="7" ry="4.5" fill="#e0573a" opacity="0.4" />
      <ellipse cx="103" cy="106" rx="7" ry="4.5" fill="#e0573a" opacity="0.4" />
      <Eyes h={h} style="sly" skin="#e8a83a" out={out} brow="#7a4a14" />
      <Mouth h={h} style="smirk" out={out} />
    </g>
  )
}

export function Cloth({ out }: { out: boolean }) {
  const h: H = { cx: 80, cy: 112, rx: 28, ry: 18 }
  return (
    <g>
      <path d="M14 102Q46 86 80 98Q114 110 148 92L152 138Q120 154 84 142Q48 130 10 148Z" fill="#fbf7ee" {...O} />
      <path d="M20 106Q48 94 80 104Q112 114 142 98L146 132Q118 146 84 136Q50 126 16 140Z" fill="none" stroke="#b3262a" strokeWidth="2.5" />
      {[30, 52, 108, 128].map((x, i) => (
        <path key={x} d={`M${x} ${126 + (i % 2) * 3}l5 -6l5 6l-5 6z`} fill="#b3262a" />
      ))}
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${14 + i * 5} ${148 - i * 2.4}l-1 7`} stroke="#b3262a" strokeWidth="2" />)}
      <path d="M36 94Q36 76 54 76Q72 76 72 94Z" fill="#d8902a" {...O} strokeWidth={2} />
      <path d="M44 86q4 -4 8 0M54 84q4 -4 8 0" stroke="#8a5014" strokeWidth="1.5" fill="none" />
      <path d="M100 96Q100 112 116 112Q132 112 132 96Z" fill="#2f6db3" {...O} strokeWidth={2} />
      <ellipse cx="116" cy="96" rx="16" ry="4" fill="#c8402a" {...thin} />
      <path d="M110 88q-3 -6 0 -12M120 88q-3 -6 0 -12" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
      <ellipse cx="84" cy="98" rx="12" ry="7" fill="#c87a3a" {...O} strokeWidth={2} />
      <path d="M78 96l4 -3M84 96l4 -3" stroke="#7a4014" strokeWidth="1.5" />
      <Eyes h={h} style="angry" skin="#fbf7ee" out={out} />
      <Mouth h={h} style="grin" out={out} />
    </g>
  )
}

export function Washstand({ out }: { out: boolean }) {
  const h: H = { cx: 80, cy: 62, rx: 22, ry: 24 }
  return (
    <g>
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${80 + s * 34} 96Q${80 + s * 56} 84 ${80 + s * 62} 54L${80 + s * 72} 58Q${80 + s * 66} 96 ${80 + s * 40} 108Z`} fill="#fbf7ee" {...O} strokeWidth={2} />
          <path d={`M${80 + s * 58} 64L${80 + s * 68} 68M${80 + s * 54} 74L${80 + s * 64} 80`} stroke="#b3262a" strokeWidth="2.5" />
        </g>
      ))}
      <rect x="48" y="26" width="64" height="70" rx="10" fill="#e8e4dc" {...O} />
      <rect x="54" y="32" width="52" height="58" rx="8" fill="#cfe6ee" {...O} strokeWidth={1.6} />
      <path d="M60 38l10 -2M60 44l16 -4" stroke="#fff" strokeWidth="2" opacity="0.8" />
      <path d="M30 100H130L124 112H36Z" fill="#f4f1e8" {...O} />
      <rect x="40" y="112" width="80" height="48" fill="#e8e4dc" {...O} />
      <path d="M80 112V160M50 120H74V150H50ZM86 120H110V150H86Z" fill="none" stroke={INK} strokeWidth="1.6" />
      <circle cx="76" cy="136" r="2" fill={INK} />
      <circle cx="84" cy="136" r="2" fill={INK} />
      <path d="M112 112l6 -6h8l-2 6z" fill="#f0a0c0" {...thin} />
      <Eyes h={h} style="angry" skin="#cfe6ee" out={out} />
      <Nose h={h} style="tap" skin="#cfe6ee" />
      <Mouth h={{ ...h, cy: 66 }} style={out ? 'flat' : 'roar'} out={out} />
    </g>
  )
}

export function Snowman({ out }: { out: boolean }) {
  const h: H = { cx: 80, cy: 74, rx: 24, ry: 24 }
  return (
    <g>
      <g stroke="#5a3a1a" strokeWidth="3.5" strokeLinecap="round" fill="none">
        <path d="M44 130L16 104M28 116L18 120M116 130L144 102M132 114L140 106" />
      </g>
      <Ball cx={80} cy={142} rx={42} ry={36} c="#f6fbff" />
      <Ball cx={80} cy={74} rx={28} ry={27} c="#f6fbff" />
      {[124, 138, 152].map((y) => <circle key={y} cx="80" cy={y} r="3" fill={INK} />)}
      <path d="M50 98Q80 112 110 98L112 106Q80 120 48 106Z" fill="#b3262a" {...O} strokeWidth={2} />
      <path d="M96 104l8 26l8 -2l-6 -24z" fill="#b3262a" {...O} strokeWidth={2} />
      <path d="M54 52L62 30H98L106 52Z" fill="#8a8f98" {...O} transform="rotate(-10 80 44)" />
      <path d="M56 50L104 42" stroke="#5a5f68" strokeWidth="2" />
      <Eyes h={h} style="angry" skin="#f6fbff" out={out} />
      {!out && [-1, 1].map((s) => <circle key={s} cx={80 + s * 10} cy={72} r="3.6" fill={INK} />)}
      <path d="M80 78L104 84L80 86Z" fill="#f07a1a" {...O} strokeWidth={1.8} />
      {out ? (
        <path d="M70 92q2.5 -3 5 0t5 0t5 0" fill="none" {...thin} strokeWidth={2} />
      ) : (
        [-8, -4, 0, 4, 8].map((d) => <circle key={d} cx={80 + d} cy={92 + Math.abs(d) * -0.4} r="1.8" fill={INK} />)
      )}
    </g>
  )
}

export function Flame({ out }: { out: boolean }) {
  const h: H = { cx: 80, cy: 100, rx: 26, ry: 22 }
  return (
    <g>
      <circle cx="80" cy="100" r="64" fill="#ff8a2e" opacity="0.25" />
      <path d="M80 8Q92 38 108 30Q104 52 122 50Q114 70 134 76Q120 92 132 110Q122 150 80 152Q38 150 28 110Q40 92 26 76Q46 70 38 50Q56 52 52 30Q68 38 80 8Z" fill="#d8401e" {...O} />
      <path d="M80 36Q88 56 100 52Q98 70 114 74Q102 88 110 104Q104 140 80 142Q56 140 50 104Q58 88 46 74Q62 70 60 52Q72 56 80 36Z" fill="#ff8a2e" />
      <path d="M80 66Q86 80 94 78Q90 92 98 104Q92 132 80 132Q68 132 62 104Q70 92 66 78Q74 80 80 66Z" fill="#ffe08a" />
      <Eyes h={h} style="glow" glow="#fffbe8" skin="#ffe08a" out={out} brow="#8a1e0e" />
      <Mouth h={h} style="grin" out={out} />
    </g>
  )
}

export function Gloom({ out }: { out: boolean }) {
  const h: H = { cx: 80, cy: 80, rx: 28, ry: 24 }
  return (
    <g>
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${34 + i * 11} ${112 + (i % 2) * 8}l-3 12`} stroke="#9ab0c8" strokeWidth="2.2" strokeLinecap="round" />
      ))}
      <path d="M30 106Q12 104 16 86Q18 70 36 72Q36 48 60 50Q70 30 92 40Q112 34 118 56Q140 54 142 76Q150 96 130 106Z" fill="#7a8490" {...O} />
      <path d="M118 56Q140 54 142 76Q150 96 130 106H108Q132 90 118 56Z" fill="#000" opacity="0.13" />
      <ellipse cx="56" cy="62" rx="12" ry="6" fill="#fff" opacity="0.15" />
      <Eyes h={h} style="sleepy" skin="#7a8490" out={out} brow="#3a4048" />
      {!out && <path d="M64 82q-2 6 0 8q2 -2 0 -8z" fill="#9ad0f0" {...thin} strokeWidth={0.8} />}
      <Mouth h={h} style="frown" out={out} />
      <path d="M104 106l-8 18l8 -4l-4 14" stroke="#f6e05a" strokeWidth="3" fill="none" strokeLinejoin="round" />
    </g>
  )
}

export function Horseman({ out }: { out: boolean }) {
  const b = '#5f7f5a'
  const hi = '#a8c890'
  const lo = '#3f5a3c'
  const limb = (d: string, c = b) => (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth="11" />
      <path d={d} stroke={c} strokeWidth="7" />
    </g>
  )
  return (
    <g>
      <path d="M0 160L6 140L28 132L60 138L84 128L118 120L146 112L160 116V160Z" fill="#7a7068" {...O} />
      <path d="M84 128L118 120L146 112L150 124L112 134Z" fill="#958b82" />
      <path d="M96 132q8 -6 16 0t16 -2" stroke="#4a6a3a" strokeWidth="3" fill="none" strokeLinecap="round" />
      {limb('M120 102Q138 112 132 138', lo)}
      {limb('M104 106L106 120L100 130', lo)}
      {limb('M116 104L122 118L118 128')}
      {limb('M80 86L64 74L56 82', lo)}
      <path d="M102 62Q122 64 128 84Q124 96 116 98Q112 80 102 76Z" fill={lo} {...O} strokeWidth={2} />
      <ellipse cx="96" cy="96" rx="28" ry="15" transform="rotate(30 96 96)" fill={b} {...O} />
      <path d="M76 84Q94 80 116 98" stroke={hi} strokeWidth="2.5" fill="none" opacity="0.8" />
      {limb('M76 92L60 94L56 106')}
      <path d="M68 92Q62 66 56 48L72 40Q80 62 90 82Z" fill={b} {...O} />
      <path d="M72 40Q76 52 82 62Q86 70 90 82Q94 70 86 58Q82 46 76 38Z" fill={lo} {...O} strokeWidth={2} />
      <path d="M68 33L70 24L75 34Z" fill={b} {...O} strokeWidth={2} />
      <path d="M72 38Q68 32 62 34Q54 38 46 50Q41 56 43 61Q48 64 54 60Q62 54 68 50Q74 46 72 38Z" fill={b} {...O} />
      <path d="M62 36Q54 42 48 52" stroke={hi} strokeWidth="2" fill="none" opacity="0.8" />
      {out ? <path d="M58 41l4 4m0 -4l-4 4" stroke={INK} strokeWidth="1.8" /> : <circle cx="60" cy="43" r="1.8" fill={INK} />}
      <circle cx="46" cy="57" r="1.3" fill={INK} />
      {limb('M98 84L86 92L88 106')}
      <path d="M90 86L92 62Q98 54 106 60L106 86Z" fill={b} {...O} />
      <path d="M94 64Q96 74 94 84" stroke={hi} strokeWidth="2" fill="none" opacity="0.7" />
      <circle cx="99" cy="50" r="8" fill={b} {...O} />
      <path d="M92 47Q99 40 106 47" stroke="#8fb06a" strokeWidth="3" fill="none" strokeDasharray="2 1.5" />
      {limb('M96 64L78 58L64 54')}
      <circle cx="62" cy="54" r="3.5" fill={b} {...O} strokeWidth={1.8} />
    </g>
  )
}


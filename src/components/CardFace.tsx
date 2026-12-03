// A collectible card: rarity frame, an ornamented coloured field with the card's emblem, and its name.
import { Link } from 'react-router-dom'
import { cardById, type CardMeta } from '../lib/cards'
import { Ru } from './Md'

const FRAME: Record<string, string> = { common: '#8a6a3a', rare: '#2f6db3', epic: '#7b3fa6', legendary: '#d3a21c' }
const GEMS: Record<string, number> = { common: 1, rare: 2, epic: 3, legendary: 4 }

/** Ornament over the card's field: inner frame, corner diamonds, a folk border, and rays on the rarer cards. */
function Ornament({ frame, rays }: { frame: string; rays: boolean }) {
  return (
    <svg viewBox="0 0 50 50" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      {rays &&
        Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2
          const d = (r: number, k: number) => `${25 + Math.cos(a + k) * r} ${25 + Math.sin(a + k) * r}`
          return <path key={i} d={`M25 25L${d(40, -0.12)}L${d(40, 0.12)}Z`} fill="#fff" opacity="0.22" />
        })}
      <circle cx="25" cy="25" r="15" fill="#fff" opacity="0.3" />
      <rect x="2.5" y="2.5" width="45" height="45" rx="2" fill="none" stroke={frame} strokeWidth="0.8" opacity="0.7" />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} fill={frame} opacity="0.45">
          <path d={`M${7 + i * 4.5} 4.2l1 1l-1 1l-1 -1z`} />
          <path d={`M${7 + i * 4.5} 43.8l1 1l-1 1l-1 -1z`} />
        </g>
      ))}
      {[
        [2.5, 2.5],
        [47.5, 2.5],
        [2.5, 47.5],
        [47.5, 47.5],
      ].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x} ${y! - 2.5}l2.5 2.5l-2.5 2.5l-2.5 -2.5z`} fill={frame} />
      ))}
    </svg>
  )
}

/** The back of a card you haven't found: a patterned back in the rarity's colour. */
function CardBack({ frame, big }: { frame: string; big: boolean }) {
  return (
    <svg viewBox="0 0 50 70" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width="50" height="70" fill="var(--paper-2)" />
      {Array.from({ length: 7 }, (_, r) =>
        Array.from({ length: 5 }, (_, c) => (
          <path key={`${r}${c}`} d={`M${5 + c * 10} ${5 + r * 10}l4 4l-4 4l-4 -4z`} fill={frame} opacity="0.13" />
        )),
      )}
      <rect x="3" y="3" width="44" height="64" rx="2" fill="none" stroke={frame} strokeWidth="0.8" opacity="0.6" />
      <circle cx="25" cy="35" r={big ? 11 : 12} fill="var(--paper)" stroke={frame} strokeWidth="1" opacity="0.9" />
      <path d="M25 26l9 9l-9 9l-9 -9z" fill="none" stroke={frame} strokeWidth="0.8" opacity="0.6" />
    </svg>
  )
}

export function CardFace({ card, owned = true, size = 'sm' }: { card: CardMeta; owned?: boolean; size?: 'sm' | 'lg' }) {
  const frame = FRAME[card.rarity]!
  const big = size === 'lg'
  if (!owned)
    return (
      <div className={`relative flex aspect-[5/7] flex-col items-center justify-center overflow-hidden rounded-xl border-4 ${big ? 'w-56' : 'w-full'}`} style={{ borderColor: frame }}>
        <CardBack frame={frame} big={big} />
        <span className={`relative font-serif ${big ? 'text-5xl' : 'text-2xl'}`} style={{ color: frame }}>
          ?
        </span>
        <span className="absolute bottom-1 text-[0.6rem] uppercase tracking-wide text-ink-soft">{card.rarity}</span>
      </div>
    )
  const rays = card.rarity === 'epic' || card.rarity === 'legendary'
  return (
    <div
      className={`relative flex aspect-[5/7] flex-col overflow-hidden rounded-xl border-4 shadow-md ${big ? 'w-56' : 'w-full'} ${card.rarity === 'legendary' ? 'golden-card' : ''}`}
      style={{ borderColor: frame, background: `radial-gradient(circle at 50% 40%, hsl(${card.art.hue} 70% 92%), hsl(${card.art.hue} 50% 72%) 70%, hsl(${card.art.hue} 45% 58%))` }}
    >
      <div className="relative flex flex-1 items-center justify-center">
        <Ornament frame={frame} rays={rays} />
        <span className={`relative ${big ? 'text-7xl' : 'text-4xl'}`} style={{ filter: 'drop-shadow(0 2px 1px rgb(0 0 0 / 0.3))' }} aria-hidden="true">
          {card.art.icon}
        </span>
      </div>
      <div className="relative border-t-2 bg-paper/90 px-1 py-1 text-center leading-tight" style={{ borderColor: frame }}>
        <Ru className={`block font-serif ${big ? 'text-xl' : 'text-xs'}`}>{card.name.ru}</Ru>
        {big && <span className="text-sm text-ink-soft">{card.name.en}</span>}
      </div>
      <span className="absolute right-1 top-1 flex items-center gap-0.5 rounded px-1 text-[0.55rem] font-bold uppercase text-paper" style={{ background: frame }}>
        {big && card.rarity}
        <span aria-hidden={big ? 'true' : undefined} aria-label={big ? undefined : card.rarity} role={big ? undefined : 'img'}>
          {'◆'.repeat(GEMS[card.rarity] ?? 1)}
        </span>
      </span>
    </div>
  )
}

/** "You found a card" for milestone rewards. */
export function NewCard({ id }: { id: string }) {
  const found = cardById(id)
  if (!found) return null
  return (
    <Link to={`/card/${id}`} className="anim-pop mx-auto mt-3 flex max-w-xs items-center gap-3 rounded-xl border-2 border-gold bg-paper p-2 text-left">
      <div className="w-14 shrink-0">
        <CardFace card={found.card} />
      </div>
      <span>
        <span className="block text-xs font-bold uppercase text-gold">New card</span>
        <span className="block font-bold">{found.card.name.en}</span>
        <span className="text-xs text-ink-soft">Tap to read it</span>
      </span>
    </Link>
  )
}

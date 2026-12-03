import { useState } from 'react'
import { haptic } from '../audio/haptics'
import { sound } from '../audio/sound'
import { SKINS, TIER_RU, TIERS, type Loot, type Tier } from '../rewards/chest'
import { cardById } from '../lib/cards'
import { xpForLevel } from '../rewards/levels'
import type { SessionEnd } from '../rewards/service'
import { Ru } from './Md'
import { Bar, Button, Card, CountUp, Icon } from './ui'

const TIER_COLOR: Record<Tier, string> = { common: '#8a6a3a', rare: '#2f6db3', epic: '#7b3fa6', legendary: '#d3a21c' }

function lootText(l: Loot): string {
  switch (l.kind) {
    case 'xp':
      return `+${l.amount} XP`
    case 'freeze':
      return 'Streak freeze ❄'
    case 'boost':
      return `×${l.mult} XP for ${l.minutes} minutes`
    case 'skin': {
      const s = SKINS.find((x) => x.id === l.skin)
      return `New theme: ${s?.en ?? l.skin}`
    }
    case 'card':
      return `New card: ${cardById(l.card)?.card.name.en ?? l.card} 🃏`
  }
}

const BAND: Record<Tier, string> = { common: '#6a6f78', rare: '#d4dbe3', epic: '#e8c34a', legendary: '#fff0b0' }
const INK = '#2a1d0f'

/** The chest drawing: wood, metal straps and a lock, with gems on the better tiers; the lid swings open. */
function ChestArt({ tier, open }: { tier: Tier; open: boolean }) {
  const c = TIER_COLOR[tier]
  const band = BAND[tier]
  const gems = tier === 'epic' || tier === 'legendary'
  const o = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: 'round' } as const
  return (
    <svg viewBox="-12 -36 144 140" className="h-36 w-36" aria-hidden="true">
      <ellipse cx="60" cy="96" rx="50" ry="5" fill="#000" opacity="0.15" />
      {open && (
        <g className="anim-pop" style={{ transformOrigin: '60px 46px' }}>
          {Array.from({ length: 9 }, (_, i) => {
            const a = Math.PI * (1.08 + (i / 8) * 0.84)
            return <path key={i} d={`M60 46L${60 + Math.cos(a - 0.08) * 70} ${46 + Math.sin(a - 0.08) * 70}L${60 + Math.cos(a + 0.08) * 70} ${46 + Math.sin(a + 0.08) * 70}Z`} fill="#f6d77a" opacity="0.45" />
          })}
          <circle cx="60" cy="46" r="26" fill="#fff3c0" opacity="0.6" />
        </g>
      )}
      <rect x="12" y="46" width="96" height="44" rx="5" fill={c} {...o} />
      {tier === 'common' && [56, 66, 76].map((y) => <path key={y} d={`M14 ${y}H106`} stroke="#000" strokeWidth="1" opacity="0.25" />)}
      <rect x="86" y="46" width="22" height="44" rx="5" fill="#000" opacity="0.12" />
      {[26, 86].map((x) => (
        <rect key={x} x={x} y="46" width="9" height="44" fill={band} {...o} strokeWidth={2} />
      ))}
      {[[16, 52], [104, 52], [16, 84], [104, 84]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="2" fill={band} stroke={INK} strokeWidth="1" />
      ))}
      {open && (
        <g>
          <path d="M14 48H106V54H14Z" fill="#3a2414" />
          {[30, 44, 58, 72, 86].map((x, i) => (
            <ellipse key={x} cx={x} cy={48 - (i % 2) * 2} rx="6" ry="2.6" fill="#f0c35a" stroke={INK} strokeWidth="1" />
          ))}
        </g>
      )}
      <path d="M53 50H67V62Q60 68 53 62Z" fill={band} {...o} strokeWidth={2} />
      <circle cx="60" cy="56" r="2" fill={INK} />
      <path d="M60 57V61" stroke={INK} strokeWidth="1.6" />
      {gems && <circle cx="60" cy="74" r="4" fill={tier === 'legendary' ? '#b3262a' : '#2f8aa8'} stroke={INK} strokeWidth="1.5" />}
      <g style={{ transformOrigin: '12px 46px', transform: open ? 'rotate(-32deg) translate(-4px, -10px)' : 'none', transition: 'transform 0.45s cubic-bezier(.3,1.6,.6,1)' }}>
        <path d="M12 46Q12 18 60 16Q108 18 108 46Z" fill={c} {...o} />
        <path d="M88 20Q108 26 108 46H90Q92 30 88 20Z" fill="#000" opacity="0.12" />
        {[26, 86].map((x) => (
          <path key={x} d={`M${x} 46V23Q${x + 4.5} 20.5 ${x + 9} 21.5V46Z`} fill={band} {...o} strokeWidth={2} />
        ))}
        <rect x="10" y="42" width="100" height="6" rx="2" fill={band} {...o} strokeWidth={2} />
        <path d="M24 30Q40 22 58 21" stroke="#fff" strokeWidth="2.5" opacity="0.35" fill="none" strokeLinecap="round" />
        {gems && <path d="M60 22l5 6l-5 6l-5 -6z" fill={tier === 'legendary' ? '#2f8aa8' : '#b3262a'} stroke={INK} strokeWidth="1.5" />}
        {tier === 'legendary' && [[40, 30], [80, 30]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.6" fill="#fff" stroke={INK} strokeWidth="1" />)}
      </g>
    </svg>
  )
}

export function Chest({ tier, loot }: { tier: Tier; loot: Loot[] }) {
  const [open, setOpen] = useState(false)
  const color = TIER_COLOR[tier]
  const doOpen = () => {
    if (open) return
    setOpen(true)
    sound.chest(TIERS.indexOf(tier))
    if (tier === 'epic' || tier === 'legendary') haptic.big()
  }
  return (
    <div className="flex flex-col items-center gap-3">
      <button type="button" onClick={doOpen} className={open ? '' : 'anim-wobble'} aria-label={open ? 'Chest opened' : 'Open the chest'}>
        <ChestArt tier={tier} open={open} />
      </button>
      <p className="font-bold" style={{ color }}>
        <Ru>{`${TIER_RU[tier]} сунду́к`}</Ru> <span className="text-sm font-normal text-ink-soft">· {tier}</span>
      </p>
      {open ? (
        <ul className="space-y-1 text-center">
          {loot.map((l, i) => (
            <li key={i} className="anim-pop font-bold" style={{ animationDelay: `${i * 120}ms` }}>
              {lootText(l)}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-ink-soft">Tap to open</p>
      )}
    </div>
  )
}

export function SessionSummary({ end, onDone, onAgain, doneLabel = 'Home' }: { end: SessionEnd; onDone: () => void; onAgain?: () => void; doneLabel?: string }) {
  const { levelBefore: lb, levelAfter: la } = end
  const toNext = xpForLevel(la.level + 1) - xpForLevel(la.level) - la.into
  const teaser = la.nextRank
    ? `Level ${la.nextRank.minLevel} makes you ${la.nextRank.ru} (${la.nextRank.en}). ${toNext.toLocaleString('en')} XP to level ${la.level + 1}.`
    : `${toNext.toLocaleString('en')} XP to level ${la.level + 1}.`
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="text-center font-serif text-3xl">
        <Ru>Гото́во!</Ru> <span className="text-ink-soft">Session complete</span>
      </h1>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ['XP', <CountUp key="x" value={end.xp} />],
          ['Accuracy', <CountUp key="a" value={Math.round(end.accuracy * 100)} format={(n) => `${n}%`} />],
          ['Best combo', <CountUp key="c" value={end.bestCombo} />],
          ['Answered', <CountUp key="n" value={end.answered} />],
        ].map(([label, v]) => (
          <Card key={label as string} className="anim-rise text-center">
            <div className="text-2xl font-bold text-red">{v}</div>
            <div className="text-xs text-ink-soft">{label}</div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="flex items-baseline justify-between">
          <span>
            Level <b>{la.level}</b> · <Ru>{la.rank.ru}</Ru>
          </span>
          {la.level > lb.level && <span className="anim-pop font-bold text-gold">Level up!</span>}
        </div>
        <Bar value={la.progress} className="mt-2" />
        <p className="mt-2 text-sm text-ink-soft">{teaser}</p>
      </Card>

      <Card className="flex items-center gap-3">
        <Icon name="flame" filled className="h-8 w-8 text-red" />
        <div>
          <div className="font-bold">{end.streak.current}-day streak{end.streak.extended ? ' (+1)' : ''}</div>
          <div className="text-sm text-ink-soft">
            {end.streak.usedFreezes ? `A streak freeze covered ${end.streak.usedFreezes} missed day(s). ` : ''}
            {end.streak.earnedFreeze ? 'You earned a streak freeze for a full week. ' : ''}
            {!end.streak.extended && end.answered < 5 ? 'Answer at least 5 items in a session to count for the streak.' : ''}
          </div>
        </div>
      </Card>

      {end.chest ? (
        <Card className="py-6">
          <Chest tier={end.chest.tier} loot={end.chest.loot} />
        </Card>
      ) : (
        <p className="text-center text-sm text-ink-soft">Answer 8 or more items in a session to earn a chest.</p>
      )}

      {end.sets?.map((t) => (
        <Card key={t} className="anim-pop border-gold text-center font-bold">
          Card set complete: {t}! Bonus XP added.
        </Card>
      ))}

      {(end.achievements.length > 0 || end.quests.length > 0) && (
        <Card className="space-y-2">
          {end.achievements.map((a) => (
            <div key={a.id} className="anim-rise flex items-center gap-2">
              <Icon name="trophy" className="h-5 w-5 text-gold" />
              <Ru className="font-bold">{a.ru}</Ru>
              <span className="text-sm text-ink-soft">{a.en} · +{a.xp} XP</span>
            </div>
          ))}
          {end.quests.map((q) => (
            <div key={q.id} className="anim-rise flex items-center gap-2">
              <Icon name="check" className="h-5 w-5 text-good" />
              <span>{q.text}</span>
              <span className="text-sm text-ink-soft">+{q.xp} XP</span>
            </div>
          ))}
        </Card>
      )}

      <div className="grid grid-cols-2 gap-3">
        <Button variant="secondary" onClick={onDone}>
          {doneLabel}
        </Button>
        {onAgain && <Button onClick={onAgain}>Another session</Button>}
      </div>
    </div>
  )
}

// Your town: each building grows with one part of your learning (see engine/town.ts).
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BUILDINGS, MAX_LEVEL, townRank, townState, type BuildingState } from '../engine/town'
import { loadVocabulary } from '../lib/plan'
import { bumpStatsExternal, getProfile, getStats } from '../rewards/service'
import { Ru } from '../components/Md'
import { BuildingArt, TownScene } from '../components/TownArt'
import { Bar, Card } from '../components/ui'

async function loadMetrics(): Promise<Record<string, number>> {
  const [s, p, vocab] = await Promise.all([getStats(), getProfile(), loadVocabulary()])
  const v = (k: string) => s[k] ?? 0
  return {
    streak: p.streak.longest,
    reviews: v('reviews'),
    words: vocab.known,
    units: v('units'),
    stories: v('stories'),
    listening: v('dictationPerfect'),
    trainers: v('trainerSessions'),
    games: v('arcadeRuns') + v('speedRounds') + v('crosswords'),
    bosses: v('bosses'),
    cards: p.cards.length,
  }
}

export default function Town() {
  const [state, setState] = useState<BuildingState[] | null>(null)
  useEffect(() => {
    void loadMetrics().then((m) => {
      const st = townState(m)
      setState(st)
      void bumpStatsExternal({}, { townLevels: st.reduce((a, b) => a + b.level, 0) })
    })
  }, [])
  if (!state) return <p className="py-12 text-center text-ink-soft">Walking into town…</p>
  const total = state.reduce((a, b) => a + b.level, 0)
  const [, rankRu, rankEn] = townRank(total)
  return (
    <div className="space-y-4">
      <Card>
        <h1 className="font-serif text-3xl">Your town</h1>
        <div className="my-2 overflow-hidden rounded-xl border-2 border-line">
          <TownScene buildings={state.map((s) => ({ id: s.building.id, color: s.building.color, level: s.level }))} />
        </div>
        <p className="text-lg">
          <Ru className="font-bold text-red">{rankRu}</Ru> <span className="text-ink-soft">· {rankEn}</span>
        </p>
        <Bar value={total / (BUILDINGS.length * MAX_LEVEL)} className="mt-2" color="bg-good" />
        <p className="mt-1 text-sm text-ink-soft">
          {total} / {BUILDINGS.length * MAX_LEVEL} building levels. Each building grows with one part of your Russian; an empty plot is something you haven't tried yet.
        </p>
      </Card>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {state.map(({ building: b, value, level, next }) => (
          <Link key={b.id} to={b.to} className="rounded-xl border-2 border-line bg-paper-2 p-2 text-center transition hover:border-red active:scale-[0.98]">
            <BuildingArt id={b.id} color={b.color} level={level} />
            <Ru className="block font-serif text-lg">{b.ru}</Ru>
            <span className="block text-xs text-ink-soft">{b.en}</span>
            <span className="mt-1 flex justify-center gap-0.5" aria-label={`level ${level} of ${MAX_LEVEL}`}>
              {Array.from({ length: MAX_LEVEL }, (_, i) => (
                <span key={i} className={`h-1.5 w-4 rounded-full ${i < level ? 'bg-gold' : 'bg-line'}`} />
              ))}
            </span>
            <span className="mt-1 block text-xs text-ink-soft">{next !== undefined ? `${value.toLocaleString('en')} / ${next.toLocaleString('en')} ${b.label}` : `Complete: ${value.toLocaleString('en')} ${b.label}`}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

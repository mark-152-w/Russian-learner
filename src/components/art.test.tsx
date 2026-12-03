import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { BossArt, hasHandMadeLook } from './BossArt'
import { BuildingArt, TownScene } from './TownArt'
import { BUILDINGS, MAX_LEVEL } from '../engine/town'
import { loadUnits } from '../lib/content'

describe('drawings', () => {
  it('every unit boss has its own portrait, and every portrait renders', async () => {
    const arts = (await loadUnits()).flatMap((u) => (u.boss ? [u.boss.art] : []))
    expect(arts.length).toBeGreaterThan(60)
    for (const art of arts) {
      expect(hasHandMadeLook(art), art).toBe(true)
      for (const defeated of [false, true]) expect(renderToStaticMarkup(<BossArt art={art} defeated={defeated} />)).toContain('<svg')
    }
    expect(renderToStaticMarkup(<BossArt art="boss-999" />)).toContain('<svg')
  })

  it('every building renders at every level, and the town scene renders', () => {
    for (const b of BUILDINGS)
      for (let level = 0; level <= MAX_LEVEL; level++) expect(renderToStaticMarkup(<BuildingArt id={b.id} color={b.color} level={level} />)).toContain('<svg')
    const svg = renderToStaticMarkup(<TownScene buildings={BUILDINGS.map((b) => ({ id: b.id, color: b.color, level: 3 }))} />)
    expect(svg).toContain('10 of 10 buildings')
  })
})

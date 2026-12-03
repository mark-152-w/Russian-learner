// Boss portraits: a framed medallion with a scene behind each boss. Each boss is one line of data (who they are,
// what they wear and hold, where they live) drawn from the parts in bossParts.tsx and bossFigures.tsx.
import { useId } from 'react'
import { Ball, Beard, Body, dk, Eyes, Hat, HairBack, HairFront, INK, Mouth, Nose, O, SceneArt, sparkle, type BeardStyle, type HairStyle, type NoseStyle, type Outfit, type Scene } from './bossParts'
import { Bear, Bird, Bun, Cat, Cloth, Dragon, Flame, Frog, Gloom, Horse, Horseman, PropBack, PropFront, Roach, Snowman, Washstand, Wolf, type FigureLook, type Prop } from './bossFigures'

type Kind = 'person' | 'cat' | 'bear' | 'wolf' | 'frog' | 'bird' | 'dragon' | 'horse' | 'roach' | 'bun' | 'cloth' | 'washstand' | 'snowman' | 'flame' | 'gloom' | 'horseman'

interface Look extends Omit<FigureLook, 'outfit'> {
  kind: Kind
  scene: Scene
  outfit?: Outfit
  cloth?: string
  trim?: string
  face?: 'round' | 'long' | 'wide' | 'narrow'
  hair?: [HairStyle, string]
  beard?: [BeardStyle, string]
  nose?: NoseStyle
  ears?: 'pointy' | 'fins' | 'none'
  cheeks?: boolean
  wrinkles?: boolean
  body?: 'mortar' | 'plate' | 'lion' | 'wisp'
  lip?: string
  props?: Prop[]
  fire?: boolean
}

const LOOKS: Record<string, Look> = {
  // A2: Russian folk tales
  'boss-01': { kind: 'person', scene: 'room', skin: '#e0a878', outfit: 'shirt', cloth: '#b3402e', trim: '#e8c34a', hair: ['wild', '#8a6a4a'], beard: ['full', '#a8906e'], eyes: 'sly', nose: 'big', mouth: 'smirk', cheeks: true, props: ['candle'] },
  'boss-02': { kind: 'person', scene: 'forest', skin: '#b08a5a', outfit: 'rags', cloth: '#4a6a2a', face: 'long', hair: ['wild', '#5a7a2a'], beard: ['long', '#7a9a4a'], hat: ['branches', ''], eyes: 'glow', glow: '#b8f05a', nose: 'pointy', mouth: 'grin', ears: 'pointy', props: ['leaves'] },
  'boss-03': { kind: 'person', scene: 'swamp', skin: '#9ab07a', outfit: 'rags', cloth: '#5a6a4a', face: 'narrow', hair: ['wild', '#3a4a2a'], eyes: 'round', iris: '#c8a020', nose: 'long', mouth: 'tooth', ears: 'pointy', wrinkles: true, props: ['spindle'] },
  'boss-04': { kind: 'person', scene: 'water', skin: '#86b8a6', outfit: 'mail', cloth: '#2d6a7a', face: 'wide', hair: ['tufts', '#3f7a5a'], beard: ['long', '#4a8a5a'], hat: ['crown', '', '#c8b04a'], eyes: 'round', nose: 'big', mouth: 'frown', ears: 'fins', cheeks: true, props: ['bubbles'] },
  'boss-05': { kind: 'person', scene: 'hut', skin: '#c9a27e', outfit: 'rags', cloth: '#5b4a3f', face: 'narrow', hair: ['wild', '#9a948a'], hat: ['kerchief', '#8e2a2a', '#e8c34a'], eyes: 'angry', nose: 'hook', mouth: 'tooth', wrinkles: true, body: 'mortar', props: ['mortar'] },
  'boss-06': { kind: 'person', scene: 'forest', skin: '#d1a574', outfit: 'kaftan', cloth: '#6b4e2e', trim: '#b3402e', hair: ['wild', '#2a1d14'], beard: ['forked', '#2a1d14'], hat: ['cap', '#3a5a2a', '#b3402e'], eyes: 'sly', nose: 'big', mouth: 'o', cheeks: true, props: ['notes'] },
  'boss-07': { kind: 'person', scene: 'castle', skin: '#cfcbbf', outfit: 'armor', cloth: '#3a3542', face: 'narrow', beard: ['long', '#bfb8a8'], hat: ['ironcrown', ''], eyes: 'hollow', glow: '#7fe07f', nose: 'pointy', mouth: 'grin', wrinkles: true, props: ['sword'] },
  'boss-08': { kind: 'dragon', scene: 'mountain', skin: '#4f9a3a', skin2: '#d8e08a', heads: 3 },
  'boss-09': { kind: 'person', scene: 'night', skin: '#a8a39a', outfit: 'rags', cloth: '#55524d', face: 'wide', hair: ['wild', '#3a3632'], eyes: 'one', iris: '#b3262a', nose: 'big', mouth: 'fangs', wrinkles: true },
  'boss-10': { kind: 'cloth', scene: 'room', skin: '#fbf7ee' },
  'boss-11': { kind: 'person', scene: 'snow', skin: '#eef5fa', outfit: 'gown', cloth: '#b8d8ee', trim: '#ffffff', face: 'narrow', hair: ['wave', '#f4fbff'], eyes: 'sly', iris: '#5aa0d8', nose: 'pointy', mouth: 'lips', lip: '#6a8ac0', body: 'wisp', props: ['flakes'] },
  'boss-12': { kind: 'person', scene: 'snow', skin: '#f0c9a8', outfit: 'fur', cloth: '#b3262a', trim: '#ffffff', hair: ['long', '#eef2f6'], beard: ['long', '#f8f8f8'], hat: ['frost', '#b3262a', '#ffffff'], eyes: 'sly', nose: 'big', mouth: 'smile', cheeks: true, props: ['staffStar'] },
  'boss-13': { kind: 'bird', scene: 'night', skin: '#f08a1c', skin2: '#f6c344', glow: '#ffd27a', eyes: 'angry' },
  'boss-14': { kind: 'frog', scene: 'swamp', skin: '#5f9f3a', skin2: '#d8e8a0', hat: ['crown', '', '#e8c34a'] },
  'boss-15': { kind: 'wolf', scene: 'forest', skin: '#6d6f73', skin2: '#cfcac0', glow: '#f6c344' },
  'boss-16': { kind: 'person', scene: 'night', skin: '#b8a07e', outfit: 'rags', cloth: '#3d2f2a', face: 'narrow', hair: ['wild', '#c8c2b8'], hat: ['kerchief', '#2f4a8a', '#e8c34a'], eyes: 'glow', glow: '#a8f05a', nose: 'hook', mouth: 'tooth', wrinkles: true, props: ['broom'] },
  'boss-17': { kind: 'person', scene: 'fire', skin: '#7d9a5c', outfit: 'armor', cloth: '#2f4a2c', face: 'long', hat: ['helmet', '#8d8f94', '#c8a24a'], eyes: 'slit', glow: '#f6e05a', nose: 'pointy', mouth: 'fangs', beard: ['goatee', '#2f4a2c'], props: ['wingsDragon', 'sabre'] },
  'boss-18': { kind: 'person', scene: 'dungeon', skin: '#d6d2c4', outfit: 'cape', cloth: '#221d29', trim: '#7fe07f', face: 'narrow', beard: ['forked', '#c8c2b0'], hat: ['ironcrown', ''], eyes: 'hollow', glow: '#ff5a3a', nose: 'pointy', mouth: 'smirk', wrinkles: true, props: ['egg'] },
  'boss-19': { kind: 'dragon', scene: 'burning', skin: '#a83a26', skin2: '#f0c070', heads: 3, fire: true },
  'boss-20': { kind: 'bear', scene: 'forest', skin: '#6b4423', skin2: '#c8a070', outfit: 'fur', cloth: '#8e1c1c', trim: '#f4f1e8', hat: ['crown', '', '#e8c34a'], props: ['mace'] },
  // B1: tales and books
  'boss-21': { kind: 'cat', scene: 'night', skin: '#4a4a62', skin2: '#9a9ab8', stripes: '#2a2a3a', glow: '#8af06a', props: ['chain'] },
  'boss-22': { kind: 'person', scene: 'water', skin: '#dcefe8', outfit: 'gown', cloth: '#3a9a8a', trim: '#fbf7ee', face: 'narrow', hair: ['wave', '#2f8a5a'], hat: ['flowers', '#fbf7ee'], eyes: 'sly', iris: '#2f8a8a', nose: 'pointy', mouth: 'lips', lip: '#5a9aa0', props: ['pearls', 'tail'] },
  'boss-23': { kind: 'dragon', scene: 'sea', skin: '#2f6f7a', skin2: '#9fd0c0', heads: 3, sea: true },
  'boss-24': { kind: 'person', scene: 'night', skin: '#c2d09a', outfit: 'robe', cloth: '#2b2433', trim: '#7a3a8a', face: 'narrow', hair: ['long', '#1a1a1a'], hat: ['witch', '#2b2433', '#7a3a8a'], eyes: 'glow', glow: '#c8f05a', nose: 'hook', mouth: 'grin', props: ['cauldron'] },
  'boss-25': { kind: 'person', scene: 'castle', skin: '#ddd6d4', outfit: 'cape', cloth: '#1a1418', trim: '#b3262a', face: 'long', hair: ['slick', '#1a1418'], eyes: 'glow', glow: '#ff4a3a', nose: 'pointy', mouth: 'fangs', ears: 'pointy', props: ['wingsBat'] },
  'boss-26': { kind: 'person', scene: 'bath', skin: '#e8a080', outfit: 'plain', cloth: '#a8704a', hair: ['wild', '#7a5a3a'], beard: ['full', '#8a6a4a'], hat: ['kolpak', '#ece2cf', '#c8b090'], eyes: 'sly', nose: 'big', mouth: 'grin', cheeks: true, props: ['venik', 'steam'] },
  'boss-27': { kind: 'person', scene: 'field', skin: '#f6ead0', outfit: 'gown', cloth: '#fbf7ee', trim: '#c8a24a', face: 'long', hair: ['long', '#f0d890'], hat: ['flowers', '#d8402a'], eyes: 'glow', glow: '#e8a01a', nose: 'pointy', mouth: 'flat', props: ['sickle'] },
  'boss-28': { kind: 'bird', scene: 'study', skin: '#2a2a2e', eyes: 'round', props: ['medal'] },
  'boss-29': { kind: 'person', scene: 'mountain', skin: '#ecdcca', outfit: 'malachite', cloth: '#2f8a5a', trim: '#e8c34a', face: 'narrow', hair: ['braids', '#2a1a10'], hat: ['kokoshnik', '#2f8a5a', '#e8c34a'], eyes: 'sly', iris: '#2fa06a', nose: 'pointy', mouth: 'lips', cheeks: true, props: ['lizard', 'gems'] },
  'boss-30': { kind: 'person', scene: 'stage', skin: '#d39b7a', outfit: 'kaftan', cloth: '#5a2a1a', trim: '#c8a24a', face: 'wide', hair: ['wild', '#1a1410'], beard: ['huge', '#1a1410'], eyes: 'angry', nose: 'big', mouth: 'grin', cheeks: true, props: ['whip'] },
  'boss-31': { kind: 'person', scene: 'ice', skin: '#eef6fb', outfit: 'fur', cloth: '#a9cde6', trim: '#ffffff', face: 'narrow', hair: ['long', '#f0f6ff'], hat: ['icecrown', ''], eyes: 'sly', iris: '#5aa0d8', nose: 'pointy', mouth: 'lips', lip: '#7a9ac8', props: ['flakes'] },
  'boss-32': { kind: 'person', scene: 'street', skin: '#e8c8b4', outfit: 'lace', cloth: '#2b2b2b', trim: '#b3262a', face: 'narrow', hair: ['bun', '#9a948a'], hat: ['smallhat', '#2b2b2b', '#d8402a'], eyes: 'sly', nose: 'pointy', mouth: 'smirk', wrinkles: true, cheeks: true, props: ['rat', 'handbag'] },
  'boss-33': { kind: 'person', scene: 'sea', skin: '#c58b5a', outfit: 'vest', cloth: '#3a2f22', trim: '#b3262a', face: 'wide', hair: ['wild', '#1a1410'], beard: ['full', '#1a1410'], hat: ['bandana', '#b3262a'], eyes: 'angry', nose: 'big', mouth: 'grin', props: ['sabre'] },
  'boss-34': { kind: 'roach', scene: 'road', skin: '#7a3d1f' },
  'boss-35': { kind: 'washstand', scene: 'tiles', skin: '#e8e4dc' },
  'boss-36': { kind: 'person', scene: 'city', skin: '#d6cfbf', outfit: 'suit', cloth: '#2a2a30', trim: '#6a1a1a', face: 'long', hair: ['slick', '#1a1410'], hat: ['beret', '#1f1a2b'], eyes: 'mismatch', iris: '#3fa05a', nose: 'pointy', mouth: 'smirk', props: ['cane'] },
  'boss-37': { kind: 'cat', scene: 'night', skin: '#2b2b2b', skin2: '#4a4a4a', glow: '#f6c344', mouth: 'fangs', props: ['bow', 'primus'] },
  'boss-38': { kind: 'person', scene: 'sand', skin: '#e0b98c', outfit: 'robe', cloth: '#7a3b6b', trim: '#e8c34a', beard: ['long', '#f4f1e8'], hat: ['turban', '#f4f1e8', '#e8c34a'], eyes: 'sly', nose: 'big', mouth: 'smile', wrinkles: true, props: ['lamp'] },
  'boss-39': { kind: 'person', scene: 'sky', skin: '#f2cba8', outfit: 'shirt', cloth: '#3f6fa8', trim: '#e8c34a', face: 'wide', hair: ['short', '#d8602a'], eyes: 'round', nose: 'button', mouth: 'grin', cheeks: true, props: ['propeller'] },
  'boss-40': { kind: 'bear', scene: 'castle', skin: '#5a3a1f', skin2: '#b08860', outfit: 'kaftan', cloth: '#8e1c1c', trim: '#e8c34a', hat: ['boyar', '#6a4a2a', '#8e1c1c'], props: ['mace'] },
  // B2: literature and the modern world
  'boss-41': { kind: 'person', scene: 'lab', skin: '#e8d0b8', face: 'long', hair: ['slick', '#8a8a8a'], beard: ['goatee', '#8a8a8a'], eyes: 'round', nose: 'pointy', mouth: 'frown', body: 'plate', props: ['tubes'] },
  'boss-42': { kind: 'person', scene: 'forest', skin: '#b8c0c8', outfit: 'tin', cloth: '#9aa4ae', face: 'long', hat: ['funnel', '#9aa4ae'], eyes: 'round', nose: 'pointy', mouth: 'flat', ears: 'none', props: ['axe'] },
  'boss-43': { kind: 'person', scene: 'dungeon', skin: '#ccc4da', outfit: 'robe', cloth: '#4a2a6a', trim: '#e8c34a', face: 'long', beard: ['long', '#5a5a6a'], hat: ['wizard', '#4a2a6a', '#e8c34a'], eyes: 'glow', glow: '#c87aff', nose: 'hook', mouth: 'grin', props: ['staffOrb'] },
  'boss-44': { kind: 'person', scene: 'street', skin: '#e8c0a0', outfit: 'plain', cloth: '#6a5a8a', face: 'round', hat: ['kerchief', '#c8402a', '#fbf7ee'], eyes: 'sly', nose: 'button', mouth: 'smirk', wrinkles: true, cheeks: true, props: ['speech'] },
  'boss-45': { kind: 'person', scene: 'office', skin: '#e8c4a0', outfit: 'uniform', cloth: '#2f4a6a', trim: '#e8c34a', face: 'wide', hair: ['tufts', '#6a5a4a'], beard: ['moustache', '#6a5a4a'], eyes: 'specs', nose: 'big', mouth: 'frown', cheeks: true, props: ['papers', 'medal'] },
  'boss-46': { kind: 'person', scene: 'vault', skin: '#d8c0a0', outfit: 'armor', cloth: '#6b6f78', face: 'long', hair: ['short', '#bfb8a8'], beard: ['goatee', '#bfb8a8'], eyes: 'sly', iris: '#c8a020', nose: 'hook', mouth: 'smirk', wrinkles: true, props: ['chest'] },
  'boss-47': { kind: 'cat', scene: 'field', skin: '#b08a5a', skin2: '#f0e0c0', stripes: '#6a5030', outfit: 'stripes', eyes: 'sly', glow: '#9ad04a' },
  'boss-48': { kind: 'snowman', scene: 'snow', skin: '#f6fbff' },
  'boss-49': { kind: 'person', scene: 'sky', skin: '#f0c8a0', outfit: 'uniform', cloth: '#2a5a3a', trim: '#e8c34a', hair: ['curly', '#f4f1e8'], beard: ['curled', '#8a6a4a'], hat: ['tricorn', '#2a2a2a', '#e8c34a'], eyes: 'sly', nose: 'pointy', mouth: 'smirk', cheeks: true, props: ['cannonball'] },
  'boss-50': { kind: 'horse', scene: 'night', skin: '#c08a4a', skin2: '#6a3a1a', eyes: 'sly' },
  'boss-51': { kind: 'flame', scene: 'burning', skin: '#ff8a2e' },
  'boss-52': { kind: 'person', scene: 'office', skin: '#e0c8a8', outfit: 'uniform', cloth: '#4a5a3a', trim: '#c8a24a', face: 'narrow', hair: ['slick', '#3a2a1a'], beard: ['moustache', '#3a2a1a'], eyes: 'sly', nose: 'pointy', mouth: 'smirk', props: ['quill', 'medal'] },
  'boss-53': { kind: 'person', scene: 'cosmos', skin: '#dcd4e4', outfit: 'robe', cloth: '#2a1a3a', trim: '#6a4a9a', face: 'long', hair: ['long', '#1a1020'], eyes: 'glow', glow: '#d0b0ff', nose: 'pointy', mouth: 'frown', props: ['wingsDark', 'stars'] },
  'boss-54': { kind: 'gloom', scene: 'storm', skin: '#7a8490' },
  'boss-55': { kind: 'person', scene: 'night', skin: '#3a3a42', outfit: 'armor', cloth: '#2a2a30', hat: ['greathelm', '#3a3a42', '#8e1c1c'], ears: 'none', eyes: 'angry', nose: 'none', mouth: 'flat', props: ['sword'] },
  // C1: classics
  'boss-56': { kind: 'person', scene: 'vault', skin: '#d8c0a0', outfit: 'robe', cloth: '#3a3020', trim: '#8a7a4a', face: 'narrow', hair: ['tufts', '#c8c0b0'], beard: ['goatee', '#c8c0b0'], hat: ['skullcap', '#2a2a2a'], eyes: 'specs', nose: 'hook', mouth: 'smirk', wrinkles: true, props: ['coins', 'abacus'] },
  'boss-57': { kind: 'person', scene: 'study', skin: '#f0c8a8', outfit: 'robe', cloth: '#3a5a8a', trim: '#e8c34a', beard: ['full', '#f4f1e8'], hat: ['nightcap', '#3a5a8a', '#f4f1e8'], eyes: 'kind', nose: 'big', mouth: 'smile', cheeks: true, props: ['book'] },
  'boss-58': { kind: 'person', scene: 'office', skin: '#e8d0b8', outfit: 'suit', cloth: '#3a3a42', trim: '#8e1c1c', face: 'long', hair: ['slick', '#2a2a2a'], eyes: 'specs', nose: 'button', mouth: 'flat', props: ['stamp', 'papers'] },
  'boss-59': { kind: 'person', scene: 'salon', skin: '#ece4dc', outfit: 'lace', cloth: '#2a2a3a', trim: '#c8a24a', face: 'narrow', hair: ['curly', '#d8d4cc'], hat: ['lacecap', '#f6f1e6', '#2a2a3a'], eyes: 'sly', nose: 'pointy', mouth: 'smirk', wrinkles: true, props: ['card'] },
  'boss-60': { kind: 'person', scene: 'forge', skin: '#e0b080', outfit: 'shirt', cloth: '#a83a2a', trim: '#e8c34a', hair: ['short', '#a87a3a'], beard: ['full', '#a87a3a'], hat: ['headband', '#6a4a2a'], eyes: 'sly', nose: 'button', mouth: 'smirk', cheeks: true, props: ['hammer'] },
  'boss-61': { kind: 'horseman', scene: 'city', skin: '#5f7f5a' },
  'boss-62': { kind: 'person', scene: 'sand', skin: '#d8a86a', cloth: '#c8945a', hat: ['nemes', '#2f5aa8', '#e8c34a'], eyes: 'calm', nose: 'pointy', mouth: 'flat', ears: 'none', body: 'lion' },
  'boss-63': { kind: 'person', scene: 'dawn', skin: '#f6dcc8', outfit: 'gown', cloth: '#fbf7ee', trim: '#c8a24a', face: 'narrow', hair: ['wave', '#a85a2a'], hat: ['laurel', '#6aa046'], eyes: 'calm', nose: 'pointy', mouth: 'lips', cheeks: true, props: ['lyre', 'stars'] },
  'boss-64': { kind: 'person', scene: 'dungeon', skin: '#d8c8b0', outfit: 'robe', cloth: '#8e1c1c', trim: '#e8c34a', face: 'narrow', hat: ['hood', '#2a2020'], eyes: 'hollow', glow: '#ffcf4a', nose: 'hook', mouth: 'frown', wrinkles: true, ears: 'none', props: ['torch'] },
  'boss-65': { kind: 'bear', scene: 'night', skin: '#4a3a2a', skin2: '#8a7058', eyes: 'glow', glow: '#ff5a3a', mouth: 'roar', props: ['flakes'] },
  // A1
  'boss-66': { kind: 'bun', scene: 'road', skin: '#e8a83a' },
}

const FACES = { round: [23, 25], long: [20, 28], wide: [26, 24], narrow: [19, 26] } as const

function Person({ l, out }: { l: Look; out: boolean }) {
  const [rx, ry] = FACES[l.face ?? 'round']
  const h = { cx: 80, cy: 72, rx, ry }
  const skin = l.skin
  const hat = l.hat?.[0]
  const hairHidden = hat === 'kerchief' || hat === 'hood' || hat === 'nemes' || hat === 'greathelm' || hat === 'lacecap'
  const backHidden = hat === 'hood' || hat === 'nemes' || hat === 'greathelm'
  const cloth = l.cloth ?? '#5a5a5a'
  return (
    <g>
      {l.props?.map((p) => <PropBack key={p} p={p} ctx={{ skin, glow: l.glow ?? '#c87aff' }} />)}
      {l.hair && !backHidden && <HairBack h={h} style={l.hair[0]} c={l.hair[1]} />}
      {l.body !== 'lion' && <path d={`M${80 - rx * 0.36} ${h.cy + ry - 8}V${l.body === 'plate' ? 112 : 108}H${80 + rx * 0.36}V${h.cy + ry - 8}`} fill={dk(skin, 0.14)} {...O} strokeWidth={2} />}
      {l.body === 'lion' ? (
        <g>
          <path d="M14 160Q10 118 40 108Q60 102 80 108Q100 102 120 108Q150 118 146 160Z" fill={cloth} {...O} />
          <path d="M112 110Q140 120 146 160H126Q126 130 112 110Z" fill="#000" opacity="0.13" />
          {[-1, 1].map((s) => (
            <g key={s}>
              <path d={`M${80 + s * 14} 160V138Q${80 + s * 14} 130 ${80 + s * 26} 130H${80 + s * 50}Q${80 + s * 60} 130 ${80 + s * 60} 142V160Z`} fill={dk(cloth, 0.05)} {...O} />
              {[0, 1, 2].map((i) => <path key={i} d={`M${80 + s * (40 + i * 6)} 160v-6`} stroke={INK} strokeWidth="1.5" />)}
            </g>
          ))}
          <path d="M58 104L80 120L102 104" fill={l.hat?.[2] ?? '#e8c34a'} {...O} strokeWidth={2} />
        </g>
      ) : l.body === 'wisp' ? (
        <g opacity="0.9">
          <path d="M30 160Q26 130 46 114Q62 104 80 104Q98 104 114 114Q138 132 130 160Q120 148 108 156Q96 146 84 158Q72 146 60 158Q48 146 30 160Z" fill={cloth} {...O} />
          <path d="M44 132q20 -10 34 4t36 -2M50 148q16 -8 30 2" stroke="#fff" strokeWidth="2.5" fill="none" opacity="0.7" />
        </g>
      ) : l.body === 'plate' ? (
        <g>
          <path d="M66 140L60 160H100L94 140Z" fill="#5a5f68" {...O} />
          <rect x="74" y="116" width="12" height="26" fill="#8a8f98" {...O} strokeWidth={2} />
          <ellipse cx="80" cy="114" rx="40" ry="8" fill="#cfeef0" fillOpacity="0.6" {...O} />
          <path d="M50 112q30 -6 60 0" stroke="#fff" strokeWidth="2" opacity="0.8" fill="none" />
        </g>
      ) : (
        <Body outfit={l.outfit ?? 'plain'} c={cloth} c2={l.trim} skin={skin} />
      )}
      {l.ears !== 'none' &&
        !hairHidden &&
        [-1, 1].map((s) =>
          l.ears === 'pointy' ? (
            <path key={s} d={`M${80 + s * (rx - 2)} ${h.cy - 4}L${80 + s * (rx + 12)} ${h.cy - 16}L${80 + s * (rx - 1)} ${h.cy + 8}Z`} fill={skin} {...O} strokeWidth={2} />
          ) : l.ears === 'fins' ? (
            <path key={s} d={`M${80 + s * (rx - 2)} ${h.cy - 6}L${80 + s * (rx + 14)} ${h.cy - 12}L${80 + s * (rx + 10)} ${h.cy + 2}L${80 + s * (rx + 12)} ${h.cy + 10}L${80 + s * (rx - 2)} ${h.cy + 8}Z`} fill="#4c9aa8" {...O} strokeWidth={2} />
          ) : (
            <ellipse key={s} cx={80 + s * rx} cy={h.cy + 2} rx="4.5" ry="6.5" fill={dk(skin, 0.06)} {...O} strokeWidth={2} />
          ),
        )}
      <Ball cx={80} cy={h.cy} rx={rx} ry={ry} c={skin} />
      {l.cheeks && [-1, 1].map((s) => <ellipse key={s} cx={80 + s * rx * 0.58} cy={h.cy + ry * 0.3} rx="4.5" ry="3" fill="#e0573a" opacity="0.3" />)}
      {l.wrinkles && (
        <g stroke={INK} strokeWidth="1.1" fill="none" opacity="0.45">
          <path d={`M${80 - 8} ${h.cy - ry * 0.58}q8 -3 16 0M${80 - 6} ${h.cy - ry * 0.48}q6 -2 12 0`} />
          {[-1, 1].map((s) => <path key={s} d={`M${80 + s * rx * 0.68} ${h.cy - 1}l${s * 3} 2M${80 + s * rx * 0.66} ${h.cy + 3}l${s * 3} 0`} />)}
          <path d={`M${80 - rx * 0.4} ${h.cy + ry * 0.35}q-2 5 1 9M${80 + rx * 0.4} ${h.cy + ry * 0.35}q2 5 -1 9`} />
        </g>
      )}
      <Eyes h={h} style={l.eyes ?? 'angry'} iris={l.iris} glow={l.glow} skin={skin} out={out} brow={l.beard?.[1] ?? l.hair?.[1] ?? dk(skin, 0.5)} />
      {l.beard && <Beard h={h} style={l.beard[0]} c={l.beard[1]} />}
      <Mouth h={h} style={l.mouth ?? 'flat'} out={out} lipColor={l.lip} />
      <Nose h={h} style={l.nose ?? 'button'} skin={skin} />
      {l.hair && !hairHidden && <HairFront h={h} style={l.hair[0]} c={l.hair[1]} />}
      {l.hat && <Hat h={h} style={l.hat[0]} c={l.hat[1]} c2={l.hat[2]} out={out} />}
    </g>
  )
}

function Figure({ l, out }: { l: Look; out: boolean }) {
  switch (l.kind) {
    case 'cat':
      return <Cat l={l} out={out} />
    case 'bear':
      return <Bear l={l} out={out} />
    case 'wolf':
      return <Wolf l={l} out={out} />
    case 'frog':
      return <Frog l={l} out={out} />
    case 'bird':
      return <Bird l={l} out={out} />
    case 'dragon':
      return <Dragon l={l} out={out} fire={!!l.fire} />
    case 'horse':
      return <Horse l={l} out={out} />
    case 'roach':
      return <Roach l={l} out={out} />
    case 'bun':
      return <Bun out={out} />
    case 'cloth':
      return <Cloth out={out} />
    case 'washstand':
      return <Washstand out={out} />
    case 'snowman':
      return <Snowman out={out} />
    case 'flame':
      return <Flame out={out} />
    case 'gloom':
      return <Gloom out={out} />
    case 'horseman':
      return <Horseman out={out} />
    default:
      return <Person l={l} out={out} />
  }
}

// Bosses without a hand-made look (new units) get a stable one derived from their art id.
const F_SCENES: Scene[] = ['forest', 'night', 'castle', 'mountain', 'city', 'study', 'dungeon', 'field', 'sea', 'snow']
const F_SKINS = ['#f0c9a8', '#e0b98c', '#d39b7a', '#c58b5a', '#ece4dc', '#a8c08a']
const F_CLOTH = ['#8e1c1c', '#2f4a6a', '#3a5a3a', '#5a2a6a', '#6b4e2e', '#2a2a30']
const F_HAIR: HairStyle[] = ['short', 'long', 'wild', 'slick', 'curly', 'tufts']
const F_HAIRC = ['#2a1d14', '#8a6a4a', '#d8602a', '#c8c0b0', '#1a1a1a', '#e8c070']
const F_BEARD: (BeardStyle | null)[] = [null, 'full', 'goatee', 'moustache', 'long', null]
const F_HAT = ['crown', 'tophat', 'beret', 'helmet', 'wizard', 'boyar', 'tricorn', 'skullcap'] as const
const F_OUTFIT: Outfit[] = ['kaftan', 'robe', 'suit', 'uniform', 'armor', 'fur']
const F_PROPS: Prop[] = ['staff', 'sword', 'book', 'candle', 'coins', 'quill', 'stars', 'torch']

export const hasHandMadeLook = (art: string) => art in LOOKS

function lookFor(art: string): Look {
  const known = LOOKS[art]
  if (known) return known
  let h = 2166136261
  for (const ch of art) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0
  const pick = <T,>(xs: readonly T[], k: number): T => xs[((h >>> k) ^ (h >>> (k + 7))) % xs.length]!
  const beard = pick(F_BEARD, 9)
  const hairC = pick(F_HAIRC, 3)
  return {
    kind: 'person',
    scene: pick(F_SCENES, 0),
    skin: pick(F_SKINS, 5),
    outfit: pick(F_OUTFIT, 11),
    cloth: pick(F_CLOTH, 13),
    trim: '#e8c34a',
    face: pick(['round', 'long', 'wide', 'narrow'] as const, 15),
    hair: [pick(F_HAIR, 17), hairC],
    beard: beard ? [beard, hairC] : undefined,
    hat: [pick(F_HAT, 19), pick(F_CLOTH, 21), '#e8c34a'],
    eyes: pick(['angry', 'sly', 'glow', 'specs'] as const, 23),
    glow: '#f6e05a',
    nose: pick(['button', 'big', 'hook', 'pointy'] as const, 2),
    mouth: pick(['grin', 'smirk', 'frown', 'fangs'] as const, 4),
    props: [pick(F_PROPS, 6)],
  }
}

/** Frame colour by course level: bronze (A1–A2), silver (B1), gold (B2), platinum (C1). */
function tierColor(art: string): string {
  const n = Number(art.slice(5))
  if (n >= 56 && n <= 65) return '#9fe0ea'
  if (n >= 41) return '#e8c34a'
  if (n >= 21) return '#c8d0d8'
  return '#c8834a'
}

export function BossArt({ art, defeated = false, hit = false, className = 'h-40 w-40' }: { art: string; defeated?: boolean; hit?: boolean; className?: string }) {
  const uid = `b${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const l = lookFor(art)
  const ring = tierColor(art)
  return (
    <svg viewBox="0 0 160 160" className={`${className} ${hit ? 'anim-shake' : ''}`} aria-hidden="true" style={{ filter: defeated ? 'grayscale(0.75) brightness(0.95)' : undefined }}>
      <defs>
        <clipPath id={`${uid}c`}>
          <circle cx="80" cy="80" r="75" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}c)`}>
        <SceneArt scene={l.scene} uid={uid} />
        {l.kind !== 'person' && l.props?.map((p) => <PropBack key={p} p={p} ctx={{ skin: l.skin, glow: l.glow ?? '#c87aff' }} />)}
        <Figure l={l} out={defeated} />
        {l.props?.map((p) => <PropFront key={p} p={p} ctx={{ skin: l.skin, glow: l.glow ?? '#c87aff' }} />)}
        {defeated && <g>{sparkle([[56, 24, 5], [80, 16, 4], [104, 24, 5]], '#f6e05a')}</g>}
        {hit && <rect width="160" height="160" fill="#fff" opacity="0.4" />}
        <circle cx="80" cy="80" r="75" fill="none" stroke="#000" strokeOpacity="0.18" strokeWidth="6" />
      </g>
      <circle cx="80" cy="80" r="76" fill="none" stroke={INK} strokeWidth="3" />
      <circle cx="80" cy="80" r="72.5" fill="none" stroke={ring} strokeWidth="2" />
    </svg>
  )
}


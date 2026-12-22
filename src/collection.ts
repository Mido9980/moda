export const photos = {
  fit: [1122, 1402, 'Mara adjusts a red windbreaker sleeve with pins as Eli checks the drape'],
  records: [1122, 1402, 'Nico lifts an LP out of a sun-washed pile of vinyl records'],
  picnic: [1536, 1024, 'Mara and June share a laugh with watermelon wedges along the pier'],
  rally: [1536, 1024, 'Eli stretches over an outdoor blue ping-pong table to volley the ball'],
  cobalt: [1122, 1402, 'A cobalt knit, cream sling bag, and flowing satin skirt under a clear sky'],
  pine: [1122, 1402, 'Wearing a moss chore jacket, a model rests against a parked sedan'],
  ash: [1122, 1402, 'A bright yellow scarf trails behind a full-length charcoal coat'],
  rust: [1122, 1402, 'Sunlight hits a rust corduroy jacket and leather satchel on stone steps'],
  cutting: [1122, 1402, 'Tailor shears, pattern paper, and a nylon sleeve spread across the worktable'],
  swatches: [1536, 1024, 'Sunlit swatches of dark denim, cobalt ribbed wool, and crinkled red nylon'],
  atelier: [
    1774,
    887,
    'An editorial group portrait of all four studio teammates gathered at the worktable',
  ],
  sol: [1254, 1254, 'A breeze lifts a red windbreaker collar against an intense blue sky'],
  shade: [1254, 1254, 'Standing on a sunlit slope, a man wears dark shades and a leather jacket'],
  duo: [1774, 887, 'A pair dressed in red and espresso walk across a sunlit meadow'],
  pause: [1536, 1024, 'Side by side, two models pose in dark leather and crinkled red nylon'],
  selvedge: [1122, 1402, 'Dark indigo denim and black shoes step along a dry dirt trail'],
  breeze: [1122, 1402, 'Windblown hair and a silver hoop gleaming above a high red collar'],
  arcade: [1122, 1402, 'A curved red leather bag resting over textured vermilion nylon'],
  stride: [1122, 1402, 'Fluid cream trousers sweeping past tall dry grass in motion'],
  duskfield: [1122, 1402, 'Direct sun grazes a brown leather jacket shoulder under a crisp sky'],
  reflect: [1536, 1024, 'Black acetate shades set on folded indigo denim mirror the open hillside'],
  roadside: [1774, 887, 'Dressed in moss and rust jackets, two men lounge beside a cream car'],
  mirror: [1122, 1402, 'Wearing a midnight cap, a man leans an arm across an open car door'],
  strap: [1122, 1402, 'A striped jersey sleeve emerges from rust corduroy beside a brown satchel'],
  meadow: [
    1536,
    1024,
    'Stretched out on the grass in cobalt knit and cocoa satin, resting on canvas',
  ],
  ribbing: [1122, 1402, 'Blades of grass tangle in heavy blue ribbing next to pooled brown satin'],
  gusts: [1122, 1402, 'A charcoal-coated woman laughs as a bright yellow scarf whips across her'],
  ridgeline: [1774, 887, 'Strolling the ridge in red and charcoal, two figures throw long shadows'],
  sit: [1122, 1402, 'Crisp white jersey and deep indigo jeans set on dry grass'],
  lean: [1122, 1402, 'A chili red bag held snugly beneath a billowing windbreaker'],
  still: [1536, 1024, 'Black sunglasses catching bright sunlight atop red nylon'],
} as const
export type Frame = keyof typeof photos

export type Product = {
  id: string
  name: string
  line: 'Women' | 'Men'
  color: string
  price: number
  description: string
  detail: string
  sizes: string[]
  frame: Frame
  tags: string
}
const clothing = ['XS', 'S', 'M', 'L', 'XL']
const accessory = ['One size']

export const pieces: Product[] = [
  {
    id: 'gust',
    tags: 'red jacket jackets outerwear shell coat',
    name: 'Gust Windbreaker',
    line: 'Women',
    color: 'Vermilion',
    price: 245,
    description:
      'Generous sleeves taper sharply into snug cuffs. Wear the high funnel neck zipped up or folded wide and flat.',
    detail:
      'Textured crinkled nylon featuring a matching zip and two slant pockets. Cut loose with an elasticized hip hem.',
    sizes: clothing,
    frame: 'sol',
  },
  {
    id: 'shade-glasses',
    tags: 'shades glasses eyewear',
    name: 'Shade Sunglasses',
    line: 'Men',
    color: 'Black',
    price: 165,
    description:
      'Slim wraparound geometry accented by fine silver pins at the hinges. Tinted smoke lenses trace the cheekbones.',
    detail: 'Polished black acetate frame with broad temples that narrow toward the ear. 145 mm wide.',
    sizes: accessory,
    frame: 'still',
  },
  {
    id: 'dusk',
    tags: 'brown jacket jackets outerwear bomber coat',
    name: 'Dusk Blouson',
    line: 'Men',
    color: 'Espresso',
    price: 695,
    description:
      'A wide point collar tops a gleaming silver zipper. Low-set shoulders let the supple hide billow slightly at the hem.',
    detail:
      'Supple smooth leather finished with elasticized cuffs, waistband, and two welt pockets. Sized for easy layering.',
    sizes: clothing,
    frame: 'shade',
  },
  {
    id: 'arc',
    tags: 'purse bags handbag',
    name: 'Arc Shoulder Bag',
    line: 'Women',
    color: 'Chili red',
    price: 285,
    description:
      'A supple half-moon profile designed to nestle neatly under the arm, suspended from one fluid strap.',
    detail:
      'Smooth leather construction with a top zipper and buckled strap. Measures 31 cm by 22 cm, without strap.',
    sizes: accessory,
    frame: 'lean',
  },
  {
    id: 'pleat',
    tags: 'cream white ivory pants bottoms',
    name: 'Sweep Trousers',
    line: 'Women',
    color: 'Chalk',
    price: 195,
    description:
      'Twin front pleats release cleanly in stride, sending an expansive wide leg straight down from a neat waist.',
    detail: 'Lightweight cotton twill with slant pockets and belt loops. High-waisted and full length.',
    sizes: clothing,
    frame: 'lean',
  },
  {
    id: 'box',
    tags: 'tee tshirt t-shirt shirt tops',
    name: 'Box T-Shirt',
    line: 'Men',
    color: 'White',
    price: 85,
    description: 'A tidy crew neckline balances the boxy, spacious torso, while sleeves graze the elbow.',
    detail:
      'Soft cotton jersey with a ribbed neckline and clean straight hem. Roomy through chest and shoulders.',
    sizes: clothing,
    frame: 'sit',
  },
  {
    id: 'loop',
    tags: 'hoops jewellery jewelry',
    name: 'Loop Earrings',
    line: 'Women',
    color: 'Silver',
    price: 135,
    description:
      'Plump sculptural hoops that taper smoothly to the post, their high-gloss surface catching every hue.',
    detail:
      'Mirror-polished silver-tone brass with lightweight hollow form and hinged clasps. 35 mm pair.',
    sizes: accessory,
    frame: 'sol',
  },
  {
    id: 'line',
    tags: 'blue pants trousers bottoms',
    name: 'Long Line Jeans',
    line: 'Men',
    color: 'Deep indigo',
    price: 215,
    description:
      'Continuous contrast topstitching traces the full length, finishing in a wide leg that puddles lightly on the shoe.',
    detail:
      'Deep-dyed cotton denim with five-pocket styling and zip fly. Mid-rise with a generous seat and thigh.',
    sizes: clothing,
    frame: 'selvedge',
  },
  {
    id: 'drop',
    name: 'Drop Shoulder Knit',
    price: 295,
    color: 'Cobalt',
    description:
      'Bold vertical ribbing flows down each sleeve into a snug wrist; scrunch the cuffs high so the wool billows near the elbow.',
    detail: 'Chunky ribbed wool knit featuring a soft crew neck, lowered shoulders, and wide hem rib.',
    tags: 'blue sweater jumper knitwear pullover top',
    frame: 'cobalt',
    line: 'Women',
    sizes: clothing,
  },
  {
    id: 'bank',
    name: 'Bank Chore Jacket',
    price: 310,
    color: 'Moss',
    description:
      'Boxy proportions anchored by three roomy patch pockets—the chest pocket aligns with the second button to hold a folded map.',
    detail: 'Sturdy cotton canvas with a pointed collar, buttoned cuffs, and straight hem for layering.',
    tags: 'green olive coat outerwear jackets workwear',
    frame: 'pine',
    line: 'Men',
    sizes: clothing,
  },
  {
    id: 'stone',
    name: 'Stone Overcoat',
    price: 595,
    color: 'Charcoal',
    description:
      'Sweeping cleanly from shoulder to mid-calf, this double-breasted silhouette buttons high against brisk gusts or hangs open to reveal layers.',
    detail:
      'Double-breasted wool blend finished with wide lapels and twin flap pockets. Relaxed shape.',
    tags: 'grey gray coat outerwear jackets',
    frame: 'ash',
    line: 'Women',
    sizes: clothing,
  },
  {
    id: 'track',
    name: 'Track Cord Jacket',
    price: 325,
    color: 'Rust',
    description:
      'Sun glints off every wale of the corduroy in motion, cut to a cropped hem that rests cleanly at the waist.',
    detail: 'Cotton corduroy featuring a front zip, classic point collar, slant pockets, and snug cuffs.',
    tags: 'orange brown jackets outerwear corduroy',
    frame: 'rust',
    line: 'Men',
    sizes: clothing,
  },
  {
    id: 'fold',
    name: 'Fold Carryall',
    price: 160,
    color: 'Natural',
    description:
      'An unstructured canvas tote that molds effortlessly to your side, topped with a wide, coat-friendly strap.',
    detail: 'Raw unbleached cotton canvas with one broad shoulder strap. Measures 43 cm by 33 cm.',
    tags: 'cream white ivory bags tote handbag purse',
    frame: 'cobalt',
    line: 'Women',
    sizes: accessory,
  },
  {
    id: 'drift',
    name: 'Drift Carpenters',
    price: 225,
    color: 'Sand',
    description:
      'Borrowing a hammer loop and leg pocket from classic workwear, the roomy cut drops cleanly to stack over the ankle.',
    detail:
      'Cotton canvas detailed with metal rivets, belt loops, and a utility loop. Cut straight at the hip.',
    tags: 'brown tan khaki trousers pants bottoms',
    frame: 'pine',
    line: 'Men',
    sizes: clothing,
  },
  {
    id: 'sash',
    name: 'Sash Rib Top',
    price: 125,
    color: 'Ivory',
    description:
      'A gentle rolled collar meets neatly bound armholes—wear it tucked cleanly into jeans or loose above a belt.',
    detail: 'Close-fitting fine ribbed wool, tailored sleeveless with a turnover neck.',
    tags: 'cream white knitwear tank sweater tops',
    frame: 'ash',
    line: 'Women',
    sizes: clothing,
  },
  {
    id: 'post',
    name: 'Post Stripe Shirt',
    price: 110,
    color: 'Ink & cream',
    description:
      'Fine nautical stripes carry straight across both sleeves, framed by a clean cream collar.',
    detail: 'Easy-fitting cotton jersey finished with full sleeves and a level hem.',
    tags: 'white blue navy breton tee t-shirt tshirt tops',
    frame: 'rust',
    line: 'Men',
    sizes: clothing,
  },
  {
    id: 'bias',
    name: 'Bias Skirt',
    price: 235,
    color: 'Cocoa',
    description:
      'Fitted neatly at the waist before cascading down in liquid satin, the bias drape flares naturally as you move.',
    detail: 'Bias-cut viscose satin falling to the ankle with a gently flared sweep.',
    tags: 'brown chocolate maxi skirt bottoms',
    frame: 'cobalt',
    line: 'Women',
    sizes: clothing,
  },
  {
    id: 'pilot',
    name: 'Pilot Cap',
    price: 90,
    color: 'Midnight',
    description:
      'Low-profile panels and a gently arched visor shield the eyes, breaking in over time to match your exact shape.',
    detail: 'Six-panel navy cotton twill with embroidered eyelets and a back adjustment strap.',
    tags: 'blue baseball hat hats caps',
    frame: 'pine',
    line: 'Men',
    sizes: accessory,
  },
  {
    id: 'lark',
    name: 'Lark Jeans',
    price: 220,
    color: 'Washed blue',
    description:
      'Sun-faded through the leg with deeper indigo tucked into the seams, anchored by a high rise and straight cut.',
    detail: 'Washed cotton denim with five-pocket trim, belt loops, and zip fly. Full leg length.',
    tags: 'light pants trousers denim bottoms',
    frame: 'ash',
    line: 'Women',
    sizes: clothing,
  },
  {
    id: 'cut',
    name: 'Cut Sweatpants',
    price: 155,
    color: 'Slate',
    description:
      'Cinch the waistband with a drawstring while straight legs fall cleanly to rest open over your shoes.',
    detail:
      'Loopback cotton jersey finished with dual side pockets and a broad elastic waist. Easy fit.',
    tags: 'grey gray trousers pants joggers bottoms',
    frame: 'rust',
    line: 'Men',
    sizes: clothing,
  },
  {
    id: 'flare',
    name: 'Flare Sunglasses',
    price: 175,
    color: 'Tortoise',
    description:
      'Wide oval rims dappled in amber and espresso, paired with warm-toned lenses that echo the frame.',
    detail: 'Mottled acetate silhouette with curved temples and brown tint. 144 mm width.',
    tags: 'shades brown glasses eyewear',
    frame: 'cobalt',
    line: 'Women',
    sizes: accessory,
  },
  {
    id: 'roll',
    name: 'Roll Neck Knit',
    price: 275,
    color: 'Cream',
    description:
      'A generous turtleneck folds over twice, while snug ribbed cuffs stay neatly put beneath coats.',
    detail: 'Ribbed wool sweater featuring a folded collar, easy shoulders, and straight cut.',
    tags: 'ivory white pullover sweater turtleneck knitwear jumper tops',
    frame: 'pine',
    line: 'Men',
    sizes: clothing,
  },
  {
    id: 'twine',
    name: 'Twine Scarf',
    price: 120,
    color: 'Marigold',
    description:
      'An elongated swath of sunny wool tipped with playful fringe—loop it twice and drape a tail back over the shoulder.',
    detail: 'Plush knitted wool finished with twisted tassels. 195 cm by 30 cm.',
    tags: 'gold yellow mustard knitwear scarves',
    frame: 'ash',
    line: 'Women',
    sizes: accessory,
  },
  {
    id: 'tide',
    name: 'Tide Satchel',
    price: 395,
    color: 'Umber',
    description:
      'Wear the broad strap slung crossbody or casually off one shoulder; twin compact buckles fasten the front flap.',
    detail: 'Rich dark brown leather with an adjustable strap. Measures 36 cm by 26 cm.',
    tags: 'brown bags bag messenger leather',
    frame: 'rust',
    line: 'Men',
    sizes: accessory,
  },
]

export const outfits = [
  ['gust', 'arc', 'pleat', 'loop'],
  ['dusk', 'box', 'line', 'shade-glasses'],
  ['drop', 'bias', 'fold', 'flare'],
  ['bank', 'drift', 'pilot', 'roll'],
  ['stone', 'sash', 'lark', 'twine'],
  ['track', 'cut', 'post', 'tide'],
]
export const selectPieces = (ids: string[]) => ids.map((id) => product(id)!)

export const product = (id?: string) => pieces.find((p) => p.id === id)
export const money = (n: number) => '$' + n.toLocaleString('en-US')
export const categories = ['Shop all', 'Women', 'Men', 'Accessories']
export const categoryPath = (category: string) =>
  category === 'Shop all' ? '/shop' : '/shop/' + category.toLowerCase()

export function searchPieces(query: string) {
  const terms = query
    .toLowerCase()
    .replaceAll(/['’]s\b/g, '')
    .trim()
    .split(/\s+/)
  return pieces.filter((p) => {
    const words = [
      p.name,
      p.line,
      p.line + 's',
      p.color,
      p.tags,
      p.detail,
      p.sizes.length === 1 ? 'accessories' : '',
    ]
      .join(' ')
      .toLowerCase()
      .split(/[^a-z0-9-]+/)
    return terms.every((term) => words.some((word) => word.startsWith(term)))
  })
}

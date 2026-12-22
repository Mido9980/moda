import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { product, type Frame } from './collection'
import { Gallery, Icon, Photo } from './ui'

const chapters = [
  [
    '2024',
    'Midday on the bench',
    'Mara sketched wardrobe pieces for an intimate stage company while Nico developed darkroom prints at a camera shop over the road. Every day at twelve, they shared a bus-stop bench—Mara penciling commuters in line as Nico photographed whatever parcels they held.',
    'Come summer, their notebook overflowed with cuffs, satchels, and pockets. Nico scribbled “out at noon” across the front to mark the best sun.',
  ],
  [
    '2025',
    'A borrowed worktable',
    'A single sketch refused to leave the studio pinboard: a cyclist clutching a folded broadsheet, her crimson windbreaker ballooning at the cuff. Mara grew determined to calculate the yardage behind that silhouette.',
    'Eli, a veteran tailor who knew suiting inside out, cleared half his cutting bench each Friday. Their opening paper sleeve sprawled across nearly all of it.',
  ],
  [
    '2026',
    'Up to the ridge',
    'June showed up carrying a satchel of wool cuttings and a simple prompt: what belongs beneath the shell? By the window, her cobalt knit turned near-black beside the red, yet open daylight woke the shade right up.',
    'Come spring, we hauled the full garment rack beyond city limits. Across the contact sheets, shell, knitwear, and trousers finally clicked as one family—six outfits that formed Open Air.',
  ],
]
const textiles = [
  [
    'Loomed nylon',
    'gust',
    'Nylon starts life as a synthetic polymer. Forced molten through fine perforations in a steel plate, it cools into unbroken filaments, gets stretched taut into yarn, and interlaces across a loom into crisp fabric.',
    'With the Gust shell, fabric cinches tightly at the wrist before blooming into a generous sleeve, turning every crisp crease into the coat’s most luminous surface.',
  ],
  [
    'Ribbed wool',
    'drop',
    'Scouring strips raw fleece of lanolin and grit, then carding combs out knots ahead of spinning tight yarn. Knitting alternating wales of knit and purl loops builds those pronounced vertical ribs.',
    'View the cobalt knit in profile: sunlight grazes the crest of every rib while the recessed grooves between them drop into deep shadow.',
  ],
  [
    'Indigo twill',
    'line',
    'Classic denim marries indigo-dipped warp threads with pale unbleached weft yarns. Each pass offsets the weave by a notch, tracing the unmistakable slanted grain of sturdy twill.',
    'Roll the hem and the lighter backing peeks out. Along Long Line, a bold topstitched seam leads the glance cleanly down the slanted weave.',
  ],
]
const team = [
  [
    'Mara',
    'Visual direction',
    'Mara defines the chromatic mood of every chapter. One scrap of crimson tape stuck in her notebook sparked the hue of our debut coat.',
  ],
  [
    'Eli',
    'Pattern drafting',
    'Eli begins strictly with card and shears—sizing each pocket to the gear it must hold, pinning it onto a toile, and testing natural reach.',
  ],
  [
    'June',
    'Cloth & knitwear',
    'June lines fabric clippings along the sill to track shifting daylight. She selected the dense rib knit that lends our blue sweater real weight.',
  ],
  [
    'Nico',
    'Pictures & styling',
    'Nico anchors every frame in one small movement. On the closing frame of Open Air, he folded back a sleeve to reveal a slender stripe.',
  ],
]

function PieceLink({ id }: { id: string }) {
  return (
    <Link className="arrow" to={'/product/' + id}>
      {product(id)!.name}
      <Icon name="upRight" />
    </Link>
  )
}

function DesignStudy() {
  return (
    <section className="making" id="process">
      <div className="chapter-label">
        <h2>Building Gust</h2>
      </div>
      <div className="workbench">
        <figure>
          <Photo frame="cutting" sizes="(max-width:740px) 85vw, 44vw" />
          <Photo frame="sol" sizes="(max-width:740px) 38vw, 21vw" />
          <figcaption>Drafted paper block and sewn collar</figcaption>
        </figure>
        <div>
          <article>
            <h3>Born behind the curtain</h3>
            <p>
              In theatre wings, Mara watched performers shrug into outerwear over bulky costumes in
              dim light. The fastest coats boasted roomy armholes and a tactile collar—two tricks we
              carried straight into Gust.
            </p>
          </article>
          <article>
            <h3>Reaching for the bars</h3>
            <p>
              Standing still, the sleeves hit right on cue, yet on a bicycle they crept midway up
              the arm. Eli slashed the elbow pattern and fanned it gently open, adding slack that
              tracks your forward stretch and puffs softly above the cuff at rest.
            </p>
          </article>
          <article>
            <h3>Chasing true red</h3>
            <p>
              Beside our swatches hung a strip of vermilion tape. What matched indoors washed rosy
              under bright sky, so June bunched each nylon square and rotated it by the glass—picking
              the crimson that stayed rich inside every fold.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

const diary = [
  [
    'picnic',
    'Saturday, 12:10',
    'Picnic at the pier',
    'Mara strokes out toward the yellow marker while June guards their towels from the stone steps with a book. On the walk down they grab a melon, salting slices in the sun.',
  ],
  [
    'records',
    'Saturday, 16:45',
    'Crate digging',
    'Nico flips backwards from Z through dusty crates of secondhand singles, hunting down a tune his father always hummed over dinner. Three near-misses sit in his stack so far.',
  ],
  [
    'rally',
    'Sunday, 09:30',
    'Race to eleven',
    'Eli packs two bats everywhere, ready whenever a challenger appears. Because the fenced outdoor table tilts slightly, players swap sides at five.',
  ],
] as const

function OffDuty() {
  return (
    <section className="diary wide" id="off-duty">
      <div className="diary-title">
        <h2>
          After
          <br /> hours
        </h2>
        <p>Weekend snapshots culled from our fictional crew’s rolls.</p>
      </div>
      {diary.map(([frame, when, title, note]) => (
        <figure key={frame} className={'diary-' + frame}>
          <Photo
            frame={frame}
            sizes={
              frame === 'picnic' ? '(max-width:740px) 100vw, 57vw' : '(max-width:740px) 88vw, 43vw'
            }
          />
          <figcaption>
            <span>{when}</span>
            <div>
              <h3>{title}</h3>
              <p>{note}</p>
            </div>
          </figcaption>
        </figure>
      ))}
    </section>
  )
}

const testimonials = [
  [
    'Noor',
    'twine',
    'I texted my brother to watch for a bright yellow scarf on the platform, and he picked me out from his carriage window first.',
  ],
  [
    'Kit',
    'bank',
    'The left pocket belongs to my daughter for treasures spotted walking back—today I emptied out three acorns beside a stray blue button.',
  ],
  [
    'Iris',
    'fold',
    'I popped out to the market for a lone lemon and returned carrying a bedside lamp—shade poking past the top, base tucked cleanly inside.',
  ],
] as const

function Testimonials() {
  const [current, setCurrent] = useState(0)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const move = (step: number) =>
    setCurrent((i) => (i + step + testimonials.length) % testimonials.length)
  return (
    <section
      className="testimonials"
      id="testimonials"
      aria-labelledby="notes-title"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (!(event.target instanceof HTMLButtonElement)) return
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault()
          move(event.key === 'ArrowRight' ? 1 : -1)
        }
      }}
    >
      <div className="notes-heading">
        <h2 id="notes-title">Field notes</h2>
        <div className="notes-nav">
          <button aria-label="Previous testimonial" onClick={() => move(-1)}>
            <Icon name="left" />
          </button>
          <span>
            0{current + 1} / 0{testimonials.length}
          </span>
          <button aria-label="Next testimonial" onClick={() => move(1)}>
            <Icon name="right" />
          </button>
        </div>
      </div>
      <div
        className="notes-spread"
        aria-live="polite"
        aria-atomic="true"
        onTouchStart={({ touches }) => {
          const { clientX: x, clientY: y } = touches[0]
          touch.current = touches.length === 1 ? { x, y } : null
        }}
        onTouchEnd={({ changedTouches }) => {
          if (!touch.current) return
          const dx = changedTouches[0].clientX - touch.current.x
          const dy = changedTouches[0].clientY - touch.current.y
          touch.current = null
          if (Math.abs(dx) > Math.max(50, Math.abs(dy))) move(dx < 0 ? 1 : -1)
        }}
      >
        {testimonials.map(([name, id, quote], index) => (
          <figure key={id} aria-hidden={index !== current}>
            <blockquote>“{quote}”</blockquote>
            <figcaption>
              <span>{name}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export function About() {
  return (
    <div className="about">
      <h1>
        At high noon
        <svg aria-hidden="true" viewBox="0 0 48 48">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M22 1h4v14h-4z" transform={`rotate(${i * 30} 24 24)`} />
          ))}
        </svg>
      </h1>
      <nav className="contents" aria-label="About sections">
        <a href="#history">Origins</a>
        <a href="#process">Studio process</a>
        <a href="#materials">Textiles</a>
        <a href="#team">Crew</a>
        <a href="#off-duty">After hours</a>
        <a href="#testimonials">Wearer notes</a>
      </nav>
      <div className="about-lead">
        <Gallery
          label="Atelier snapshots"
          slides={(['fit', 'lean', 'sit'] as Frame[]).map((f) => (
            <Photo key={f} frame={f} sizes="(max-width:740px) 100vw, 50vw" eager />
          ))}
        />
        <article>
          <h2>OUTNOON builds garments for every hour in the open.</h2>
          <p>
            Everything began with a spare lunch hour on a bench facing a bus stop. Now four of us
            gather round one cutting board, still debating exactly how a sleeve ought to drape.
          </p>
          <p>
            Open Air, our debut capsule, traces a day beyond the city. Crisp cotton stripes flash
            beneath a cuff, a tote rides high for sprinting toward platforms, and a crimson shell
            billows homeward in the breeze.
          </p>
        </article>
      </div>
      <section className="history" id="history">
        <p className="pull">
          Our debut wardrobe grew out of a quick drawing made beside a bus queue.
        </p>
        <div className="chapter-columns">
          {chapters.map(([year, title, copy, ending]) => (
            <article key={year}>
              <time dateTime={year}>{year}</time>
              <h3>{title}</h3>
              <p>{copy}</p>
              <p>{ending}</p>
            </article>
          ))}
        </div>
      </section>
      <DesignStudy />
      <section className="materials wide" id="materials">
        <div className="chapter-label">
          <h2>Textile studies</h2>
        </div>
        <Photo frame="swatches" sizes="100vw" />
        <div className="cloth-notes">
          {textiles.map(([name, id, process, design]) => (
            <article id={'study-' + id} key={id}>
              <h3>{name}</h3>
              <p>{process}</p>
              <div>
                <p>{design}</p>
                <PieceLink id={id} />
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="team" id="team">
        <div className="chapter-label">
          <h2>Who shapes it</h2>
        </div>
        <figure>
          <Photo frame="atelier" sizes="100vw" />
        </figure>
        <div className="team-columns">
          {team.map(([name, role, bio]) => (
            <article key={name}>
              <h3>{name}</h3>
              <span>{role}</span>
              <p>{bio}</p>
            </article>
          ))}
        </div>
      </section>
      <OffDuty />
      <Testimonials />
    </div>
  )
}

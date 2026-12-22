import { Link } from 'react-router-dom'
import { money, product, selectPieces } from './collection'
import { Grid, Heading, Icon, Photo, Wordmark } from './ui'

export function Home() {
  return (
    <>
      <section className="cover">
        <h1>
          <Wordmark />
        </h1>
        <p className="cover-intro">
          <span>For Autumn Winter ’26, a red jacket drew us </span>
          <span>beyond the city and up into the hills. Slowly, </span>
          <span>Open Air formed around it, layer upon layer, </span>
          <span>from crisp striped cotton to heavy brushed wool.</span>
        </p>
        <div className="pair">
          {(['Women', 'Men'] as const).map((name, i) => (
            <Link
              key={name}
              to={'/shop/' + name.toLowerCase()}
              className="portrait"
              aria-label={'Shop ' + name}
            >
              <Photo frame={i ? 'shade' : 'sol'} sizes="(max-width: 640px) 100vw, 50vw" eager />
              <div className="category">
                {name}
                <Icon name="upRight" stroke={2.6} />
              </div>
            </Link>
          ))}
        </div>
        <div className="caption row">
          <span>Open Air</span>
          <Link to="/lookbook" className="arrow">
            See lookbook <Icon name="upRight" />
          </Link>
        </div>
      </section>
      <section className="selection">
        <Heading title="Just arrived" to="/shop">
          View all
        </Heading>
        <Grid
          items={selectPieces([
            'gust',
            'shade-glasses',
            'drop',
            'track',
            'bias',
            'pilot',
            'dusk',
            'twine',
          ])}
        />
      </section>
      <section className="poster wide">
        <div className="poster-type">
          <span>Open</span>
          <span>Air</span>
          <Link className="arrow" to="/lookbook">
            Browse the lookbook <Icon name="upRight" />
          </Link>
        </div>
        <Link className="film" to="/lookbook" aria-label="Open Air lookbook">
          <Photo frame="pause" sizes="(max-width: 740px) 100vw, 62vw" />
        </Link>
      </section>
      <Picks />
      <section className="accessories">
        <Link className="film" to="/shop/accessories" aria-label="Shop accessories">
          <Photo frame="still" sizes="(max-width:740px) 100vw, 55vw" />
        </Link>
        <div>
          <h2>The finer notes</h2>
          <p>
            A glint of silver by the ear. Dark frames shading the brow. Eight accessories, spanning
            creased canvas totes to the final twist of a wool scarf.
          </p>
          <Link className="arrow" to="/shop/accessories">
            View accessories <Icon name="upRight" />
          </Link>
        </div>
      </section>
      <Grid items={selectPieces(['arc', 'flare', 'loop', 'tide'])} />
      <StudioIntro />
    </>
  )
}

export function Lookbook() {
  return (
    <div className="book">
      <div className="row">
        <h1>Open Air</h1>
        <p>
          Editorial
          <br />
          Autumn Winter ’26
        </p>
      </div>
      <Photo frame="duo" sizes="100vw" eager />
      <div className="spreads">
        <div className="triptych" id="look-1">
          <Photo frame="breeze" sizes="33vw" />
          <Photo frame="arcade" sizes="33vw" />
          <Photo frame="stride" sizes="33vw" />
        </div>

        <div className="noon" id="look-2">
          <div className="noon-copy">
            <p className="book-display">Midday turned the hillside grass pale as hay.</p>
            <figure>
              <Photo frame="reflect" sizes="(max-width: 600px) 39vw, 24vw" />
              <figcaption>An entire slope, shrunk down to slip in your pocket.</figcaption>
            </figure>
          </div>
          <Photo frame="duskfield" sizes="(max-width: 600px) 56vw, 49vw" />
        </div>

        <div className="road">
          <Photo frame="roadside" sizes="100vw" />
          <div className="window" id="look-4">
            <Photo frame="mirror" sizes="(max-width: 600px) 48vw, 33vw" />
          </div>
          <p className="book-note">
            We parked beside the gate and left both windows open. A mile down the lane, glints of
            chrome still caught our eye whenever we glanced back.
          </p>
          <div className="cord" id="look-6">
            <Photo frame="strap" sizes="(max-width: 600px) 40vw, 25vw" />
          </div>
        </div>

        <div className="grass" id="look-3">
          <Photo frame="meadow" sizes="(max-width: 600px) 96vw, 65vw" />
          <Photo frame="ribbing" sizes="(max-width: 600px) 42vw, 33vw" />
          <p className="book-note">
            Folded canvas works fine as a headrest. That blue knit gathered wild seeds.
          </p>
        </div>

        <div className="return" id="look-5">
          <p className="book-display">We chose the slow way home.</p>
          <Photo frame="gusts" sizes="(max-width: 600px) 62vw, 42vw" />
        </div>

        <Photo frame="ridgeline" sizes="100vw" />
      </div>
      <Link className="closing-link row" to="/shop">
        Browse the collection
        <Icon name="upRight" />
      </Link>
    </div>
  )
}

const picks = [
  [
    'drop',
    'A pale blue that nearly melts into open sky. Crisp raised ribs hold thin lines of shade, keeping the contour of the sleeve quietly defined.',
  ],
  [
    'bank',
    'Room down low for a field book, a slot above for a pen. Its boxy frame layers easily over a turtleneck once the cold rolls in.',
  ],
  [
    'stone',
    'Wide lapels carve a clean V over a straight, elongated hem. Worn unbuttoned, both panels sway softly like drapery in motion.',
  ],
  [
    'track',
    'Pop the collar and the rust tone grows richer. Shifting the nap alters the way daylight plays across the cord.',
  ],
]

function Picks() {
  return (
    <section className="picks" aria-label="Featured products">
      <div className="pick-title row">
        <h2>Studio edits</h2>
      </div>
      <div className="pick-grid">
        {picks.map(([slug, reason]) => {
          const item = product(slug)!
          return (
            <Link key={slug} className="pick-box" to={'/product/' + slug}>
              <div className="pick-media">
                <Photo frame={item.frame} sizes="(max-width:560px) 100vw, (max-width:1000px) 50vw, 25vw" />
              </div>
              <div className="pick-body">
                <strong>{item.name}</strong>
                <p>{reason}</p>
                <span className="arrow">
                  Order for {money(item.price)} <Icon name="upRight" />
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

function StudioIntro() {
  return (
    <section className="studio-intro wide">
      <div>
        <h2>
          It all began
          <br />
          at the sleeve.
        </h2>
        <p>
          Flat on the table, our early windbreaker seemed finished. Out on a bike, its cuffs pulled
          halfway back toward the elbow. Adding ease at the bend reshaped every piece after.
        </p>
      </div>
      <Link className="film" to="/about#materials" aria-label="Explore the textiles">
        <Photo frame="swatches" sizes="(max-width:740px) 100vw,55vw" />
      </Link>
    </section>
  )
}

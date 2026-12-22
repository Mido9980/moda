import { useRef, useState, type ReactNode } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { money, photos, type Frame, type Product } from './collection'
import type { Store } from './main'

export const ASSET_BASE =
  'https://www.gstatic.com/aistudio/starter-apps/assets/editorial-fashion-store/'

const paths = {
  upRight: 'M3 21 21 3M4 3h17v17',
  right: 'M1 12h21m-9-9 9 9-9 9',
  left: 'M23 12H2m9 9-9-9 9-9',
  up: 'M12 23V2m-9 9 9-9 9 9',
  plus: 'M2 12h20M12 2v20',
  minus: 'M2 12h20',
  close: 'M3 3l18 18M21 3 3 21',
  search: 'M17 17l6 6M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
  menu: 'M1 8h22M1 16h22',
  down: 'm4 8 8 8 8-8',
  heart: 'M12 20.5S3 14.8 3 8.8A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.8c0 6-9 11.7-9 11.7Z',
}
export function Icon({
  name,
  stroke = 1.8,
  fill = false,
}: {
  name: keyof typeof paths
  stroke?: number
  fill?: boolean
}) {
  return (
    <svg
      className="icon"
      aria-hidden="true"
      fill={fill ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={stroke}
      viewBox="0 0 24 24"
    >
      <path d={paths[name]} />
    </svg>
  )
}

export function Photo({
  frame,
  sizes,
  eager = false,
}: {
  frame: Frame
  sizes: string
  eager?: boolean
}) {
  const [width, height, alt] = photos[frame]
  const [failed, setFailed] = useState(false)
  const [loading, setLoading] = useState(true)
  if (failed)
    return (
      <span className="photo-error" role="img" aria-label={alt}>
        Photograph unavailable
      </span>
    )
  const base = ASSET_BASE + frame
  return (
    <img
      aria-busy={loading}
      onLoad={() => setLoading(false)}
      onError={() => setFailed(true)}
      src={base + '.webp'}
      srcSet={base + '-sm.webp 640w, ' + base + '.webp ' + width + 'w'}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      crossOrigin="anonymous"
      draggable="false"
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
    />
  )
}

export function Wordmark() {
  return <img className="wordmark" src="/outnoon.svg" alt="OUTNOON" width="1318" height="200" />
}

export function Flat({ p, lazy = false }: { p: Product; lazy?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <Photo frame={p.frame} sizes="50vw" />
  return (
    <img
      className="flat"
      loading={lazy ? 'lazy' : 'eager'}
      onError={() => setFailed(true)}
      src={ASSET_BASE + p.id + '.webp'}
      width="624"
      height="624"
      alt={p.color + ' ' + p.name}
      crossOrigin="anonymous"
      draggable="false"
    />
  )
}

export function Grid({ items }: { items: Product[] }) {
  const { isSaved, toggleWishlist } = useOutletContext<Store>()
  return (
    <div className={items.length === 3 ? 'grid trio' : 'grid'}>
      {items.map((p) => {
        const saved = isSaved(p.id)
        return (
          <article key={p.id} className="card">
            <Link to={'/product/' + p.id} className="card-link">
              <div className="swapper" aria-hidden="true">
                <Flat p={p} lazy />
                <Photo frame={p.frame} sizes="(max-width: 740px) 48vw, 25vw" />
              </div>
              <div className="card-caption">
                <span>{p.name}</span>
                <span>{money(p.price)}</span>
                <span className="muted">{p.color}</span>
              </div>
            </Link>
            <button
              type="button"
              className="wish-toggle"
              aria-pressed={saved}
              aria-label={saved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
              onClick={() => toggleWishlist(p.id)}
            >
              <Icon name="heart" fill={saved} />
            </button>
          </article>
        )
      })}
    </div>
  )
}

export function Heading({
  title,
  to,
  children,
}: {
  title: string
  to: string
  children: ReactNode
}) {
  return (
    <div className="section-heading row">
      <h2>{title}</h2>
      <Link className="arrow" to={to}>
        {children}
        <Icon name="upRight" />
      </Link>
    </div>
  )
}

export function Gallery({ slides, label }: { slides: ReactNode[]; label: string }) {
  const [index, set] = useState(0)
  const origin = useRef(0)
  const move = (n: number) => set((i) => (i + n + slides.length) % slides.length)
  return (
    <section
      className="gallery"
      aria-label={label}
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') move(-1)
        if (e.key === 'ArrowRight') move(1)
      }}
      onTouchStart={(e) => (origin.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const delta = e.changedTouches[0].clientX - origin.current
        if (Math.abs(delta) > 50) move(delta < 0 ? 1 : -1)
      }}
    >
      <div className="stage" aria-live="polite">
        <div className="slide" key={index}>
          {slides[index]}
        </div>
      </div>
      <div className="gallery-nav">
        <button aria-label="Previous image" onClick={() => move(-1)}>
          <Icon name="left" />
        </button>
        <span>
          0{index + 1} / 0{slides.length}
        </span>
        <button aria-label="Next image" onClick={() => move(1)}>
          <Icon name="right" />
        </button>
      </div>
    </section>
  )
}

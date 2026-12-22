import { useState } from 'react'
import { Link, useLocation, useOutletContext, useParams, useSearchParams } from 'react-router-dom'
import {
  categories,
  categoryPath,
  money,
  outfits,
  pieces,
  product,
  selectPieces,
  type Product,
} from './collection'
import { Flat, Grid, Gallery, Heading, Icon, Photo } from './ui'
import type { Store } from './main'

export function Missing() {
  return (
    <section className="empty">
      <h1>Page unavailable</h1>
      <Link to="/shop" className="arrow">
        Explore the lineup <Icon name="right" />
      </Link>
    </section>
  )
}

export function Shop() {
  const { category } = useParams()
  const [params, set] = useSearchParams()
  const title = categories.find(
    (c) => categoryPath(c) === (category ? '/shop/' + category : '/shop'),
  )
  if (!title) return <Missing />
  const items = pieces.filter(
    (p) => !category || p.line === title || (category === 'accessories' && p.sizes.length === 1),
  )
  const sort = params.get('sort')
  if (sort === 'asc' || sort === 'desc')
    items.sort((a, b) => (sort === 'asc' ? 1 : -1) * (a.price - b.price))
  return (
    <section className="shop">
      <h1>{title}</h1>
      <div className="filters row">
        <nav aria-label="Collection">
          {categories.map((c) => (
            <Link key={c} to={categoryPath(c)} aria-current={title === c ? 'page' : undefined}>
              {c}
            </Link>
          ))}
        </nav>
        <label>
          {sort === 'asc' ? 'Lowest first' : sort === 'desc' ? 'Highest first' : 'Order by'}{' '}
          <Icon name="down" />
          <select
            aria-label="Sort by"
            value={sort || ''}
            onChange={(e) => set(e.target.value ? { sort: e.target.value } : {})}
          >
            <option value="">Curated</option>
            <option value="asc">Price: lowest first</option>
            <option value="desc">Price: highest first</option>
          </select>
        </label>
      </div>
      <Grid items={items} />
    </section>
  )
}

export function ProductPage() {
  const { id } = useParams()
  const p = product(id)
  return p ? <ProductView key={id} p={p} /> : <Missing />
}

function ProductView({ p }: { p: Product }) {
  const { open, add, isSaved, toggleWishlist } = useOutletContext<Store>()
  const saved = isSaved(p.id)
  const look = outfits.findIndex((ids) => ids.includes(p.id))
  const many = p.sizes.length > 1
  const [size, choose] = useState(many ? '' : p.sizes[0])
  const [error, warn] = useState(false)
  return (
    <>
      <div className="product">
        <Gallery
          label={p.name + ' imagery'}
          slides={[
            <Flat p={p} />,
            <Photo frame={p.frame} sizes="(max-width:740px) 100vw,55vw" eager />,
          ]}
        />
        <section>
          <Link className="arrow breadcrumb" to={categoryPath(p.line)}>
            <Icon name="left" />
            {p.line}
          </Link>
          <h1>{p.name}</h1>
          <div className="row">
            <span>{p.color}</span>
            <span>{money(p.price)} USD</span>
          </div>
          <p>{p.description}</p>
          {many && (
            <div className="row">
              Sizing
              <button className="underline" onClick={() => open('Size guide')}>
                Fit chart
              </button>
            </div>
          )}
          <div className="sizes" role="group" aria-label="Select size">
            {many
              ? p.sizes.map((s) => (
                  <button
                    key={s}
                    aria-pressed={size === s}
                    onClick={() => {
                      choose(s)
                      warn(false)
                    }}
                  >
                    {s}
                  </button>
                ))
              : 'One size'}
          </div>
          {error && (
            <p className="error" role="alert">
              Pick a size before adding to bag.
            </p>
          )}
          <div className="product-actions">
            <button className="solid row" onClick={() => (size ? add(p, size) : warn(true))}>
              Place in bag <Icon name="plus" />
            </button>
            <button
              type="button"
              className="wish-action"
              aria-pressed={saved}
              aria-label={saved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
              onClick={() => toggleWishlist(p.id)}
            >
              <Icon name="heart" fill={saved} />
            </button>
          </div>
          <details>
            <summary>
              Craft &amp; fit
              <Icon name="plus" />
            </summary>
            <p>{p.detail}</p>
            {['gust', 'drop', 'line'].includes(p.id) && (
              <Link className="arrow" to={'/about#study-' + p.id}>
                See the textile process <Icon name="upRight" />
              </Link>
            )}
          </details>
          <button className="service row" onClick={() => open('Shipping & returns')}>
            Delivery &amp; exchanges
            <Icon name="upRight" />
          </button>
        </section>
      </div>
      <Heading title="Worn alongside" to={'/lookbook#look-' + (look + 1)}>
        See the full look
      </Heading>
      <Grid items={selectPieces((outfits[look] || []).filter((id) => id !== p.id))} />
    </>
  )
}

export function Checkout() {
  const { lines, total, open } = useOutletContext<Store>()
  const location = useLocation()
  const [reviewed, setReviewed] = useState(false)
  if (!lines.length)
    return (
      <section className="empty">
        <h1>Nothing in your bag</h1>
        <Link to="/shop" className="underline">
          View all
        </Link>
      </section>
    )
  return (
    <section key={location.key} className="checkout">
      <h1>Summary</h1>
      <div>
        <div>
          {lines.map(({ p, size, qty }) => (
            <div className="line" key={p.id + size}>
              <Flat p={p} />
              <div>
                <Link to={'/product/' + p.id}>{p.name}</Link>
                <p>
                  {p.color} · {size} · Count {qty}
                </p>
              </div>
              <span>{money(qty * p.price)}</span>
            </div>
          ))}
          <div className="row">
            <button className="underline" onClick={() => open('Bag')}>
              Update bag
            </button>
            <strong>Bag total {money(total)} USD</strong>
          </div>
        </div>
        <article>
          <h2>{reviewed ? 'Walkthrough done' : 'Order walkthrough'}</h2>
          <p>
            {reviewed
              ? 'Nothing was submitted and no card was charged. Everything selected stays in your bag.'
              : 'You are viewing a sample shop experience. Delivery, tax, and billing integrations are disabled, letting you inspect your picks without sharing private details.'}
          </p>
          {reviewed ? (
            <Link to="/shop" className="solid row">
              Return to catalog <Icon name="right" />
            </Link>
          ) : (
            <button className="solid row" onClick={() => setReviewed(true)}>
              End walkthrough <Icon name="right" />
            </button>
          )}
        </article>
      </div>
    </section>
  )
}

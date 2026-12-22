import { StrictMode, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  Link,
  Outlet,
  RouterProvider,
  ScrollRestoration,
  useLocation,
} from 'react-router-dom'
import { Home, Lookbook } from './editorial'
import { Checkout, Missing, ProductPage, Shop } from './store'
import { categories, categoryPath, money, searchPieces, product, type Product } from './collection'
import { ASSET_BASE, Flat, Icon, Wordmark } from './ui'
import './styles.css'
import './editorial.css'
import { useStorefrontMotion, useDrawerMotion } from './motion'
import { About } from './about'

type Panel =
  | 'Search'
  | 'Wishlist'
  | 'Bag'
  | 'Menu'
  | 'Shop'
  | 'Size guide'
  | 'Shipping & returns'
  | 'Privacy'
type Item = { id: string; size: string; qty: number }
type Line = Item & { p: Product }
export type Store = {
  open: (name: Panel) => void
  add: (p: Product, size: string) => void
  lines: Line[]
  total: number
  wishlist: Product[]
  isSaved: (id: string) => boolean
  toggleWishlist: (id: string) => void
}
const bagKey = 'outnoon.bag.v1'
const wishlistKey = 'outnoon.wishlist.v1'
function getBag(): Item[] {
  try {
    const raw = JSON.parse(localStorage.getItem(bagKey) || '[]')
    return raw.filter(
      (i: Item) =>
        product(i.id)?.sizes.includes(i.size) && Number.isSafeInteger(i.qty) && i.qty > 0,
    )
  } catch {
    return []
  }
}
function getWishlist(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(wishlistKey) || '[]')
    if (!Array.isArray(raw)) return []
    const valid = raw.filter((id): id is string => typeof id === 'string' && Boolean(product(id)))
    return Array.from(new Set(valid))
  } catch {
    return []
  }
}

function App() {
  const [panel, open] = useState<Panel | null>(null)
  const [bag, setBag] = useState(getBag)
  const [wishlistIds, setWishlistIds] = useState(getWishlist)
  const [storageError, setError] = useState(false)
  const lines = bag.map((i) => ({ ...i, p: product(i.id)! }))
  const total = lines.reduce((n, i) => n + i.qty * i.p.price, 0)
  const count = lines.reduce((n, i) => n + i.qty, 0)
  const wishlist = wishlistIds.map((id) => product(id)!).filter(Boolean)
  const isSaved = (id: string) => wishlistIds.includes(id)
  const toggleWishlist = (id: string) =>
    setWishlistIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]))
  const clearWishlist = () => setWishlistIds([])
  const location = useLocation()
  useStorefrontMotion(location.pathname)
  const main = useRef<HTMLElement>(null)
  const key = useRef(location.key)
  useLayoutEffect(() => {
    const path = location.pathname
    const id = path.split('/').at(-1)
    const item = path.startsWith('/product/') ? product(id) : undefined
    const label =
      item?.name ||
      categories.find((c) => categoryPath(c) === path) ||
      (
        {
          '/': 'Women & Men',
          '/about': 'About',
          '/lookbook': 'Open Air — Lookbook',
          '/checkout': 'Order preview',
        } as Record<string, string>
      )[path] ||
      'Page missing'
    document.title = label + ' — OUTNOON'
    const description =
      item?.description ||
      (path === '/about'
        ? 'Step inside the fictional OUTNOON atelier and trace the debut red windbreaker from a midday drawing to the Open Air line.'
        : path === '/lookbook'
          ? 'Open Air captures a crisp afternoon on the ridge with OUTNOON—an editorial study of Autumn Winter 2026.'
          : 'Discover ' + label + ' from OUTNOON—featured in Open Air, our Autumn Winter 2026 release.')
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document
      .querySelector('meta[property="og:image"]')
      ?.setAttribute('content', ASSET_BASE + (item ? item.id + '.webp' : 'cover.jpg'))
    if (key.current !== location.key) {
      open(null)
      main.current?.focus({ preventScroll: true })
      key.current = location.key
    }
  }, [location])

  useEffect(() => {
    try {
      localStorage.setItem(bagKey, JSON.stringify(bag))
    } catch {
      setError(true)
    }
  }, [bag])

  useEffect(() => {
    try {
      localStorage.setItem(wishlistKey, JSON.stringify(wishlistIds))
    } catch {
      setError(true)
    }
  }, [wishlistIds])

  function add(p: Product, size: string) {
    const index = bag.findIndex((i) => i.id === p.id && i.size === size)
    if (index < 0) setBag([...bag, { id: p.id, size, qty: 1 }])
    else change(index, bag[index].qty + 1)
    open('Bag')
  }
  function change(index: number, qty: number) {
    setBag(bag.map((item, i) => (i === index ? { ...item, qty } : item)).filter((i) => i.qty > 0))
  }
  return (
    <>
      <a className="skip" href="#main">
        Jump to main content
      </a>
      <header>
        <Link to="/" className="mark" aria-label="Outnoon home">
          <img src="/mark.svg" alt="" width="50" height="32" />
        </Link>
        <button className="mobile" onClick={() => open('Menu')}>
          <Icon name="menu" />
          Menu
        </button>
        <nav aria-label="Primary">
          <button aria-expanded={panel === 'Shop'} onClick={() => open('Shop')}>
            Shop <Icon name="plus" />
          </button>
          <Link to="/lookbook">Lookbook</Link>
          <Link to="/about">About</Link>
        </nav>
        <button className="search" onClick={() => open('Search')} aria-label="Search">
          <Icon name="search" />
          <span>Search</span>
        </button>
        <button
          className="wishlist-btn"
          onClick={() => open('Wishlist')}
          aria-label={`Wishlist (${wishlist.length})`}
        >
          <Icon name="heart" fill={wishlist.length > 0} />
          <span className="wishlist-label">Wishlist</span>
          <span className="wishlist-count">({wishlist.length})</span>
        </button>
        <button className="bag" onClick={() => open('Bag')}>
          Bag ({count})
        </button>
      </header>
      <main id="main" tabIndex={-1} ref={main}>
        <div key={location.pathname} className="page">
          <Outlet
            context={{ open, add, lines, total, wishlist, isSaved, toggleWishlist } satisfies Store}
          />
        </div>
      </main>
      <footer>
        <div className="foot-top">
          <Link to="/" aria-label="Home">
            <img src="/mark.svg" alt="" width="60" height="38" />
          </Link>
          <div>
            {categories.map((c) => (
              <Link key={c} to={categoryPath(c)}>
                {c}
              </Link>
            ))}
          </div>
          <div>
            <Link to="/lookbook">Lookbook</Link>
            <Link to="/about">About</Link>
            <button onClick={() => open('Size guide')}>Size guide</button>
          </div>
          <div>
            <button onClick={() => open('Shipping & returns')}>Shipping &amp; returns</button>
            <button onClick={() => open('Privacy')}>Privacy</button>
          </div>
          <button
            className="arrow"
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'instant'
                  : 'smooth',
              })
              document.querySelector<HTMLAnchorElement>('.mark')?.focus({ preventScroll: true })
            }}
          >
            Return to top <Icon name="up" />
          </button>
        </div>
        <Link to="/" aria-label="Outnoon home">
          <Wordmark />
        </Link>
        <div className="row">
          <span>OUTNOON · Fictional storefront template</span>
          <span>United States (USD $)</span>
        </div>
      </footer>
      {panel && (
        <Drawer
          key={panel}
          title={panel}
          placement={panel === 'Shop' ? 'top' : 'right'}
          close={() => open(null)}
        >
          {panel === 'Search' ? (
            <Search />
          ) : panel === 'Wishlist' ? (
            <WishlistPanel
              items={wishlist}
              storageError={storageError}
              onAdd={add}
              onRemove={toggleWishlist}
              onClear={clearWishlist}
              onClose={() => open(null)}
            />
          ) : panel === 'Bag' ? (
            <>
              {storageError && (
                <p role="alert">Browser storage is blocked. Your bag will clear on page reload.</p>
              )}
              {lines.length === 0 ? (
                <div className="bag-empty">
                  <p>Your bag has no items.</p>
                  <Link to="/shop" className="solid row">
                    Browse the collection <Icon name="right" />
                  </Link>
                </div>
              ) : (
                <>
                  <div className="bag-lines">
                    {lines.map(({ p, qty, size }, i) => (
                      <div className="line" key={p.id + size}>
                        <Link to={'/product/' + p.id}>
                          <Flat p={p} />
                        </Link>
                        <div>
                          <Link to={'/product/' + p.id}>{p.name}</Link>
                          <p>
                            {p.color} · {size}
                          </p>
                          <div className="stepper">
                            <button
                              aria-label={'Decrease ' + p.name + ' quantity'}
                              disabled={qty === 1}
                              onClick={() => change(i, qty - 1)}
                            >
                              <Icon name="minus" />
                            </button>
                            <span aria-live="polite">{qty}</span>
                            <button
                              aria-label={'Increase ' + p.name + ' quantity'}
                              onClick={() => change(i, qty + 1)}
                            >
                              <Icon name="plus" />
                            </button>
                          </div>
                        </div>
                        <div>
                          {money(qty * p.price)}
                          <button className="underline" onClick={() => change(i, 0)}>
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="subtotal">
                    <div className="row" aria-live="polite">
                      Subtotal <span>{money(total)} USD</span>
                    </div>
                    <Link className="solid row" to="/checkout">
                      Preview checkout <Icon name="right" />
                    </Link>
                    <button className="underline" onClick={() => open(null)}>
                      Keep exploring
                    </button>
                  </div>
                </>
              )}
            </>
          ) : panel === 'Shop' || panel === 'Menu' ? (
            <nav className="menu" aria-label="Browse">
              {categories.map((c) => (
                <Link key={c} className="row" to={categoryPath(c)}>
                  {c}
                  <Icon name="upRight" />
                </Link>
              ))}
              {panel === 'Menu' && (
                <>
                  <Link to="/lookbook">Lookbook</Link>
                  <Link to="/about">About</Link>
                </>
              )}
            </nav>
          ) : panel === 'Size guide' ? (
            <div className="information">
              <p>
                Measure your body in centimeters before ordering. Select jackets and tops by chest
                width, and pick pants or denim by waist.
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Size</th>
                    <th>Chest</th>
                    <th>Waist</th>
                  </tr>
                </thead>
                <tbody>
                  {['XS', 'S', 'M', 'L', 'XL'].map((s, i) => (
                    <tr key={s}>
                      <th>{s}</th>
                      <td>
                        {80 + i * 8}–{87 + i * 8}
                      </td>
                      <td>
                        {60 + i * 8}–{67 + i * 8}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                Right on the border? Size up for an easier drape. All accessories come in one size.
              </p>
            </div>
          ) : panel === 'Privacy' ? (
            <div className="information">
              <p>
                Items stay saved locally in your browser. Take pieces out one by one, or wipe site
                data to reset.
              </p>
              <p>
                This demo runs on your device with no analytics, ad cookies, or payment processing.
              </p>
            </div>
          ) : (
            <div className="information">
              <p>This storefront is a demo. Purchases, shipping, and returns are turned off.</p>
              <p>
                All amounts appear in US dollars. You can inspect your bag in the checkout preview
                without entering card or address info.
              </p>
            </div>
          )}
        </Drawer>
      )}
      <ScrollRestoration />
    </>
  )
}

function Drawer({
  title,
  placement = 'right',
  close,
  children,
}: {
  title: string
  placement?: 'right' | 'top'
  close: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    dialog.querySelector('input')?.focus()
    return () => dialog.close()
  }, [])
  useDrawerMotion(ref, placement)
  return (
    <dialog
      ref={ref}
      className={placement === 'top' ? 'drawer-top' : undefined}
      aria-labelledby="drawer-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="drawer">
        <div className="row drawer-title">
          <h2 id="drawer-title">{title}</h2>
          <button aria-label="Close" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

function Search() {
  const [query, set] = useState('')
  const matches = searchPieces(query)
  return (
    <>
      <input
        type="search"
        placeholder="Search pieces or colors"
        aria-label="Search pieces or colors"
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      <p role="status">
        {!query
          ? 'Full lineup'
          : matches.length
            ? matches.length + (matches.length === 1 ? ' match' : ' matches')
            : 'Nothing found. Try a shade or garment like “jeans”.'}
      </p>
      {matches.map((p) => (
        <Link className="line result" key={p.id} to={'/product/' + p.id}>
          <Flat p={p} />
          <div>
            {p.name}
            <p>{p.color}</p>
          </div>
          <span>{money(p.price)}</span>
        </Link>
      ))}
    </>
  )
}

function WishlistPanel({
  items,
  storageError,
  onAdd,
  onRemove,
  onClear,
  onClose,
}: {
  items: Product[]
  storageError: boolean
  onAdd: (p: Product, size: string) => void
  onRemove: (id: string) => void
  onClear: () => void
  onClose: () => void
}) {
  const [sizes, setSizes] = useState<Record<string, string>>({})
  return (
    <>
      {storageError && (
        <p role="alert">Browser storage is blocked. Your wishlist will clear on page reload.</p>
      )}
      {items.length === 0 ? (
        <div className="bag-empty wishlist-empty">
          <p>Your wishlist has no saved items.</p>
          <Link to="/shop" className="solid row">
            Browse the collection <Icon name="right" />
          </Link>
        </div>
      ) : (
        <>
          <p className="muted" role="status">
            {items.length} {items.length === 1 ? 'saved piece' : 'saved pieces'}
          </p>
          <div className="bag-lines wishlist-lines">
            {items.map((p) => {
              const many = p.sizes.length > 1
              const defaultSize = p.sizes.includes('M') ? 'M' : p.sizes[0]
              const size = sizes[p.id] || defaultSize
              return (
                <div className="line" key={p.id}>
                  <Link to={'/product/' + p.id}>
                    <Flat p={p} />
                  </Link>
                  <div>
                    <Link to={'/product/' + p.id}>{p.name}</Link>
                    <p>{p.color}</p>
                    <div className="wishlist-item-actions">
                      {many ? (
                        <label className="wishlist-size">
                          <span>{size}</span>
                          <Icon name="down" />
                          <select
                            aria-label={'Size for ' + p.name}
                            value={size}
                            onChange={(e) =>
                              setSizes((prev) => ({ ...prev, [p.id]: e.target.value }))
                            }
                          >
                            {p.sizes.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </label>
                      ) : (
                        <span className="muted wishlist-onesize">{p.sizes[0]}</span>
                      )}
                      <button
                        type="button"
                        className="underline"
                        onClick={() => onAdd(p, size)}
                      >
                        Add to bag
                      </button>
                    </div>
                  </div>
                  <div>
                    {money(p.price)}
                    <button
                      type="button"
                      className="underline"
                      onClick={() => onRemove(p.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="subtotal">
            <Link to="/shop" className="solid row">
              Browse the collection <Icon name="right" />
            </Link>
            <div className="row wishlist-footer-actions">
              <button type="button" className="underline" onClick={onClear}>
                Clear wishlist
              </button>
              <button type="button" className="underline" onClick={onClose}>
                Keep exploring
              </button>
            </div>
          </div>
        </>
      )}
    </>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'shop/:category?', element: <Shop /> },
      { path: 'product/:id', element: <ProductPage /> },
      { path: 'lookbook', element: <Lookbook /> },
      { path: 'about', element: <About /> },
      { path: 'checkout', element: <Checkout /> },
      { path: '*', element: <Missing /> },
    ],
  },
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

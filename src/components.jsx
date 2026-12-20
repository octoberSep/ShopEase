import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useShop } from './store.jsx';
import { categories, money } from './data.js';

const PATHS = {
  search: 'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm8 14-4.3-4.3',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 7 0 0 1 14 0',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  bag: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2',
  chev: 'M6 9l6 6 6-6',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M5 12l4 4 9-9',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
};
export function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
export function ProductImage({ image, slug, alt }) {
const imageUrl = image
  ? image.startsWith("http")
   ? image
   : `http://127.0.0.1:8000${image}`
: `${import.meta.env.BASE_URL}images/${slug}.jpeg`;

return (
<img
  src={imageUrl}
  alt={alt || slug}
  className="product-image"
/>
);
} 
export function Stars({ value = 0 }) {
  const rating = Math.round((parseFloat(value) || 0) * 10) / 10;
  return (
  <span className="stars">
    ★ {rating.toFixed(1)}
    </span>
  );
}

export function Breadcrumb({ items }) {
  return (
    <nav className="crumbs">
      {items.map((it, i) => (
        <span key={i}>
          {it.to ? <Link to={it.to}>{it.label}</Link> : <b>{it.label}</b>}
          {i < items.length - 1 && ' / '}
        </span>
      ))}
    </nav>
  );
}

export function ProductCard({ p }) {
  const { addToCart, toggleWish, wish } = useShop();
  const [added, setAdded] = useState(false);
  const liked = wish.includes(p.id);
  const out = p.stock === 0;
  const pct = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  const onAdd = () => { addToCart(p.id); setAdded(true); setTimeout(() => setAdded(false), 1200); };
  return (
    <article className="card product">
      <Link to={`/product/${p.id}`} className="card-img">
        <ProductImage image={p.image} slug={p.slug} alt={p.name} />
        {pct > 0 && <span className="tag">-{pct}%</span>}
        {p.isNew && <span className="tag">New</span>}
      </Link>
      <button className={`heart ${liked ? 'on' : ''}`} onClick={() => toggleWish(p.id)} aria-label="Toggle wishlist">
        <Icon name="heart" size={16} />
      </button>
      <div className="card-body">
        <div className="meta"><span>{p.category || p.cat}</span><Stars value={p.rating} /></div>
        <Link to={`/product/${p.id}`} className="title">{p.name}</Link>
        <div className="price">{money(p.price)} {p.was && <s>{money(p.was)}</s>}</div>
        <div className="row-btns">
          <button className="btn-dark sm" disabled={out} onClick={onAdd}>
            {out ? 'Out of Stock' : added ? 'Added ✓' : 'Add to Cart'}
          </button>
          <Link className="btn-line sm" to={`/product/${p.id}`}>Quick View</Link>
        </div>
      </div>
    </article>
  );
}

export function Stepper({ value, onChange }) {
  return (
    <div className="stepper">
      <button onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease">−</button>
      <span>{value}</span>
      <button onClick={() => onChange(value + 1)} aria-label="Increase">+</button>
    </div>
  );
}

export function Header() {
  const { count, wish, user } = useShop();
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');
  const nav = useNavigate();
  const loc = useLocation();
  useEffect(() => { setMenu(false); setSearchOpen(false); }, [loc.pathname]);
  const onSearch = (e) => { e.preventDefault(); nav(`/shop?q=${encodeURIComponent(q)}`); };
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Link to="/" className="logo"><span className="logo-mark">S</span>ShopEase</Link>
        <nav className={`nav ${menu ? 'open' : ''}`}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <div className="dd">
            <span className="dd-btn">Categories <Icon name="chev" size={14} /></span>
            <div className="dd-menu">
              {categories.map((c) => (
                <Link key={c.name} to={`/shop?category=${encodeURIComponent(c.name)}`}>{c.name}</Link>
              ))}
            </div>
          </div>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
        </nav>
        <div className="hdr-icons">
          <button className="ico-btn" onClick={() => setSearchOpen((s) => !s)} aria-label="Search"><Icon name="search" /></button>
          <Link className="ico-btn" to={user ? '/account' : '/login'} aria-label="Account"><Icon name="user" /></Link>
          <Link className="ico-btn" to="/wishlist" aria-label="Wishlist">
            <Icon name="heart" />{wish.length > 0 && <b className="badge gold">{wish.length}</b>}
          </Link>
          <Link className="ico-btn" to="/cart" aria-label="Cart">
            <Icon name="bag" />{count > 0 && <b className="badge">{count}</b>}
          </Link>
          <button className="ico-btn menu-btn" onClick={() => setMenu((m) => !m)} aria-label="Menu">☰</button>
        </div>
      </div>
      {searchOpen && (
        <form className="wrap search-bar" onSubmit={onSearch}>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." />
          <button className="btn-dark sm" type="submit">Search</button>
        </form>
      )}
    </header>
  );
}

export function Footer() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const onJoin = (e) => {
    e.preventDefault();
    setMsg(/\S+@\S+\.\S+/.test(email) ? 'Thanks for subscribing!' : 'Please enter a valid email.');
    if (/\S+@\S+\.\S+/.test(email)) setEmail('');
  };
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <Link to="/" className="logo"><span className="logo-mark">S</span>ShopEase</Link>
          <p className="muted">Thoughtfully curated fashion, home objects, electronics, and everyday essentials designed for timeless living.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link><Link to="/shop">Shop All</Link><Link to="/about">About Us</Link><Link to="/contact">Contact Us</Link>
        </div>
        <div>
          <h4>Customer Service</h4>
          <Link to="/track-order">Shipping Information</Link>
          <Link to="/policy/returns">Returns and Refunds</Link>
          <Link to="/policy/privacy">Privacy Policy</Link>
          <Link to="/policy/terms">Terms and Conditions</Link>
        </div>
        <div>
          <h4>Newsletter</h4>
          <form className="news" onSubmit={onJoin}>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" />
            <button className="btn-dark sm" type="submit">Join</button>
          </form>
          {msg && <p className="muted small">{msg}</p>}
        </div>
      </div>
      <div className="wrap ftr-bottom">
        <span>© 2026 ShopEase. All rights reserved.</span>
        <span>Crafted for discerning everyday shoppers.</span>
      </div>
    </footer>
  );
}

export function Layout() {
  return (
    <>
      <Header />
      <main><Outlet /></main>
      <Footer />
    </>
  );
}

export function OrderSummary({ children, lines, subtotal, discount, shipping, tax, total }) {
  return (
    <aside className="card summary">
      <h3>Order Summary</h3>
      {lines}
      <div className="sum-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
      {discount > 0 && <div className="sum-row green"><span>Promo (EASE15)</span><span>-{money(discount)}</span></div>}
      <div className="sum-row"><span>Shipping</span><span>{shipping ? money(shipping) : 'Complimentary'}</span></div>
      {tax !== undefined && <div className="sum-row"><span>Estimated Tax</span><span>{money(tax)}</span></div>}
      <div className="sum-total"><span>{tax !== undefined ? 'Total' : 'Estimated Total'}</span><strong>{money(total)}</strong></div>
      {children}
    </aside>
  );
}

export function AuthSplit({ mode, children }) {
  const copy = mode === 'login'
    ? ['Curated objects for considered living.', 'Sign in to access your saved wishlist, track orders, and enjoy effortless checkout.']
    : ['Join a calmer way to shop.', 'Create an account for personalized wishlists, faster checkout, and live order tracking.'];
  return (
    <div className="auth-split">
      <div className="auth-art">
        <Link to="/" className="logo light"><span className="logo-mark inv">S</span>ShopEase</Link>
        <div className="art-img">
          <img
            src={`${import.meta.env.BASE_URL}images/${mode === 'login' ? 'login.jpeg' : 'signup.jpeg'}`}
            alt="ShopEase"
            style={{ width: '100%', height: '100%', objectFit: 'cover'}}
             />
             </div>
             <h2>{copy[0]}</h2>
        <p>{copy[1]}</p>
      </div>
      <div className="auth-form">{children}</div>
    </div>
  );
}

export function AdminLayout() {
  const { pathname } = useLocation();
  const { logout } = useShop();
  return (
    <div className="admin">
      <aside className="admin-side">
        <Link to="/admin" className="logo"><span className="logo-mark">S</span>ShopEase</Link>
        <nav>
          <NavLink to="/admin" end>Overview</NavLink>
          <NavLink to="/admin/catalog">Products &amp; Catalog</NavLink>
          <NavLink to="/admin/catalog?tab=orders" className={pathname === '/admin/catalog' ? '' : ''}>Orders</NavLink>
          <NavLink to="/admin/catalog?tab=customers">Customers</NavLink>
        </nav>
        <Link to="/" className="store-link">View Storefront</Link>
      </aside>
      <div className="admin-main"><Outlet /></div>
    </div>
  );
}

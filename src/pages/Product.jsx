import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard, ProductImage, Stepper, Stars, Breadcrumb, Icon } from '../components.jsx';
import { products, money } from '../data.js';
import { useShop } from '../store.jsx';

export default function Product() {
  const { id } = useParams();
  const p = products.find((x) => x.id === id);
  const { addToCart, toggleWish, wish } = useShop();
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('desc');
  const [postal, setPostal] = useState('');
  const [postalMsg, setPostalMsg] = useState('');
  const [sel, setSel] = useState({});
  const [added, setAdded] = useState(false);
  const [buyNow, setBuyNow] = useState(false);
  if (!p) return <div className="wrap center"><h2>Product not found</h2><Link to="/shop" className="more">Back to shop</Link></div>;

  const related = products.filter((x) => x.cat === p.cat && x.id !== p.id);
  const pool = related.length >= 4 ? related : [...related, ...products.filter((x) => x.id !== p.id && x.cat !== p.cat)];
  const out = p.stock === 0;
  const pct = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  const onAdd = () => { addToCart(p.id, qty); setAdded(true); setTimeout(() => setAdded(false), 1400); };
  const checkPostal = () => setPostalMsg(/^\d{5}$/.test(postal) ? 'Delivery available to this area in 3–5 business days.' : 'Please enter a valid 5-digit postal code.');
  const thumbs = [0, 1, 2, 3];

  return (
    <section className="wrap" style={{ paddingTop: 0 }}>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shop', to: '/shop' }, { label: p.cat, to: `/shop?category=${encodeURIComponent(p.cat)}` }, { label: p.name }]} />
      <div className="pdp" style={{ marginTop: 20 }}>
        <div className="gallery">
          <div className="main"><ProductImage slug={img === 0 ? p.slug : `${p.slug}-${img + 1}`} alt={p.name} /></div>
          <div className="thumbs">
            {thumbs.map((t) => (
              <button key={t} className={img === t ? 'on' : ''} onClick={() => setImg(t)} aria-label={`Image ${t + 1}`}>
                <ProductImage slug={t === 0 ? p.slug : `${p.slug}-${t + 1}`} />
              </button>
            ))}
          </div>
        </div>
        <div className="pdp-info">
          <div className="cat-label">{p.cat} {!out && <span className="status ok" style={{ marginLeft: 10 }}>In Stock</span>}</div>
          <h1>{p.name}</h1>
          <Stars value={p.rating} /> <span className="muted small">({p.reviews} Reviews)</span>
          <div className="big">{money(p.price)} {p.was && <s>{money(p.was)}</s>} {pct > 0 && <span className="tag" style={{ position: 'static', marginLeft: 10, fontSize: 12, border: '1px solid var(--line)' }}>Save {pct}%</span>}</div>
          <p className="muted">{p.desc}</p>

          {p.opts && Object.entries(p.opts).map(([label, values]) => (
            <div key={label} className="opt">
              <b>{label}: {sel[label] || values[0]}</b>
              <div className="opt-row">
                {values.map((v) => (
                  <button key={v} className={(sel[label] || values[0]) === v ? 'on' : ''}
                    onClick={() => setSel({ ...sel, [label]: v })}>{v}</button>
                ))}
              </div>
            </div>
          ))}

          <div className="buy">
            <Stepper value={qty} onChange={setQty} />
            <button className="btn-dark" style={{ flex: 1 }} disabled={out} onClick={onAdd}>
              <Icon name="bag" /> {out ? 'Out of Stock' : added ? 'Added to Cart ✓' : 'Add to Cart'}
            </button>
            <button className={`ico-btn btn-line`} style={{ width: 46, height: 46, color: wish.includes(p.id) ? 'var(--red)' : 'inherit' }}
              onClick={() => toggleWish(p.id)} aria-label="Wishlist"><Icon name="heart" /></button>
          </div>
          <button className="btn-line block" disabled={out} onClick={() => { onAdd(); setBuyNow(true); }}>Buy Now</button>
          {buyNow && <Link to="/checkout" className="btn-dark block" style={{ marginTop: 10 }}>Continue to Checkout →</Link>}

          <div className="card check-box" style={{ marginTop: 22 }}>
            <b>Check Delivery Availability</b>
            <div style={{ marginTop: 10 }}>
              <input className="sel" placeholder="Enter postal code (e.g. 94107)" value={postal} onChange={(e) => setPostal(e.target.value)} />
              <button className="btn-dark sm" style={{ flex: 'none', width: 90 }} onClick={checkPostal}>Check</button>
            </div>
            {postalMsg && <p className="small muted" style={{ marginBottom: 0 }}>{postalMsg}</p>}
          </div>
        </div>
      </div>

      <div className="tabs">
        {[['desc', 'Description'], ['spec', 'Specifications'], ['rev', `Customer Reviews (${p.reviews})`]].map(([k, l]) => (
          <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>
      <div className="tab-body">
        {tab === 'desc' && <p>{p.desc} Designed for everyday use with lasting materials and considered details.</p>}
        {tab === 'spec' && <table><tbody>
          <tr><td>Brand</td><td>{p.brand}</td></tr>
          <tr><td>Category</td><td>{p.cat}</td></tr>
          <tr><td>Availability</td><td>{out ? 'Out of stock' : `${p.stock} units`}</td></tr>
        </tbody></table>}
        {tab === 'rev' && <p>Rated {p.rating.toFixed(1)} out of 5 from {p.reviews} verified buyers.</p>}
      </div>

      <h2 style={{ margin: '40px 0 20px' }}>Related Products</h2>
      <div className="grid4">{pool.slice(0, 4).map((x) => <ProductCard key={x.id} p={x} />)}</div>
    </section>
  );
}

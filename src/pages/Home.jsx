import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard, ProductImage } from '../components.jsx';
import { products, categories } from '../data.js';
import { useShop } from '../store.jsx';

export default function Home() {
  const { applyPromo } = useShop();
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [offer, setOffer] = useState('');
  const trending = products.slice(0, 4);
  const best = products.slice(4, 8);
  const fresh = products.filter((p) => p.isNew).slice(0, 4);
  const claim = () => { applyPromo('EASE15'); setOffer('Code EASE15 applied at checkout.'); };
  return (
    <>
      <section className="hero wrap-full">
        <div className="wrap hero-in">
          <div>
            <h1>Discover Shopping, Redefined.</h1>
            <p>Explore thoughtfully selected products for every part of your lifestyle.</p>
            <div className="hero-btns">
              <Link className="btn-dark" to="/shop">Shop Now</Link>
              <Link className="btn-line" to="/shop">Explore Collections</Link>
            </div>
          </div>
          <div className="img" style={{ aspectRatio: '4/3', borderRadius: 12 }}>
           <img src={`${import.meta.env.BASE_URL}images/hero.jpeg`} 
           alt="ShopEase Collection"
           style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12}}
           /></div>
         </div>
      </section>

      <section className="wrap">
        <div className="sec-head"><div><h2>Featured Categories</h2><p>Six curated departments tailored for modern living.</p></div>
          <Link className="more" to="/shop">View All Categories →</Link></div>
        <div className="cats">
          {categories.map((c) => (
            <Link key={c.name} to={`/shop?category=${encodeURIComponent(c.name)}`} className="cat">
              <ProductImage slug={c.img} alt={c.name} />
              <div className="c-body"><b>{c.name}</b><br /><small>{c.count} Items</small></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <div className="sec-head"><div><h2>Trending Now</h2><p>Most sought-after pieces this week.</p></div>
          <Link className="more" to="/shop">Shop All →</Link></div>
        <div className="grid4">{trending.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      <section className="wrap">
        <div className="promo">
          <div className="pad">
            <span className="pill">Seasonal Offer</span>
            <h2 style={{ fontSize: 40, marginBottom: 14 }}>Complimentary Express Delivery &amp; 15% Off Orders Over $200</h2>
            <p className="muted">Use code <b>EASE15</b> at checkout on our full-price home, fashion, and lifestyle essentials.</p>
            <div style={{ marginTop: 26 }}>
              <button className="btn-dark" onClick={claim}>Claim Offer</button>
              {offer && <p className="small green" style={{ marginTop: 10 }}>{offer}</p>}
            </div>
          </div>
          <div className="img" style={{ minHeight: 320 }} >
            <img
              src={`${import.meta.env.BASE_URL}images/complimentary-banner.jpeg`}
              alt="Complimentary Express Delivery"
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius:12 }}
              /></div>
        </div>
      </section>

      <section className="wrap">
        <div className="sec-head"><div><h2>Bestselling Products</h2><p>Customer favorites with lasting craftsmanship.</p></div>
          <Link className="more" to="/shop">View Bestsellers →</Link></div>
        <div className="grid4">{best.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      <section className="wrap">
        <div className="sec-head"><div><h2>New Arrivals</h2><p>Fresh additions to our seasonal edit.</p></div>
          <Link className="more" to="/shop?new=1">Explore New In →</Link></div>
        <div className="grid4">{fresh.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      <section className="sand">
        <div className="wrap">
          <h2 style={{ textAlign: 'center', marginBottom: 6 }}>Loved by Thoughtful Shoppers</h2>
          <p className="muted" style={{ textAlign: 'center', marginTop: 0, marginBottom: 32 }}>Verified feedback from our global community.</p>
          <div className="grid3">
            {[
              ['"Every piece arrives packaged like a gallery gift."', 'Winter Ian', 'Verified Buyer — Paris'],
              ['"ShopEase makes finding cohesive home decor effortless. The ceramic vase transformed my study."', 'Kimchi', 'Verified Buyer — Seattle'],
              ['"Fast delivery, honest materials, and customer care that actually replies with guidance."', 'Justin', 'Verified Buyer — London'],
            ].map(([q, n, where]) => (
              <div key={n} className="card testi">
                <div className="stars-row">★★★★★</div>
                <p>{q}</p><b>{n}</b><span className="muted small">{where}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="card news-box" style={{ padding: 44 }}>
          <h2>Join the ShopEase Editorial List</h2>
          <p className="muted">Receive early access to seasonal releases, private offers, and curated living notes.</p>
          <form className="news" style={{ marginTop: 18 }} onSubmit={(e) => {
            e.preventDefault();
            const ok = /\S+@\S+\.\S+/.test(email);
            setMsg(ok ? 'Subscribed. Welcome to the list!' : 'Please enter a valid email.');
            if (ok) setEmail('');
          }}>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" />
            <button className="btn-dark" type="submit">Subscribe</button>
          </form>
          {msg && <p className="small" style={{ marginTop: 10 }}>{msg}</p>}
        </div>
      </section>
    </>
  );
}

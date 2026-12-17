import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Icon } from '../components.jsx';

export function About() {
  const feats = [
    ['Enduring Craft', 'Every garment, timepiece, and home object is vetted for longevity and repairability before joining our catalog.', 'check'],
    ['Honest Materials', 'We prioritize traceable merino wool, vegetable-tanned leather, hand-thrown stoneware, and recyclable packaging.', 'arrow'],
    ['Considered Delivery', 'Carbon-neutral shipping worldwide with transparent order tracking and effortless 30-day returns.', 'arrow'],
  ];
  return (
    <>
      <section className="wrap"><div className="about-hero">
        <div>
          <span className="pill">Our Story</span>
          <h1>Thoughtful Objects for Everyday Rituals</h1>
          <p className="muted" style={{ fontSize: 17 }}>Founded in 2021, ShopEase brings together independent ateliers, sustainable material makers, and contemporary designers under one calm, curated storefront.</p>
        </div>
        <div className="img" style={{ aspectRatio: '4/3', borderRadius: 12, overflow: 'hidden' }}>
          <img
             src={'${import.meta.env.BASE_URL}images/aboutus.jpeg'}
             alt="ShopEase Thoughtful everyday objects"
             style={{ width: '100', height: '100', objectFit: 'cover' }}
             />
          </div>
      </div></section>
      <section className="sand"><div className="wrap">
        <h2 style={{ marginBottom: 28 }}>What Guides Our Curation</h2>
        <div className="grid3">{feats.map(([t, d]) => (
          <div key={t} className="card feature"><div className="icon"><Icon name="check" size={26} /></div><h3>{t}</h3><p className="muted">{d}</p></div>
        ))}</div>
        <div className="card stats">
          <div>45+<small>Partner Ateliers</small></div>
          <div>38k<small>Happy Customers</small></div>
          <div>4.9<small>Average Rating</small></div>
          <Link to="/shop" className="btn-dark">Explore Our Collection</Link>
        </div>
      </div></section>
    </>
  );
}

export function Contact() {
  const [f, setF] = useState({ name: '', email: '', topic: 'Order & Shipping Inquiry', order: '', message: '' });
  const [err, setErr] = useState({});
  const [done, setDone] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Required';
    if (!/\S+@\S+\.\S+/.test(f.email)) er.email = 'Enter a valid email';
    if (f.message.trim().length < 10) er.message = 'Please write at least 10 characters';
    setErr(er);
    if (!Object.keys(er).length) { setDone(true); }
  };
  return (
    <section className="wrap">
      <div className="crumbs" style={{ paddingTop: 24 }}>Home / Contact Us</div>
      <div className="page-head" style={{ borderBottom: 0, paddingTop: 8 }}>
        <h1>Contact Concierge</h1>
        <p>Questions about sizing, orders, or bespoke gifting? Our team responds within one business day.</p>
      </div>
      <div className="contact-grid">
        <form className="card" onSubmit={submit} noValidate>
          {done && <div className="notice">Thanks, {f.name || 'friend'}. Our concierge will reply within one business day.</div>}
          <div className="form-row">
            <div className="field"><label>Your Name</label><input value={f.name} placeholder="Clara Bennett" onChange={(e) => setF({ ...f, name: e.target.value })} />{err.name && <div className="err">{err.name}</div>}</div>
            <div className="field"><label>Email Address</label><input value={f.email} placeholder="clara@example.com" onChange={(e) => setF({ ...f, email: e.target.value })} />{err.email && <div className="err">{err.email}</div>}</div>
            <div className="field"><label>Topic</label>
              <select className="sel" value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}>
                <option>Order &amp; Shipping Inquiry</option><option>Sizing &amp; Fit</option><option>Returns</option><option>Bespoke Gifting</option></select></div>
            <div className="field"><label>Order Number (Optional)</label><input value={f.order} placeholder="#SE-20489" onChange={(e) => setF({ ...f, order: e.target.value })} /></div>
          </div>
          <div className="field"><label>Message</label><textarea value={f.message} placeholder="How can we assist you today?" onChange={(e) => setF({ ...f, message: e.target.value })} />{err.message && <div className="err">{err.message}</div>}</div>
          <button className="btn-dark" type="submit">Send Message</button>
        </form>
        <aside className="card">
          <h3>CHARANYA VELAYUDHAN </h3>
          <p className="muted">7th Avenue<br />Kiwi, SL 94111</p>
          <hr style={{ border: 0, borderTop: '1px solid var(--line)' }} />
          <div className="info-row">october.charanya@gmail.com</div>
          <div className="info-row">+1 (415) 555-0148</div>
          <div className="info-row">Mon–Sat: 10:00 AM – 7:00 PM PST</div>
        </aside>
      </div>
    </section>
  );
}

const TITLES = { returns: 'Returns and Refunds', privacy: 'Privacy Policy', terms: 'Terms and Conditions' };
export function Policy() {
  const { slug } = useParams();
  const title = TITLES[slug] || 'Shipping Information';
  return (
    <section className="wrap center" style={{ maxWidth: 760 }}>
      <div className="crumbs"><Link to="/">Home</Link> / {title}</div>
      <h1 style={{ fontSize: 40, margin: '12px 0 16px' }}>{title}</h1>
      <p className="muted">This page summarises our {title.toLowerCase()}. Replace this placeholder text with your final policy copy.</p>
    </section>
  );
}

export function NotFound() {
  return <div className="center" style={{ textAlign: 'center' }}><h1>Page not found</h1><Link to="/" className="btn-dark" style={{ marginTop: 16 }}>Back to Home</Link></div>;
}

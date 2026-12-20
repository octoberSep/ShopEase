import { useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { ProductImage, Breadcrumb, Icon } from '../components.jsx';
import { products, orders, money } from '../data.js';
import { useShop } from '../store.jsx';

const STAGES = ['Order Placed', 'Packed at Atelier', 'In Transit', 'Delivered'];
const stageIndex = (status) => ({ Processing: 0, 'In Transit': 2, Delivered: 3 }[status] ?? 1);
const lineItems = (items) => items.map((i) => ({ ...i, p: products.find((p) => p.id === i.id) })).filter((i) => i.p);

export function Confirmation() {
  const { lastOrder } = useShop();
  const o = lastOrder || { ...orders[0], address: '418 cool Street, Suite 3B, Bangalore, KA 94111', email: 'Ian01@gmail.com', delivery: 'standard', eta: 'December 19 – December 21, 2026' };
  const first = (o.customer || 'Clara').split(' ')[0];
  return (
    <section className="wrap">
      <div className="card confirm">
        <div className="ok-circle"><Icon name="check" size={30} /></div>
        <div style={{ textAlign: 'center' }}>
          <span className="status">Order #{o.id}</span>
          <h1 style={{ margin: '16px 0 12px', fontSize: 44 }}>Thank You, {first}</h1>
          <p className="muted">Your order is confirmed and being prepared at our atelier. A confirmation receipt has been sent to <b style={{ color: 'var(--ink)' }}>{o.email || 'your email'}</b>.</p>
        </div>
        <div className="form-row" style={{ margin: '28px 0', paddingTop: 24, borderTop: '1px solid var(--line)' }}>
          <div><h4>Shipping Address</h4><p className="muted" style={{ margin: 0 }}>{o.customer}<br />{o.address}</p></div>
          <div><h4>Estimated Delivery</h4><p className="muted" style={{ margin: 0 }}>{o.eta}<br />{o.delivery === 'express' ? 'Express Courier' : 'Complimentary Standard Delivery'}</p></div>
        </div>
        <h4>Items Ordered</h4>
        {lineItems(o.items).map((i) => (
          <div key={i.id} className="mini" style={{ padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
            <ProductImage slug={i.p.slug} />
            <div style={{ flex: 1 }}><b>{i.p.name}</b><span>Qty: {i.qty}</span></div>
            <b>{money(i.p.price * i.qty)}</b>
          </div>
        ))}
        <div className="sum-total" style={{ marginTop: 18 }}><span>Total Paid</span><strong>{money(o.total)}</strong></div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link className="btn-dark" to={`/track-order?order=${o.id}`}>Track Order</Link>
          <Link className="btn-line" to="/shop">Continue Shopping</Link>
        </div>
      </div>
    </section>
  );
}
export function Track() {
  const [params] = useSearchParams();

  const [num, setNum] = useState(params.get('order') || '');
  const [email, setEmail] = useState('');
  const [found, setFound] = useState(null);
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const track = async (e) => {
    e.preventDefault();

    if (!num.trim() || !email.trim()) {
      setErr('Please enter your order number and email address.');
      setFound(null);
      return;
    }

    setLoading(true);
    setErr('');
    setFound(null);

    try {
      const url = `http://127.0.0.1:8000/api/track-order/?order_number=${encodeURIComponent(num.trim())}&email=${encodeURIComponent(email.trim())}`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Order not found.');
      }

      setFound({
        id: data.order_number,
        status: data.status,
        email: data.email,
        customer: data.customer,
        total: Number(data.total),
        date: new Date(data.created_at).toLocaleDateString('en-IN'),
        eta: 'To be confirmed',
        items: data.items,
      });

    } catch (error) {
      setErr(error.message || 'Unable to track your order.');
    } finally {
      setLoading(false);
    }
  };

  const idx = found ? stageIndex(found.status) : -1;

  return (
    <section className="wrap">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Order Tracking' }]} />

      <div className="page-head" style={{ marginTop: 16, borderBottom: 0 }}>
        <h1>Track Your Order</h1>
        <p>Enter your order number to view your order status.</p>
      </div>

      <form
        className="card"
        style={{
          padding: 22,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr auto',
          gap: 16,
          alignItems: 'end'
        }}
        onSubmit={track}
      >
        <div className="field" style={{ margin: 0 }}>
          <label>Order Number</label>
          <input
            value={num}
            onChange={(e) => setNum(e.target.value)}
            placeholder="Example: SE-XXXXXXXXXX"
          />
        </div>

        <div className="field" style={{ margin: 0 }}>
          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your checkout email"
          />
        </div>

        <button
          className="btn-dark"
          type="submit"
          disabled={loading}
          style={{ width: 140 }}
        >
          {loading ? 'Searching...' : 'Track'}
        </button>
      </form>

      {err && (
        <div className="notice bad" style={{ marginTop: 16 }}>
          {err}
        </div>
      )}

      {found && (
        <div className="card" style={{ padding: 30, marginTop: 20 }}>
          <div className="sec-head">
            <div>
              <span className="status">{found.status}</span>
              <h2 style={{ marginTop: 12 }}>
                Order #{found.id}
              </h2>
              <span className="muted small">
                Customer: {found.customer}
              </span>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span className="muted small">Estimated Arrival</span>
              <br />
              <b style={{ fontSize: 20 }}>{found.eta}</b>
            </div>
          </div>

          <div className="tracker">
            {STAGES.map((s, i) => (
              <div
                key={s}
                className={
                  i <= idx
                    ? (i === idx && i < 3 ? 'now' : 'done')
                    : ''
                }
              >
                <b>
                  {i <= idx && i !== 2
                    ? <Icon name="check" size={14} />
                    : null}
                  {' '}{s}
                </b>

                <span>
                  {i <= idx
                    ? found.date
                    : 'Awaiting update'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
export function Account() {
  const { user, logout, updateUser, lastOrder } = useShop();
  const [tab, setTab] = useState('orders');
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [saved, setSaved] = useState(false);
  const [addrs, setAddrs] = useState(['418 Jackson Street, Suite 3B, San Francisco, CA 94111']);
  if (!user) return <Navigate to="/login" replace state={{ from: '/account' }} />;
  const list = lastOrder ? [lastOrder, ...orders] : orders;
  const initials = user.name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <section className="wrap">
      <div className="profile">
        <div className="avatar">{initials}</div>
        <div style={{ flex: 1 }}><h1 style={{ fontSize: 40 }}>{user.name}</h1><span className="muted">{user.email} · ShopEase Gold Member</span></div>
        <button className="btn-line" onClick={() => { logout(); }}>Sign Out</button>
      </div>
      <div className="acct">
        <nav className="card side-nav">
          {[['orders', 'Order History'], ['profile', 'Profile Details'], ['addresses', 'Saved Addresses']].map(([k, l]) => (
            <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>
          ))}
        </nav>
        <div className="card panel">
          {tab === 'orders' && (<>
            <h2 style={{ marginBottom: 18 }}>Recent Orders</h2>
            <table><thead><tr><th>Order ID</th><th>Date</th><th>Status</th><th>Total</th><th>Action</th></tr></thead>
              <tbody>{list.map((o) => (
                <tr key={o.id}>
                  <td><b>#{o.id}</b></td><td className="muted">{o.date}</td>
                  <td><span className={`status ${o.status === 'Delivered' ? 'ok' : ''}`}>{o.status}</span></td>
                  <td>{money(o.total)}</td>
                  <td><Link to={`/track-order?order=${o.id}`}>{o.status === 'Delivered' ? 'Receipt' : 'Track'}</Link></td>
                </tr>))}</tbody></table>
          </>)}
          {tab === 'profile' && (<>
            <h2 style={{ marginBottom: 18 }}>Profile Details</h2>
            {saved && <div className="notice">Profile updated.</div>}
            <div className="form-row">
              <div className="field"><label>Full Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div className="field"><label>Email Address</label><input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            </div>
            <button className="btn-dark" onClick={() => { updateUser(form); setSaved(true); }}>Save Changes</button>
          </>)}
          {tab === 'addresses' && (<>
            <h2 style={{ marginBottom: 18 }}>Saved Addresses</h2>
            {addrs.map((a, i) => (
              <div key={i} className="addr"><span>{a}</span><button onClick={() => setAddrs(addrs.filter((_, j) => j !== i))}>Remove</button></div>
            ))}
            {!addrs.length && <p className="muted">No saved addresses.</p>}
            <button className="btn-line" onClick={() => setAddrs([...addrs, '—  New address (edit at checkout)'])}>+ Add Address</button>
          </>)}
        </div>
      </div>
    </section>
  );
}

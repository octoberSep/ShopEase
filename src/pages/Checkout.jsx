import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ProductImage, OrderSummary } from '../components.jsx';
import { money } from '../data.js';
import { useShop, totals } from '../store.jsx';

function Field({ f, set, err, k, label, span, ...rest }) {
  return (
    <div className="field" style={span ? { gridColumn: '1 / -1' } : null}>
      <label>{label}</label>
      <input value={f[k]} onChange={set(k)} {...rest} />
      {err[k] && <div className="err">{err[k]}</div>}
    </div>
  );
}

const blank = { email: '', phone: '', first: '', last: '', street: '', city: '', zip: '', delivery: 'standard', card: '', expiry: '', cvc: '' };

export default function Checkout() {
  const { items, subtotal, promo, user, placeOrder } = useShop();
  const nav = useNavigate();
  const [f, setF] = useState({ ...blank, email: user?.email || '', first: user?.name?.split(' ')[0] || '', last: user?.name?.split(' ').slice(1).join(' ') || '' });
  const [err, setErr] = useState({});
  const t = totals(subtotal, promo, f.delivery === 'express');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
  e.preventDefault();

  const er = {};
  const req = ['email', 'phone', 'first', 'last', 'street', 'city', 'zip', 'card', 'expiry', 'cvc'];

  req.forEach((k) => {
    if (!f[k].trim()) er[k] = 'Required';
  });

  if (f.email && !/\S+@\S+\.\S+/.test(f.email)) {
    er.email = 'Invalid email';
  }

  if (f.card && f.card.replace(/\s/g, '').length < 12) {
    er.card = 'Enter a valid card number';
  }

  setErr(er);
  if (Object.keys(er).length) return;
   try {
    const customerName = `${f.first} ${f.last}`;

    const response = await fetch('http://127.0.0.1:8000/api/orders/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customer: customerName,
        email: f.email,
        total: Number(t.total).toFixed(2),
        status: 'Processing',
        items: items.map((i) => ({
          id: i.id,
          qty: i.qty,
        })),
      }),
    });

    if (!response.ok) {
      throw new Error('Unable to create your order. Please try again.');
    }

    const savedOrder = await response.json();

    const order = {
      id: savedOrder.order_number,
      date: savedOrder.created_at,
      status: savedOrder.status,
      customer: savedOrder.customer,
      email: savedOrder.email,
      address: `${f.street}, ${f.city} ${f.zip}`,
      items: items.map((i) => ({
        id: i.id,
        qty: i.qty,
      })),
      total: Number(savedOrder.total),
      delivery: f.delivery,
      eta: 'To be confirmed',
    };

    placeOrder(order);
    nav('/order-confirmation');

  } catch (error) {
    console.error('Order error:', error);
    alert(error.message);
  }
};

  if (!items.length) return (
    <div className="center"><div className="empty"><h3>Your cart is empty</h3><Link to="/shop" className="btn-dark" style={{ marginTop: 14 }}>Shop now</Link></div></div>
  );

  return (
    <>
      <header className="co-hdr"><div className="wrap">
        <Link to="/" className="logo"><span className="logo-mark">S</span>ShopEase</Link>
        <span className="small">🔒 Secure Checkout</span>
        <Link to="/cart" className="more small">Back to Cart</Link>
      </div></header>
      <div className="wrap co">
        <form onSubmit={submit} noValidate>
          <div className="card"><h2>Contact Information</h2>
            <div className="form-row"><Field f={f} set={set} err={err} k="email" label="Email Address" /><Field f={f} set={set} err={err} k="phone" label="Phone Number" placeholder="+1 (415) 555-0192" /></div>
          </div>
          <div className="card"><h2>Shipping Address</h2>
            <div className="form-row"><Field f={f} set={set} err={err} k="first" label="First Name" /><Field f={f} set={set} err={err} k="last" label="Last Name" /></div>
            <Field f={f} set={set} err={err} k="street" label="Street Address" span />
            <div className="form-row"><Field f={f} set={set} err={err} k="city" label="City" /><Field f={f} set={set} err={err} k="zip" label="Postal Code" /></div>
          </div>
          <div className="card"><h2>Delivery Method</h2>
            {[['standard', 'Complimentary Standard Delivery', '3–5 business days', 'Free'], ['express', 'Express Courier', '1–2 business days with signature', money(18)]].map(([v, l, d, price]) => (
              <label key={v} className={`radio ${f.delivery === v ? 'on' : ''}`}>
                <span><input type="radio" name="delivery" checked={f.delivery === v} onChange={() => setF({ ...f, delivery: v })} />
                  <b>{l}</b><br /><small className="muted">{d}</small></span>
                <b>{price}</b>
              </label>
            ))}
          </div>
          <div className="card"><h2>Payment Details</h2>
            <Field f={f} set={set} err={err} k="card" label="Card Number" placeholder="4242 4242 4242 4242" span />
            <div className="form-row"><Field f={f} set={set} err={err} k="expiry" label="Expiry Date" placeholder="MM / YY" /><Field f={f} set={set} err={err} k="cvc" label="Security Code" placeholder="123" /></div>
          </div>
          <button className="btn-dark block" type="submit" style={{ height: 52 }} >Pay {money(t.total)}</button>
        </form>

        <OrderSummary subtotal={subtotal} discount={t.discount} shipping={t.shipping} tax={t.tax} total={t.total}
          lines={items.map((i) => (
            <div key={i.id} className="mini">
              <ProductImage slug={i.product.slug} />
              <div style={{ flex: 1 }}><b>{i.product.name}</b><span>Qty: {i.qty}</span></div>
              <b>{money(i.product.price * i.qty)}</b>
            </div>
          ))}>
          <p className="secure">256-bit encrypted checkout · 30-day complimentary returns</p>
        </OrderSummary>
      </div>
    </>
  );
}

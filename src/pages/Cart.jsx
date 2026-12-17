import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ProductImage, Stepper, Breadcrumb, OrderSummary, Icon } from '../components.jsx';
import { money } from '../data.js';
import { useShop, totals } from '../store.jsx';

export default function Cart() {
  const { items, subtotal, setQty, removeFromCart, applyPromo, promo } = useShop();
  const nav = useNavigate();
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const t = totals(subtotal, promo, false);
  const apply = () => {
    const ok = applyPromo(code);
    setMsg(ok ? 'Promo EASE15 applied: 15% off.' : 'That code is not valid.');
    if (ok) setCode('');
  };
  return (
    <section className="wrap">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shopping Cart' }]} />
      <div className="page-head" style={{ marginTop: 16 }}>
        <h1>Shopping Cart</h1><p>Review your items and proceed to checkout.</p>
      </div>
      {items.length === 0 ? (
        <div className="empty"><h3>Your cart is empty</h3><p className="muted">Browse the collection and add something you love.</p>
          <Link className="btn-dark" to="/shop" style={{ marginTop: 16 }}>Continue Shopping</Link></div>
      ) : (
        <div className="cart-layout">
          <div>
            {items.map(({ id, qty, product: p }) => (
              <div key={id} className="card line">
                <ProductImage slug={p.slug} alt={p.name} />
                <div>
                  <div className="sub">{p.cat}</div>
                  <Link to={`/product/${p.id}`} style={{ fontWeight: 600 }}>{p.name}</Link>
                  <div className="sub">{money(p.price)} each</div>
                </div>
                <Stepper value={qty} onChange={(v) => setQty(id, v)} />
                <div className="lp">{money(p.price * qty)}</div>
                <button className="trash" onClick={() => removeFromCart(id)} aria-label="Remove item"><Icon name="trash" /></button>
              </div>
            ))}
            <Link to="/shop" className="more" style={{ fontSize: 14 }}>← Continue Shopping</Link>
          </div>
          <OrderSummary subtotal={subtotal} discount={t.discount} shipping={0} total={subtotal - t.discount}
            lines={null}>
            <div className="promo-in">
              <input placeholder="Promo code (try EASE15)" value={code} onChange={(e) => setCode(e.target.value)} />
              <button className="btn-line sm" style={{ flex: 'none', width: 84 }} onClick={apply}>Apply</button>
            </div>
            {msg && <p className="small muted">{msg}</p>}
            <button className="btn-dark" onClick={() => nav('/checkout')}>Proceed to Checkout</button>
            <Link className="btn-line" to="/shop" style={{ display: 'flex' }}>Continue Shopping</Link>
          </OrderSummary>
        </div>
      )}
    </section>
  );
}

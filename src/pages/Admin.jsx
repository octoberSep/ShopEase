import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { products, orders, categories, money } from '../data.js';
import { getProducts } from '../api.js';

const statusClass = (s) => ({ Delivered: 'ok', 'In Transit': 'dark', Processing: '' }[s] ?? '');

export function Dashboard() {
  const low = products.filter((p) => p.stock <= 6);
  return (
    <>
      <div className="admin-top"><h2>Administration Overview</h2><span className="small">Admin: <b>Charanya Velayudhan</b> <span className="status" style={{ marginLeft: 8 }}>CV</span></span></div>
      <div className="admin-body">
        <div className="kpis">
          {[['Monthly Revenue', '₹84,920', '+14.2% vs last month'], ['Active Orders', '142', '28 awaiting dispatch'], ['Total Customers', '3,840', '+196 new this month'], ['Low Stock Alerts', String(low.length), 'Requires restock review']].map(([l, v, s]) => (
            <div key={l} className="card kpi"><small>{l}</small><strong>{v}</strong><span className="small muted">{s}</span></div>
          ))}
        </div>
        <div className="two">
          <div className="card">
            <div className="sec-head" style={{ margin: 0 }}><h3>Recent Orders</h3><Link className="more small" to="/admin/catalog?tab=orders">Manage All</Link></div>
            <table style={{ marginTop: 16 }}><thead><tr><th>Order</th><th>Customer</th><th>Status</th><th>Amount</th></tr></thead>
              <tbody>{orders.slice(0, 3).map((o) => (
                <tr key={o.id}><td><b>#{o.id}</b></td><td>{o.customer}</td><td><span className={`status ${statusClass(o.status)}`}>{o.status}</span></td><td style={{ textAlign: 'right' }}>{money(o.total)}</td></tr>
              ))}</tbody></table>
          </div>
          <div className="card">
            <h3>Low Stock Inventory</h3>
            <div style={{ marginTop: 14 }}>
              {low.map((p) => (
                <div key={p.id} className="low"><div><b>{p.name}</b><small>{p.cat} · SKU-{p.id.padStart(3, '0')}</small></div>
                  <span className={p.stock === 0 ? 'pill-red' : 'status'}>{p.stock} left</span></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const TABS = [['products', 'Products & Inventory'], ['categories', 'Categories'], ['orders', 'Orders'], ['customers', 'Customers']];

export function Catalog() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'products';
  const [list, setList] = useState(products);
  useEffect(() => {
getProducts()
.then((data) => {
console.log("Admin API products:", data);

const backendProducts = data.map((p) => ({
...p,
price: Number(p.price),
cat: p.category || p.cat || "",
stock: Number(p.stock ?? 0),
}));

setList(backendProducts);
})
.catch((error) => {
console.error("Admin products loading error:", error);
});
}, []);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: '', cat: categories[0].name, price: '', stock: '' });
  const [msg, setMsg] = useState('');
  const customers = [...new Set(orders.map((o) => o.customer))];

  const save = () => {
    if (!form.name.trim() || !(Number(form.price) > 0)) return setMsg('Enter a name and a valid price.');
    setList([...list, { id: String(Date.now()), slug: 'watch', name: form.name, cat: form.cat, brand: 'ShopEase', price: Number(form.price), rating: 0, reviews: 0, stock: Number(form.stock) || 0, desc: '' }]);
    setModal(false); setForm({ name: '', cat: categories[0].name, price: '', stock: '' }); setMsg('');
  };

  return (
    <>
      <div className="admin-top"><h2>Catalog, Orders &amp; Customers</h2>
        <button className="btn-dark" onClick={() => setModal(true)}>+ Add Product</button></div>
      <div className="admin-body">
        <div className="admin-tabs">
          {TABS.map(([k, l]) => <Link key={k} className={tab === k ? 'on' : ''} to={`/admin/catalog?tab=${k}`}>{l}</Link>)}
        </div>
        <div className="card" style={{ padding: 8 }}>
          {tab === 'products' && (
            <table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th></tr></thead>
              <tbody>{list.map((p) => (
                <tr key={p.id}><td><b>{p.name}</b></td><td className="muted">{p.cat}</td><td>{money(p.price)}</td><td>{p.stock}</td>
                  <td style={{ textAlign: 'right' }}><span className={`status ${p.stock === 0 ? 'red' : p.stock <= 6 ? '' : 'ok'}`}>{p.stock === 0 ? 'Out of Stock' : p.stock <= 6 ? 'Low Stock' : 'In Stock'}</span></td></tr>
              ))}</tbody></table>
          )}
          {tab === 'categories' && (
            <table><thead><tr><th>Category</th><th>Items</th></tr></thead>
              <tbody>{categories.map((c) => <tr key={c.name}><td><b>{c.name}</b></td><td>{c.count}</td></tr>)}</tbody></table>
          )}
          {tab === 'orders' && (
            <table><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Status</th><th>Total</th></tr></thead>
              <tbody>{orders.map((o) => (
                <tr key={o.id}><td><b>#{o.id}</b></td><td>{o.customer}</td><td className="muted">{o.date}</td><td><span className={`status ${statusClass(o.status)}`}>{o.status}</span></td><td>{money(o.total)}</td></tr>
              ))}</tbody></table>
          )}
          {tab === 'customers' && (
            <table><thead><tr><th>Customer</th><th>Orders</th></tr></thead>
              <tbody>{customers.map((c) => <tr key={c}><td><b>{c}</b></td><td>{orders.filter((o) => o.customer === c).length}</td></tr>)}</tbody></table>
          )}
        </div>
      </div>
      {modal && (
        <div className="modal-bg" onClick={() => setModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: 16 }}>Add Product</h3>
            <div className="field"><label>Product Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="form-row">
              <div className="field"><label>Category</label><select className="sel" value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })}>{categories.map((c) => <option key={c.name}>{c.name}</option>)}</select></div>
              <div className="field"><label>Price ($)</label><input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></div>
            </div>
            <div className="field"><label>Stock</label><input value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></div>
            {msg && <div className="err">{msg}</div>}
            <div className="modal-actions"><button className="btn-line" onClick={() => setModal(false)}>Cancel</button><button className="btn-dark" onClick={save}>Save Product</button></div>
          </div>
        </div>
      )}
    </>
  );
}

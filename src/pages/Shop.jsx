import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components.jsx';
import { categories, products as localProducts } from '../data.js';
import { getProducts } from '../api.js';

export default function Shop() {
  const [products, setProducts] = useState(localProducts);
  useEffect(() => {
getProducts()
.then((data) => {
console.log("API products:", data);

const backendProducts = data.map((p) => ({
...p,
price: Number(p.price),
category: p.category || p.cat || "",
cat: p.category || p.cat || "",
stock: Number(p.stock || 0),
}));

setProducts([...localProducts, ...backendProducts]);
})
.catch((error) => {
console.error("Products loading error:", error);
});
}, []);
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  const q = params.get('q') || '';
  const sort = params.get('sort') || 'featured';
  const inStock = params.get('stock') === '1';
  const max = Number(params.get('max') || 500);

  const set = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  };
  let list = products.filter((p) => {
const productCategory = (p.category || p.cat || "")
.trim()
.toLowerCase();

return (
(!category || productCategory === category.trim().toLowerCase()) &&
(!q || p.name.toLowerCase().includes(q.toLowerCase())) &&
(!inStock || p.stock > 0) &&
p.price <= max
);
});
  if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
  if (sort === 'rated') list = [...list].sort((a, b) => b.rating - a.rating);

  return (
    <section className="wrap" style={{ paddingTop: 0 }}>
      <div className="crumbs">Home / Shop</div>
      <div className="page-head sec-head" style={{ margin: 0, border: 0 }}>
        <div>
          <h1>Explore Our Collection</h1>
          <p className="muted">Thoughtfully curated essentials across six signature categories.</p>
        </div>
        <input className="sel" style={{ maxWidth: 360 }} placeholder="Search products..." value={q}
          onChange={(e) => set('q', e.target.value)} />
      </div>

      <div className="shop">
        <aside className="card filters" style={{ padding: 22 }}>
          <div className="sec-head" style={{ margin: 0 }}><h3 style={{ fontSize: 18 }}>Filters</h3>
            <button className="reset" onClick={() => setParams({})}>Reset All</button></div>
          <h4>Category</h4>
          <label><input type="radio" name="cat" checked={!category} onChange={() => set('category', '')} /> All</label>
          {categories.map((c) => (
            <label key={c.name}><input type="radio" name="cat" checked={category === c.name}
              onChange={() => set('category', c.name)} /> {c.name}</label>
          ))}
          <h4>Max Price <span style={{ float: 'right', fontWeight: 400 }}>${max}</span></h4>
          <input type="range" min="50" max="500" step="10" value={max} style={{ width: '100%' }}
            onChange={(e) => set('max', e.target.value === '500' ? '' : e.target.value)} />
          <h4>Availability</h4>
          <label><input type="checkbox" checked={inStock} onChange={(e) => set('stock', e.target.checked ? '1' : '')} /> In Stock Only</label>
        </aside>

        <div>
          <div className="toolbar">
            <span className="muted small">Showing <b style={{ color: 'var(--ink)' }}>{list.length}</b> products</span>
            <label className="small muted">Sort by: {' '}
              <select value={sort} onChange={(e) => set('sort', e.target.value === 'featured' ? '' : e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rated">Top Rated</option>
              </select>
            </label>
          </div>
          {list.length ? (
            <div className="grid3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          ) : (
            <div className="empty"><h3>No products match</h3><p className="muted">Try adjusting your filters.</p></div>
          )}
        </div>
      </div>
    </section>
  );
}

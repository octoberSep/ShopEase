import { Link } from 'react-router-dom';
import { ProductImage, Icon, Breadcrumb } from '../components.jsx';
import { products, money } from '../data.js';
import { useShop } from '../store.jsx';

export default function Wishlist() {
  const { wish, toggleWish, addToCart } = useShop();
  const items = wish.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  const moveAll = () => items.filter((p) => p.stock > 0).forEach((p) => { addToCart(p.id); toggleWish(p.id); });
  return (
    <section className="wrap">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />
      <div className="page-head sec-head" style={{ marginTop: 16 }}>
        <div><h1>Saved Wishlist</h1><p>{items.length} curated items saved for later.</p></div>
        <button className="btn-line" onClick={moveAll} disabled={!items.length}>Move All to Cart</button>
      </div>
      {items.length ? (
        <div className="wish-grid">
          {items.map((p) => (
            <article key={p.id} className="card product">
              <div className="card-img"><ProductImage slug={p.slug} alt={p.name} /></div>
              <button className="heart" style={{ position: 'absolute', top: 12, right: 12 }} onClick={() => toggleWish(p.id)} aria-label="Remove"><Icon name="close" size={14} /></button>
              <div className="card-body">
                <span className={`status ${p.stock === 0 ? 'red' : p.stock <= 5 ? '' : 'ok'}`}>
                  {p.stock === 0 ? 'Out of Stock' : p.stock <= 5 ? 'Low Stock' : 'In Stock'}
                </span>
                <Link to={`/product/${p.id}`} className="title" style={{ marginTop: 12 }}>{p.name}</Link>
                <div className="price">{money(p.price)} {p.was && <s>{money(p.was)}</s>}</div>
                <button className="btn-dark block" style={{ marginTop: 14, height: 40 }} disabled={p.stock === 0}
                  onClick={() => { addToCart(p.id); toggleWish(p.id); }}>Move to Cart</button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty"><h3>Your wishlist is empty</h3><p className="muted">Tap the heart on any product to save it here.</p>
          <Link className="btn-dark" to="/shop" style={{ marginTop: 16 }}>Explore the Shop</Link></div>
      )}
    </section>
  );
}

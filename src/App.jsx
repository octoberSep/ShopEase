import { Routes, Route } from 'react-router-dom';
import { Layout, AdminLayout, AuthSplit } from './components.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import { Login, SignUp, ForgotPassword } from './pages/Auth.jsx';
import Wishlist from './pages/Wishlist.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import { Confirmation, Track, Account } from './pages/Orders.jsx';
import { About, Contact, Policy, NotFound } from './pages/Info.jsx';
import { Dashboard, Catalog } from './pages/Admin.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order-confirmation" element={<Confirmation />} />
        <Route path="/track-order" element={<Track />} />
        <Route path="/account" element={<Account />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/policy/:slug" element={<Policy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/login" element={<AuthSplit mode="login"><Login /></AuthSplit>} />
      <Route path="/signup" element={<AuthSplit mode="signup"><SignUp /></AuthSplit>} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="catalog" element={<Catalog />} />
      </Route>
    </Routes>
  );
}

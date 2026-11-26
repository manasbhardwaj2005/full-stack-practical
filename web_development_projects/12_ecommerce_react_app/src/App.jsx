import React, { useState, useEffect } from 'react';
import './App.css';

const initialProducts = [
  { id: 1, name: 'Noise-Cancelling Headphones', price: 199, stock: 12, description: 'Over-ear wireless audio.' },
  { id: 2, name: '4K Mechanical Monitor', price: 349, stock: 5, description: '27-inch IPS display.' }
];

export default function EcommerceApp() {
  const [view, setView] = useState('store');
  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem('ecom_products')) || initialProducts);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('ecom_orders')) || []);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', stock: '', description: '' });
  const [cardNumber, setCardNumber] = useState('');

  useEffect(() => localStorage.setItem('ecom_products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('ecom_orders', JSON.stringify(orders)), [orders]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!cart.length) return;
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const newOrder = {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleString(),
      items: cart,
      total,
      paymentLast4: cardNumber.slice(-4) || '4242'
    };
    setOrders([newOrder, ...orders]);
    setCart([]);
    setCardNumber('');
    alert('Payment Successful! Order placed.');
    setView('orders');
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (editingId) {
      setProducts(products.map(p => p.id === editingId ? { ...form, id: editingId, price: Number(form.price), stock: Number(form.stock) } : p));
      setEditingId(null);
    } else {
      setProducts([...products, { ...form, id: Date.now(), price: Number(form.price), stock: Number(form.stock) }]);
    }
    setForm({ name: '', price: '', stock: '', description: '' });
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setForm({ name: product.name, price: product.price, stock: product.stock, description: product.description });
  };

  return (
    <div className="app-container">
      <header className="header">
        <h2>ShopSphere</h2>
        <nav className="nav">
          <button onClick={() => setView('store')}>Store</button>
          <button onClick={() => setView('cart')}>Cart ({cart.reduce((s, i) => s + i.qty, 0)})</button>
          <button onClick={() => setView('orders')}>My Orders ({orders.length})</button>
          <button onClick={() => setView('seller')} className="seller-btn">Seller Master Panel</button>
        </nav>
      </header>

      {view === 'store' && (
        <div className="product-grid">
          {products.map(p => (
            <div key={p.id} className="product-card">
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <p><strong>${p.price}</strong> | Stock: {p.stock}</p>
              <button onClick={() => addToCart(p)}>Add to Cart</button>
            </div>
          ))}
        </div>
      )}

      {view === 'cart' && (
        <div>
          <h3>Shopping Cart</h3>
          {cart.length === 0 ? <p>Your cart is empty.</p> : (
            <>
              {cart.map(item => (
                <div key={item.id} className="cart-row">
                  <span>{item.name} x {item.qty}</span>
                  <span>${item.price * item.qty}</span>
                </div>
              ))}
              <h4>Total: ${cart.reduce((s, i) => s + i.price * i.qty, 0)}</h4>
              <form onSubmit={handleCheckout} className="payment-box">
                <h4>Payment Details</h4>
                <input type="text" placeholder="Card Number (16 digits)" maxLength="16" required value={cardNumber} onChange={e => setCardNumber(e.target.value)} />
                <input type="text" placeholder="MM/YY" required />
                <input type="text" placeholder="CVV" required />
                <button type="submit">Pay & Place Order</button>
              </form>
            </>
          )}
        </div>
      )}

      {view === 'orders' && (
        <div>
          <h3>Successful Orders</h3>
          {orders.length === 0 ? <p>No orders yet.</p> : orders.map(ord => (
            <div key={ord.id} className="order-card">
              <strong>Order ID: {ord.id}</strong> — <span>{ord.date}</span>
              <ul>
                {ord.items.map(i => <li key={i.id}>{i.name} (x{i.qty}) - ${i.price * i.qty}</li>)}
              </ul>
              <p><strong>Paid: ${ord.total}</strong> (Card ending in {ord.paymentLast4})</p>
            </div>
          ))}
        </div>
      )}

      {view === 'seller' && (
        <div>
          <h3>Seller Master Panel — {editingId ? 'Edit Product' : 'Add New Product'}</h3>
          <form onSubmit={handleSaveProduct} className="seller-form">
            <input placeholder="Product Name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            <input type="number" placeholder="Price" required value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
            <input type="number" placeholder="Stock" required value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
            <input placeholder="Description" required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            <button type="submit">{editingId ? 'Update Product' : 'Add Product'}</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', price: '', stock: '', description: '' }); }}>Cancel</button>}
          </form>

          <table border="1" cellPadding="8" className="seller-table">
            <thead><tr><th>Name</th><th>Price</th><th>Stock</th><th>Description</th><th>Actions</th></tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td>{p.name}</td><td>${p.price}</td><td>{p.stock}</td><td>{p.description}</td>
                  <td><button onClick={() => startEdit(p)}>Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
import { StrictMode, useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import './storefront-design.css';
import './state-lab.css';
import StateLab from './state-lab.jsx';

import canvasTote from './assets/products/canvas-tote.jpg';
import studioHeadphones from './assets/products/studio-headphones.jpg';
import ceramicMug from './assets/products/ceramic-mug.jpg';
import minimalWatch from './assets/products/minimal-watch.jpg';
import deskLamp from './assets/products/desk-lamp.jpg';
import everydaySneakers from './assets/products/everyday-sneakers.jpg';

const products = [
  {
    id: 1,
    name: 'Canvas Tote',
    price: 24,
    category: 'Accessories',
    image: canvasTote,
  },
  {
    id: 2,
    name: 'Studio Headphones',
    price: 89,
    category: 'Audio',
    image: studioHeadphones,
  },
  {
    id: 3,
    name: 'Ceramic Mug',
    price: 18,
    category: 'Home',
    image: ceramicMug,
  },
  {
    id: 4,
    name: 'Minimal Watch',
    price: 126,
    category: 'Wearables',
    image: minimalWatch,
  },
  {
    id: 5,
    name: 'Desk Lamp',
    price: 54,
    category: 'Workspace',
    image: deskLamp,
  },
  {
    id: 6,
    name: 'Everyday Sneakers',
    price: 68,
    category: 'Footwear',
    image: everydaySneakers,
  },
];

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

function ShoppingCart() {
  const [cart, setCart] = useState([]);

  const cartCount = useMemo(
    () => cart.reduce((count, item) => count + item.quantity, 0),
    [cart],
  );

  const subtotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart],
  );

  function addToCart(product) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);
      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...currentCart, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(productId, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeFromCart(productId) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId),
    );
  }

  return (
    <div className="shop shop--embedded">
      <main className="shop-layout">
        <section className="product-section" id="products" aria-labelledby="shop-title">
          <div className="title-row">
            <div>
              <p className="eyebrow">MAHMUDJON OKHUNOV <span>·</span> WEEK 12 / REACT STATE</p>
              <h1 id="shop-title">Objects for daily life.</h1>
            </div>
            <p className="collection-count">{products.length} pieces</p>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.name} />
                  <button
                    className="quick-add"
                    type="button"
                    onClick={() => addToCart(product)}
                    aria-label={`Add ${product.name} to cart`}
                  >
                    +
                  </button>
                </div>
                <div className="product-info">
                  <div>
                    <p>{product.category}</p>
                    <h2>{product.name}</h2>
                  </div>
                  <strong>{formatPrice(product.price)}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="cart-panel" id="cart" aria-labelledby="cart-title">
          <div className="cart-heading">
            <div>
              <p className="eyebrow">YOUR SELECTION</p>
              <h2 id="cart-title">Cart <span>{cartCount}</span></h2>
            </div>
            {cart.length > 0 && (
              <button className="clear-button" type="button" onClick={() => setCart([])}>
                Clear
              </button>
            )}
          </div>

          <div className="cart-items" aria-live="polite">
            {cart.length === 0 ? (
              <div className="empty-cart">
                <span aria-hidden="true">○</span>
                <p>Your cart is empty.</p>
                <small>Choose something from the collection.</small>
              </div>
            ) : (
              cart.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt="" />
                  <div className="cart-item-copy">
                    <h3>{item.name}</h3>
                    <p>{formatPrice(item.price)}</p>
                    <div className="quantity-controls" aria-label={`Quantity for ${item.name}`}>
                      <button type="button" onClick={() => changeQuantity(item.id, -1)} aria-label={`Decrease ${item.name} quantity`}><span aria-hidden="true">&minus;</span></button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => changeQuantity(item.id, 1)} aria-label={`Increase ${item.name} quantity`}><span aria-hidden="true">+</span></button>
                    </div>
                  </div>
                  <button
                    className="remove-button"
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    ×
                  </button>
                </article>
              ))
            )}
          </div>

          <div className="cart-summary">
            <div className="summary-line">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <p>Shipping calculated at checkout.</p>
            <button className="checkout-button" type="button" disabled={cart.length === 0}>
              Checkout
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}

function App() {
  // Deep links from the week container (…/index.html#homework) land before
  // React finishes mounting, so scroll to the anchor once the tree exists.
  useEffect(() => {
    if (!window.location.hash) return;
    document.querySelector(window.location.hash)?.scrollIntoView({ block: 'start' });
  }, []);

  return (
    <div className="week12-page">
      <header className="wk12-header">
        <a className="wk12-brand" href="../../index.html">
          <span aria-hidden="true">MO</span>
          Week 12.1 · React State
        </a>
        <nav className="wk12-nav" aria-label="Page navigation">
          <a href="#exercises">Exercises</a>
          <a href="#homework">Homework</a>
          <a href="./week12_2.html">Week 12.2 →</a>
        </nav>
      </header>

      <main>
        <StateLab />

        <section className="homework-section" id="homework" aria-labelledby="homework-title">
          <div className="homework-banner">
            <p className="lab-kicker">HOMEWORK · INTERACTIVE SHOPPING CART</p>
            <h2 id="homework-title">One cart, every derived value.</h2>
            <p>
              Six products, add and remove controls, per-item quantity, and a
              sidebar whose count and subtotal are computed from a single cart
              array. Built as the <code>ShoppingCart</code> component for the
              Week 12 Monday homework.
            </p>
          </div>
          <ShoppingCart />
        </section>
      </main>

      <footer className="wk12-footer">
        <a href="../../index.html">Coursework home ↑</a>
        <span>Mahmudjon Okhunov · Week 12.1 · useState</span>
        <a href="./week12_2.html">Next: React Effects →</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Login from "./Login";
import Register from "./Register";
import Checkout from "./Checkout";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function Home() {
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1999,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
      id: 3,
      name: "Running Shoes",
      price: 2999,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
      id: 4,
      name: "Travel Backpack",
      price: 1499,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
  ];

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find(item => item.id === product.id);

      if (existing) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, change) => {
    setCart(prevCart =>
      prevCart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        <Link className="navbar-brand fw-bold fs-3" to="/">
          SHOPIFY
        </Link>

        <div className="ms-auto d-flex align-items-center gap-3">
          <Link className="nav-link text-white" to="/">Home</Link>
          <a className="nav-link text-white" href="#products">Products</a>
          <Link className="btn btn-outline-light" to="/login">Login</Link>
          <Link className="btn btn-outline-light" to="/register">Register</Link>
          <a className="btn btn-warning" href="#cart">
            🛒 Cart ({cartCount})
          </a>
        </div>
      </nav>

      <section className="hero-section">
        <div className="container">
          <h1>Discover Your Style</h1>
          <p>Find the best products at amazing prices.</p>
          <a href="#products" className="btn btn-warning btn-lg">
            Shop Now
          </a>
        </div>
      </section>

      <section className="container py-5" id="products">
        <h2 className="text-center fw-bold mb-5">
          Featured Products
        </h2>

        <div className="row g-4">
          {products.map(product => (
            <div className="col-md-3" key={product.id}>
              <div className="card product-card h-100">
                <img
                  src={product.image}
                  className="card-img-top product-image"
                  alt={product.name}
                />

                <div className="card-body text-center">
                  <h5>{product.name}</h5>
                  <h5 className="text-primary">₹{product.price}</h5>

                  <button
                    className="btn btn-dark w-100"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-5" id="cart">
        <h2 className="fw-bold mb-4">Your Shopping Cart 🛒</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cart.map(item => (
              <div
                key={item.id}
                className="border rounded p-3 mb-3 d-flex justify-content-between align-items-center"
              >
                <div>
                  <h5>{item.name}</h5>

                  <div className="d-flex align-items-center gap-2">
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>

                  <strong>₹{item.price * item.quantity}</strong>
                </div>

                <button
                  className="btn btn-danger"
                  onClick={() =>
                    setCart(prevCart =>
                      prevCart.filter(product => product.id !== item.id)
                    )
                  }
                >
                  Remove
                </button>
              </div>
            ))}

            <h4 className="text-end">Total: ₹{total}</h4>

            <div className="text-end mt-3">
              <Link to="/checkout" className="btn btn-success btn-lg">
                Proceed to Checkout
              </Link>
            </div>
          </>
        )}
      </section>

      <footer className="bg-dark text-white text-center p-4">
        <h4>SHOPIFY</h4>
        <p>Shopping made simple and enjoyable.</p>
        <p>© 2026 SHOPIFY. All rights reserved.</p>
      </footer>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
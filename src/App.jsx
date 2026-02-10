import React, { useState } from "react";
import "./App.css";

// Sample product data with direct image URLs
const productsData = [
  { id: 1, name: "Apple", price: 1.5, image: "https://media.istockphoto.com/id/184276818/photo/red-apple.jpg?s=612x612&w=0&k=20&c=NvO-bLsG0DJ_7Ii8SSVoKLurzjmV0Qi4eGfn6nW3l5w=" },
  { id: 2, name: "Banana", price: 1.0, image: "https://fruitfortheoffice.co.uk/media/.renditions/wysiwyg/42e9as7nataai4a6jcufwg.jpeg" },
  { id: 3, name: "Orange", price: 2.0, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-6GoLpPXoOkT0lAuFcxXwJSQ7nxtRQqVJLg&s" },
  { id: 4, name: "Mango", price: 3.0, image: "https://t4.ftcdn.net/jpg/00/52/87/43/360_F_52874381_Ucxx67h9KLuxSXiNGcsmHfSjAuqRXqDr.jpg" },
];

// Product Item Component
function ProductItem({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="product-item">
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <img src={product.image} alt={product.name} className="product-image" />
        <div>
          <p className="product-name">{product.name}</p>
          <p className="product-price">${product.price.toFixed(2)}</p>
        </div>
      </div>

      <div className="quantity-box">
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="quantity-input"
        />
        <button className="btn btn-add" onClick={() => onAddToCart(product, quantity)}>
          Add
        </button>
      </div>
    </div>
  );
}

// Product List Component
function ProductList({ products, onAddToCart }) {
  return (
    <div className="section-card fade">
      <h2 className="section-title">Products</h2>
      {products.map((product) => (
        <ProductItem key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

// Cart Item Component
function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="cart-item">
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img src={item.image} alt={item.name} className="cart-thumbnail" />
        <div>
          <p className="product-name">{item.name}</p>
          <p className="product-price">${item.price.toFixed(2)} each</p>
        </div>
      </div>

      <div className="quantity-box">
        <input
          type="number"
          min="1"
          value={item.quantity}
          onChange={(e) => onUpdateQuantity(item.id, Number(e.target.value))}
          className="quantity-input"
        />
        <button className="btn btn-remove" onClick={() => onRemove(item.id)}>
          Remove
        </button>
      </div>
    </div>
  );
}

// Cart Component
function Cart({ cart, onUpdateQuantity, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="section-card fade">
      <h2 className="section-title">Shopping Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onUpdateQuantity={onUpdateQuantity}
            onRemove={onRemove}
          />
        ))
      )}

      {cart.length > 0 && <p className="cart-total">Total: ${total.toFixed(2)}</p>}
    </div>
  );
}

// Main App Component
export default function App() {
  const [cart, setCart] = useState([]);

  // Add item to cart
  const handleAddToCart = (product, quantity) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  // Update quantity in cart
  const handleUpdateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  // Remove item from cart
  const handleRemoveItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  return (
    <div className="app">
      <h1 className="app-title">React Shopping App</h1>
      <div className="app-grid">
        <ProductList products={productsData} onAddToCart={handleAddToCart} />
        <Cart cart={cart} onUpdateQuantity={handleUpdateQuantity} onRemove={handleRemoveItem} />
      </div>
    </div>
  );
}
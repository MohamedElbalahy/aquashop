import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

function Cart() {
  const { cartItems, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <main className="cart">
        <div className="container">
          <h1>🛒 Your Cart</h1>
          <div className="cart-empty">
            <p className="empty-icon">💧</p>
            <p className="empty-text">Your cart is empty!</p>
            <p className="empty-sub">Looks like you haven't added anything yet.</p>
            <Link to="/shop" className="btn btn-primary">
              Go to Shop →
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="cart">
      <div className="container">
        <h1>🛒 Your Cart</h1>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image-wrapper">
                  <img src={item.image} alt={item.title} className="cart-item-image" />
                </div>

                <div className="cart-item-info">
                  <h3 className="cart-item-title">{item.title}</h3>
                  <p className="cart-item-price">${item.price.toFixed(2)} each</p>
                  <p className="cart-item-subtotal">
                    Subtotal: <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                  </p>
                </div>

                <div className="cart-item-controls">
                  <div className="quantity-control">
                    <button
                      className="btn btn-secondary qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="qty-display">{item.quantity}</span>
                    <button
                      className="btn btn-secondary qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="btn btn-danger remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Items ({cartItems.reduce((t, i) => t + i.quantity, 0)})</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className="free-text">Free 🌊</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total-row">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button className="btn btn-primary checkout-btn">
              Checkout (Coming Soon)
            </button>
            <Link to="/shop" className="continue-link">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Cart;

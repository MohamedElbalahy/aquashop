import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  function handleDecrement() {
    setQuantity((q) => Math.max(1, q - 1));
  }

  function handleIncrement() {
    setQuantity((q) => q + 1);
  }

  function handleInputChange(e) {
    const val = parseInt(e.target.value);
    if (!isNaN(val) && val >= 1) {
      setQuantity(val);
    } else if (e.target.value === '') {
      setQuantity('');
    }
  }

  function handleInputBlur() {
    if (quantity === '' || quantity < 1) setQuantity(1);
  }

  function handleAddToCart() {
    const qty = typeof quantity === 'number' && quantity >= 1 ? quantity : 1;
    addToCart(product, qty);
    setQuantity(1);
  }

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.title} className="product-image" />
      </div>

      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-category">💧 {product.category}</p>
        <p className="product-price">${product.price.toFixed(2)}</p>
      </div>

      <div className="product-actions">
        <div className="quantity-control">
          <button className="btn btn-secondary qty-btn" onClick={handleDecrement}>−</button>
          <input
            type="number"
            className="qty-input"
            value={quantity}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            min="1"
          />
          <button className="btn btn-secondary qty-btn" onClick={handleIncrement}>+</button>
        </div>

        <button className="btn btn-primary add-btn" onClick={handleAddToCart}>
          Add to Cart 🛒
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

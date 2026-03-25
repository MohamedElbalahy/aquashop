import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import './Shop.css';

function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="shop-state">
        <p className="loading-text">🌊 Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="shop-state">
        <p className="error-text">⚠️ Could not load products. Please try again later.</p>
        <p className="error-detail">{error}</p>
      </div>
    );
  }

  return (
    <main className="shop">
      <div className="container">
        <div className="shop-header">
          <h1>🛍️ The AquaShop</h1>
          <p>Browse our collection — {products.length} items available</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}

export default Shop;

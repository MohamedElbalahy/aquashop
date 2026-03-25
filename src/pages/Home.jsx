import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  const features = [
    { icon: '🌊', title: 'Ocean-Sourced', text: 'Every product in our shop is inspired by the beauty and power of water.' },
    { icon: '💧', title: 'Fresh Deals Daily', text: 'New items flow in every day. Check the shop to see what\'s new.' },
    { icon: '🚚', title: 'Fast Delivery', text: 'Your orders flow to you like a river — smooth, fast, and reliable.' },
    { icon: '♻️', title: 'Eco-Friendly', text: 'We care about our oceans. All packaging is recyclable and sustainable.' },
  ];

  const facts = [
    'Water covers about 71% of the Earth\'s surface.',
    'The ocean holds about 96.5% of all Earth\'s water.',
    'A person can survive about a month without food, but only a week without water.',
    'Water is the only natural substance found in all three states: solid, liquid, and gas.',
  ];

  return (
    <main className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <h1 className="hero-title">🌊 Welcome to AquaShop</h1>
            <p className="hero-subtitle">
              Dive into our collection of amazing products. Fresh picks, flowing savings, and a wave of great deals await you.
            </p>
            <Link to="/shop" className="btn btn-primary hero-btn">
              Explore the Shop →
            </Link>
          </div>
          <div className="hero-graphic">
            <div className="water-graphic">
              <span className="wave-emoji">🌊</span>
              <span className="wave-emoji small">🌊</span>
              <span className="wave-emoji tiny">💧</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why AquaShop?</h2>
          <div className="features-grid">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <span className="feature-icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Water Facts Section */}
      <section className="facts">
        <div className="container">
          <h2 className="section-title">💧 Did You Know?</h2>
          <ul className="facts-list">
            {facts.map((fact, i) => (
              <li key={i} className="fact-item">
                <span className="fact-dot">〰️</span>
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container cta-inner">
          <h2>Ready to dive in?</h2>
          <p>Browse our shop and add your favorite items to your cart.</p>
          <Link to="/shop" className="btn btn-primary">
            Go to Shop 🛒
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;

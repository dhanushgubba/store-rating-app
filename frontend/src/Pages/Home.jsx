import './Home.css';
import { useNavigate } from 'react-router-dom';
const Home = () => {
  const navigate = useNavigate();
  const handleLogin = () => {
    navigate('/login');
  };

  const handleAdminLogin = () => {
    navigate('/admin-login');
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <h2>StoreRate</h2>
          </div>
          <div className="auth-buttons">
            <button className="login-btn" onClick={handleLogin}>
              Login
            </button>
            <button className="admin-login-btn" onClick={handleAdminLogin}>
              Admin Login
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="main-content">
        <div className="hero-section">
          <div className="hero-container">
            <div className="hero-content">
              <h1 className="hero-title">
                Welcome to <span className="brand-highlight">StoreRate</span>
              </h1>
              <p className="hero-subtitle">
                The ultimate platform for discovering, reviewing, and rating
                stores. Share your experiences and help others make informed
                decisions.
              </p>
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">10K+</span>
                  <span className="stat-label">Stores Rated</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">50K+</span>
                  <span className="stat-label">User Reviews</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">98%</span>
                  <span className="stat-label">Satisfaction Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <section className="features-section">
          <div className="features-container">
            <h2 className="features-title">Why Choose StoreRate?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">⭐</div>
                <h3 className="feature-title">Honest Reviews</h3>
                <p className="feature-description">
                  Read authentic reviews from real customers to make informed
                  shopping decisions.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🛍️</div>
                <h3 className="feature-title">Store Discovery</h3>
                <p className="feature-description">
                  Discover new stores and hidden gems in your area with our
                  comprehensive database.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h3 className="feature-title">Detailed Analytics</h3>
                <p className="feature-description">
                  Get insights with detailed ratings, statistics, and trend
                  analysis for every store.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-container">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-subtitle">
              Join thousands of users who trust StoreRate for their shopping
              decisions
            </p>
            <div className="cta-buttons">
              <button className="cta-primary-btn" onClick={handleLogin}>
                Start Rating Stores
              </button>
              <button className="cta-secondary-btn" onClick={handleAdminLogin}>
                Admin Dashboard
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <p className="footer-text">
            © 2025 StoreRate. Empowering smart shopping decisions.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;

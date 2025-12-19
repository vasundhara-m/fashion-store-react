import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const categories = [
    { 
      id: 1, 
      name: 'Women Dresses', 
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?fm=avif&w=400&h=300&fit=crop&q=85',
      category: 'Women',
      count: '120+ Items'
    },
    { 
      id: 2, 
      name: 'Men Dresses', 
      image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?fm=avif&w=400&h=300&fit=crop&q=85',
      category: 'Men',
      count: '80+ Items'
    },
    { 
      id: 3, 
      name: 'Kids Wear', 
      image: 'https://images.unsplash.com/photo-1589810635657-232948472d98?fm=avif&w=400&h=300&fit=crop&q=85',
      category: 'Kids',
      count: '60+ Items'
    }
  ];

  const handleCategoryClick = (category) => {
    navigate('/products', { state: { filter: category } });
  };

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <div className="hero-banner">
        <div 
          className="banner-image"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?fm=avif&w=1200&h=400&fit=crop&q=85')`
          }}
        >
          <div className="banner-overlay"></div>
          <div className="banner-content">
            <h1>Summer Sale 2025</h1>
            <p className="banner-subtitle">Up to 50% off on selected items</p>
            <p className="banner-offer">Use code: DRESSUP50</p>
            <button 
              onClick={() => navigate('/products')}
              className="cta-button"
            >
              Shop Now →
            </button>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="welcome-section">
        <h2>Welcome back, {user?.name || 'Fashion Lover'}! <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23ffd700'%3E%3Cpath d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z'/%3E%3C/svg%3E" alt="wave" className="inline-icon" style={{width: '30px', height: '30px', display: 'inline-block', verticalAlign: 'middle'}} /></h2>
        <p className="welcome-subtitle">Discover the latest fashion trends at DressUp</p>
      </div>

      {/* Categories Section */}
      <div className="categories-section">
        <div className="section-header">
          <h2>Shop by Category</h2>
          <button 
            onClick={() => navigate('/products')}
            className="view-all-btn"
          >
            View All →
          </button>
        </div>
        
        <div className="categories-grid">
          {categories.map((cat) => (
            <div 
              key={cat.id} 
              className="category-card"
              onClick={() => handleCategoryClick(cat.category)}
            >
              <div 
                className="category-image"
                style={{ backgroundImage: `url('${cat.image}')` }}
              ></div>
              <div className="category-content">
                <h3>{cat.name}</h3>
                <p className="category-count">{cat.count}</p>
                <button className="category-btn">
                  Browse Collection
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <div className="feature">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%234CAF50'%3E%3Cpath d='M18 18.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5.67 1.5 1.5 1.5zM19.5 9.5h-1V8c0-2.21-1.79-4-4-4S10.5 5.79 10.5 8v1.5h-1V8c0-2.76 2.24-5 5-5s5 2.24 5 5v1.5z'/%3E%3Cpath d='M1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm4 16c-1.1 0-1.99.9-1.99 2S3.9 22 5 22s2-.9 2-2-.9-2-2-2z'/%3E%3C/svg%3E" alt="shipping" className="feature-icon" style={{width: '50px', height: '50px'}} />
          <h3>Free Shipping</h3>
          <p>On orders above ₹1999</p>
        </div>
        <div className="feature">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%232196F3'%3E%3Cpath d='M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z'/%3E%3C/svg%3E" alt="returns" className="feature-icon" style={{width: '50px', height: '50px'}} />
          <h3>Easy Returns</h3>
          <p>30-day return policy</p>
        </div>
        <div className="feature">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23FF9800'%3E%3Cpath d='M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z'/%3E%3C/svg%3E" alt="secure" className="feature-icon" style={{width: '50px', height: '50px'}} />
          <h3>Secure Payment</h3>
          <p>100% secure transactions</p>
        </div>
        <div className="feature">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%239C27B0'%3E%3Cpath d='M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.59l2.2-2.21c.28-.26.36-.65.25-1C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z'/%3E%3C/svg%3E" alt="support" className="feature-icon" style={{width: '50px', height: '50px'}} />
          <h3>24/7 Support</h3>
          <p>Customer care available</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button 
          onClick={() => navigate('/products')}
          className="action-btn primary"
        >
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z'/%3E%3C/svg%3E" alt="dress" className="btn-icon" style={{width: '20px', height: '20px', marginRight: '8px'}} /> View All Dresses
        </button>
        <button 
          onClick={() => navigate('/cart')}
          className="action-btn secondary"
        >
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='9' cy='21' r='1'/%3E%3Ccircle cx='20' cy='21' r='1'/%3E%3Cpath d='M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6'/%3E%3C/svg%3E" alt="cart" className="btn-icon" style={{width: '20px', height: '20px', marginRight: '8px'}} /> View Cart
        </button>
      </div>
    </div>
  );
};

export default Home;
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <span className="logo-icon">👗</span>
            <span className="logo-text">DressUp</span>
          </div>
          <p className="footer-tagline">Your one-stop shop for fashionable dresses</p>
          <div className="social-links">
            <span className="social-icon">📱</span>
            <span className="social-icon">📷</span>
            <span className="social-icon">🐦</span>
            <span className="social-icon">📘</span>
          </div>
        </div>
        
        <div className="footer-section">
          <h4>Categories</h4>
          <ul>
            <li>Women Dresses</li>
            <li>Men Dresses</li>
            <li>Kids Wear</li>
            <li>Accessories</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Cart</li>
            <li>Checkout</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact Us</h4>
          <ul>
            <li>📧 support@dressup.com</li>
            <li>📞 +91 9876543210</li>
            <li>📍 123 Fashion Street, Mumbai</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 DressUp. All rights reserved. | Made with ❤️ for fashion lovers</p>
      </div>
    </footer>
  );
};

export default Footer;
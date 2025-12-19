import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (credentials.email && credentials.password) {
        login({
          email: credentials.email,
          name: credentials.email.split('@')[0].charAt(0).toUpperCase() + 
                credentials.email.split('@')[0].slice(1)
        });
        navigate('/home');
      } else {
        setError('Please enter both email and password');
      }
      setIsLoading(false);
    }, 500);
  };

  const handleDemoLogin = () => {
    setCredentials({
      email: 'demo@dressup.com',
      password: 'password123'
    });
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="login-logo">
            <h1>DressUp</h1>
          </div>
          <p className="login-subtitle">Welcome back! Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">⚠️ {error}</div>}
          
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              disabled={isLoading}
            />
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <Link to="/forgot-password" className="forgot-password">
              Forgot password?
            </Link>
          </div>

          <button 
            type="submit" 
            className={`login-btn ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
          
          <button 
            type="button" 
            onClick={handleDemoLogin}
            className="demo-btn"
          >
            Use Demo Account
          </button>
        </form>

        <div className="signup-link">
          <p>New to DressUp? <Link to="/signup">Create an account</Link></p>
        </div>
      </div>
      
      <div 
        className="login-background"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?fm=avif&w=1200&h=800&fit=crop&q=85')`
        }}
      >
        <div className="background-overlay">
          <h2>Discover Your Style</h2>
          <p>Shop the latest fashion trends with DressUp</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
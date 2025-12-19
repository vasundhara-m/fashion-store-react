import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ProductCard from '../Components/ProductCard';
import { products } from '../data/products';

const Products = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    // Check if navigated from category
    if (location.state?.filter) {
      setFilter(location.state.filter);
    }
  }, [location]);

  useEffect(() => {
    let result = products;
    
    // Apply category filter
    if (filter !== 'All') {
      result = result.filter(p => p.category === filter);
    }
    
    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // Keep original order
        break;
    }
    
    setFilteredProducts(result);
  }, [filter, sortBy]);

  const categories = ['All', 'Women', 'Men', 'Kids'];

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Dresses Collection</h1>
        <p className="products-subtitle">Discover premium fashion for every occasion</p>
      </div>

      {/* Filters and Sort */}
      <div className="products-controls">
        <div className="filter-section">
          <h3>Filter by Category:</h3>
          <div className="filter-buttons">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`filter-btn ${filter === category ? 'active' : ''}`}
              >
                {category}
                {category !== 'All' && (
                  <span className="category-count">
                    ({products.filter(p => p.category === category).length})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="sort-section">
          <label>Sort by:</label>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="default">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="no-products">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23999'%3E%3Cpath d='M16 2l-1 4h-1.5l-1-2h-1l-1 2H9L8 2 6 4v1l-2 2v15h16V7l-2-2V4l-2-2zm-5 6h2v12h-2V8z'/%3E%3Cpath d='M8 8c-.5 1-1 2.5-1 4v8h2V12c0-1.5.5-3 1-4H8zm8 0c-.5 1-1 2.5-1 4v8h2V12c0-1.5.5-3 1-4h-2z'/%3E%3C/svg%3E" alt="dress" className="no-products-icon" style={{width: '80px', height: '80px'}} />
            <h3>No products found</h3>
            <p>We couldn't find any dresses in the "{filter}" category.</p>
            <button 
              onClick={() => setFilter('All')}
              className="reset-filter-btn"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Products Summary */}
      <div className="products-summary">
        <p>
          Showing <strong>{filteredProducts.length}</strong> of <strong>{products.length}</strong> products
          {filter !== 'All' && ` in ${filter} category`}
        </p>
        <button 
          onClick={() => navigate('/home')}
          className="back-home-btn"
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
};

export default Products;
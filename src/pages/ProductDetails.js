import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
      if (foundProduct.sizes.length > 0) {
        setSelectedSize(foundProduct.sizes[0]);
      }
      setLoading(false);
    } else {
      navigate('/products');
    }
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    
    addToCart(product, quantity, selectedSize);
    alert(`✅ Added ${quantity} × ${product.name} (${selectedSize}) to cart!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product not found</h2>
        <button onClick={() => navigate('/products')} className="back-btn">
          ← Back to Products
        </button>
      </div>
    );
  }

  const totalPrice = product.price * quantity;
  
  // Use images array if available, otherwise fallback to single image
  const productImages = product.images || [product.image];
  const currentImage = productImages[selectedImageIndex];

  return (
    <div className="product-details-page">
      <button onClick={() => navigate('/products')} className="back-btn">
        ← Back to Products
      </button>

      <div className="product-details-container">
        {/* Product Image */}
        <div className="product-image-section">
          <div className="main-image-container">
            <img 
              src={currentImage} 
              alt={product.name}
              className="main-product-image"
              loading="eager"
            />
          </div>
          
          {/* Thumbnail Images */}
          {productImages.length > 1 && (
            <div className="thumbnail-images">
              {productImages.map((img, index) => (
                <div
                  key={index}
                  className={`thumbnail ${index === selectedImageIndex ? 'active' : ''}`}
                  onClick={() => setSelectedImageIndex(index)}
                >
                  <img src={img} alt={`${product.name} view ${index + 1}`} />
                </div>
              ))}
            </div>
          )}
          
          <div className="image-gallery-info">
            <span className="category-badge">{product.category}</span>
          </div>
          <div className="image-badges">
            <span className="badge category-badge">{product.category}</span>
            <span className="badge price-badge">₹{product.price}</span>
            <span className="badge material-badge">{product.material}</span>
          </div>
        </div>

        {/* Product Info */}
        <div className="product-info-section">
          <div className="product-header">
            <h1 className="product-name">{product.name}</h1>
            <div className="price-section">
              <span className="current-price">₹{product.price}</span>
              <span className="original-price">₹{Math.round(product.price * 1.2)}</span>
              <span className="discount">(17% OFF)</span>
            </div>
            <div className="rating-section">
              <span className="stars">⭐⭐⭐⭐⭐</span>
              <span className="rating-text">4.5 | 128 Reviews</span>
            </div>
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-specs">
            <div className="spec">
              <span className="spec-label">Color:</span>
              <span className="spec-value">{product.color}</span>
            </div>
            <div className="spec">
              <span className="spec-label">Material:</span>
              <span className="spec-value">{product.material}</span>
            </div>
            <div className="spec">
              <span className="spec-label">Care Instructions:</span>
              <span className="spec-value">Machine wash cold, Hang dry</span>
            </div>
          </div>

          {/* Size Selection */}
          <div className="size-selection">
            <h3>Select Size</h3>
            <div className="size-options">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && <p className="size-hint">Please select a size</p>}
          </div>

          {/* Quantity Selection */}
          <div className="quantity-selection">
            <h3>Quantity</h3>
            <div className="quantity-controls">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="qty-btn minus"
                disabled={quantity <= 1}
              >
                −
              </button>
              <span className="qty-display">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="qty-btn plus"
              >
                +
              </button>
            </div>
            <p className="stock-info">✅ In stock - Ready to ship</p>
          </div>

          {/* Price Summary */}
          <div className="price-summary">
            <div className="summary-row">
              <span>Price (₹{product.price} × {quantity})</span>
              <span>₹{totalPrice}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span className="free-delivery">FREE</span>
            </div>
            <div className="summary-row total">
              <span>Total Amount</span>
              <span className="total-amount">₹{totalPrice}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button 
              onClick={handleAddToCart}
              className="add-to-cart-btn-large"
              disabled={!selectedSize}
            >
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='9' cy='21' r='1'/%3E%3Ccircle cx='20' cy='21' r='1'/%3E%3Cpath d='M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6'/%3E%3C/svg%3E" alt="cart" className="btn-icon" style={{width: '20px', height: '20px', marginRight: '6px'}} />
              Add to Cart
            </button>
            
            <button 
              onClick={handleBuyNow}
              className="buy-now-btn"
              disabled={!selectedSize}
            >
              <span className="btn-icon">⚡</span>
              Buy Now
            </button>
          </div>

          {/* Product Features */}
          <div className="product-features">
            <div className="feature">
              <span className="feature-icon">✓</span>
              <span>Free Delivery</span>
            </div>
            <div className="feature">
              <span className="feature-icon">✓</span>
              <span>30-Day Returns</span>
            </div>
            <div className="feature">
              <span className="feature-icon">✓</span>
              <span>Quality Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
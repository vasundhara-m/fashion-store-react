import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1, 'M');
    alert(`✅ ${product.name} added to cart!`);
  };

  // Use images array if available, otherwise fallback to single image
  const displayImage = product.images ? product.images[0] : product.image;

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img 
          src={displayImage} 
          alt={product.name}
          loading="lazy"
          className="product-image"
        />
        {product.images && product.images.length > 1 && (
          <span className="image-count">📷 {product.images.length}</span>
        )}
        <span className={`product-category ${product.category.toLowerCase()}`}>
          {product.category}
        </span>
        <span className="product-price-tag">₹{product.price}</span>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-color">{product.color}</p>
        <p className="product-material">{product.material}</p>
        
        <div className="product-sizes">
          {product.sizes.map(size => (
            <span key={size} className="size-chip">{size}</span>
          ))}
        </div>
        
        <div className="product-actions">
          <button 
            onClick={handleAddToCart}
            className="add-to-cart-btn"
          >
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='9' cy='21' r='1'/%3E%3Ccircle cx='20' cy='21' r='1'/%3E%3Cpath d='M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6'/%3E%3C/svg%3E" alt="cart" className="cart-icon" style={{width: '18px', height: '18px', marginRight: '6px'}} /> Add to Cart
          </button>
          <Link 
            to={`/product/${product.id}`}
            className="view-details-btn"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
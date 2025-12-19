import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../Components/CartItem';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart, itemCount } = useCart();

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    navigate('/checkout');
  };

  const handleContinueShopping = () => {
    navigate('/products');
  };

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Your Shopping Cart</h1>
        <p className="cart-subtitle">
          {cart.length === 0 ? 'Your cart is empty' : `${itemCount} items in your cart`}
        </p>
      </div>
      
      {cart.length === 0 ? (
        <div className="empty-cart">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='9' cy='21' r='1'/%3E%3Ccircle cx='20' cy='21' r='1'/%3E%3Cpath d='M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6'/%3E%3C/svg%3E" alt="cart" className="empty-cart-icon" style={{width: '80px', height: '80px'}} />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any items to your cart yet.</p>
          <button 
            onClick={handleContinueShopping}
            className="continue-shopping-btn"
          >
            Start Shopping →
          </button>
        </div>
      ) : (
        <div className="cart-container">
          {/* Cart Items */}
          <div className="cart-items-section">
            <div className="cart-items-header">
              <h2>Cart Items</h2>
              <button 
                onClick={clearCart}
                className="clear-cart-btn"
              >
                Clear All
              </button>
            </div>
            
            <div className="cart-items">
              {cart.map((item) => (
                <CartItem key={`${item.id}-${item.selectedSize}`} item={item} />
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="cart-summary-section">
            <div className="cart-summary">
              <h2>Order Summary</h2>
              
              <div className="summary-details">
                <div className="summary-row">
                  <span>Subtotal ({itemCount} items)</span>
                  <span>₹{totalPrice}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span className="free-shipping">FREE</span>
                </div>
                <div className="summary-row">
                  <span>Tax (GST 18%)</span>
                  <span>₹{Math.round(totalPrice * 0.18)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total Amount</span>
                  <span className="total-amount">₹{Math.round(totalPrice * 1.18)}</span>
                </div>
              </div>

              <div className="cart-actions">
                <button 
                  onClick={handleContinueShopping}
                  className="continue-btn"
                >
                  ← Continue Shopping
                </button>
                
                <button 
                  onClick={handleCheckout}
                  className="checkout-btn"
                >
                  Proceed to Checkout →
                </button>
              </div>

              <div className="cart-features">
                <div className="feature">
                  <span className="feature-icon">🔒</span>
                  <span>Secure checkout</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">↩️</span>
                  <span>Easy returns</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">📦</span>
                  <span>Free shipping</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
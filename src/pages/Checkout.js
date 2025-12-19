import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CheckoutForm from '../Components/CheckoutForm';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  const handlePlaceOrder = (formData) => {
    // Generate order ID
    const orderId = 'ORD' + Date.now();
    
    const orderData = {
      orderId,
      ...formData,
      items: cart,
      subtotal: totalPrice,
      tax: Math.round(totalPrice * 0.18),
      total: Math.round(totalPrice * 1.18),
      orderDate: new Date().toLocaleString(),
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()
    };
    
    // Save order to localStorage (in real app, send to backend)
    const orders = JSON.parse(localStorage.getItem('dressup_orders') || '[]');
    orders.push(orderData);
    localStorage.setItem('dressup_orders', JSON.stringify(orders));
    
    setOrderDetails(orderData);
    setOrderPlaced(true);
    clearCart();
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="empty-checkout">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='9' cy='21' r='1'/%3E%3Ccircle cx='20' cy='21' r='1'/%3E%3Cpath d='M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6'/%3E%3C/svg%3E" alt="cart" className="empty-checkout-icon" style={{width: '80px', height: '80px'}} />
        <h2>Your cart is empty</h2>
        <p>Add some items to your cart before proceeding to checkout.</p>
        <button 
          onClick={() => navigate('/products')}
          className="shop-now-btn"
        >
          Shop Now →
        </button>
      </div>
    );
  }

  if (orderPlaced && orderDetails) {
    return (
      <div className="order-success">
        <div className="success-icon">🎉</div>
        <h2>Order Placed Successfully!</h2>
        <p className="order-id">Order ID: {orderDetails.orderId}</p>
        
        <div className="order-summary-card">
          <h3>Order Summary</h3>
          <div className="order-details">
            <div className="detail">
              <span>Total Amount:</span>
              <strong>₹{orderDetails.total}</strong>
            </div>
            <div className="detail">
              <span>Payment Method:</span>
              <span>{orderDetails.paymentMode === 'cod' ? 'Cash on Delivery' : 
                     orderDetails.paymentMode === 'card' ? 'Credit/Debit Card' : 'UPI Payment'}</span>
            </div>
            <div className="detail">
              <span>Delivery Address:</span>
              <span>{orderDetails.address}, {orderDetails.city} - {orderDetails.pincode}</span>
            </div>
            <div className="detail">
              <span>Estimated Delivery:</span>
              <span>{orderDetails.estimatedDelivery}</span>
            </div>
          </div>
        </div>
        
        <div className="order-actions">
          <button 
            onClick={() => navigate('/home')}
            className="back-home-btn"
          >
            ← Back to Home
          </button>
          <button 
            onClick={() => navigate('/products')}
            className="continue-shopping-btn"
          >
            Continue Shopping →
          </button>
        </div>
        
        <div className="success-message">
          <p>Thank you for shopping with DressUp! 👗</p>
          <p>You will receive an order confirmation email shortly.</p>
          <p className="customer-care">Need help? Contact our customer care: 📞 +91 9876543210</p>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <h1>Checkout</h1>
        <p className="checkout-steps">Cart → <strong>Delivery → Payment</strong></p>
      </div>
      
      <div className="checkout-container">
        {/* Checkout Form */}
        <div className="checkout-form-section">
          <CheckoutForm onSubmit={handlePlaceOrder} />
        </div>

        {/* Order Summary */}
        <div className="order-summary-section">
          <div className="order-summary">
            <h2>Order Summary</h2>
            
            <div className="order-items">
              {cart.map((item) => (
                <div key={`${item.id}-${item.selectedSize}`} className="order-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p className="item-specs">
                      Size: {item.selectedSize} | Color: {item.color} | Qty: {item.quantity}
                    </p>
                    <p className="item-price">₹{item.price} × {item.quantity}</p>
                  </div>
                  <div className="item-total">
                    ₹{item.price * item.quantity}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="price-breakdown">
              <div className="price-row">
                <span>Subtotal ({cart.length} items)</span>
                <span>₹{totalPrice}</span>
              </div>
              <div className="price-row">
                <span>Shipping</span>
                <span className="free">FREE</span>
              </div>
              <div className="price-row">
                <span>Tax (GST 18%)</span>
                <span>₹{Math.round(totalPrice * 0.18)}</span>
              </div>
              <div className="price-row total">
                <span>Total Amount</span>
                <span className="total-amount">₹{Math.round(totalPrice * 1.18)}</span>
              </div>
            </div>
            
            <div className="order-features">
              <div className="feature">
                <span className="feature-icon">🔒</span>
                <span>Secure SSL Encryption</span>
              </div>
              <div className="feature">
                <span className="feature-icon">📦</span>
                <span>Free Shipping on all orders</span>
              </div>
              <div className="feature">
                <span className="feature-icon">↩️</span>
                <span>30-Day Return Policy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
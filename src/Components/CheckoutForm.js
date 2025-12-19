import { useState } from 'react';

const CheckoutForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMode: 'cod'
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Phone must be 10 digits';
    
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';
    else if (!/^\d{6}$/.test(formData.pincode)) newErrors.pincode = 'Pincode must be 6 digits';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <div className="form-section">
        <h3>Personal Information</h3>
        <div className="form-row">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'error' : ''}
              placeholder="Enter your full name"
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>
          
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="Enter your email"
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={errors.phone ? 'error' : ''}
              placeholder="10-digit mobile number"
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Delivery Address</h3>
        <div className="form-group">
          <label>Complete Address *</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            className={errors.address ? 'error' : ''}
            rows="3"
            placeholder="House no., Street, Area"
          />
          {errors.address && <span className="error-text">{errors.address}</span>}
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>City *</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className={errors.city ? 'error' : ''}
              placeholder="Enter city"
            />
            {errors.city && <span className="error-text">{errors.city}</span>}
          </div>
          
          <div className="form-group">
            <label>Pincode *</label>
            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              className={errors.pincode ? 'error' : ''}
              placeholder="6-digit pincode"
            />
            {errors.pincode && <span className="error-text">{errors.pincode}</span>}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Payment Method</h3>
        <div className="payment-options">
          <label className={`payment-option ${formData.paymentMode === 'cod' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="paymentMode"
              value="cod"
              checked={formData.paymentMode === 'cod'}
              onChange={handleChange}
            />
            <div className="payment-option-content">
              <span className="payment-icon">💵</span>
              <div>
                <strong>Cash on Delivery</strong>
                <p>Pay when you receive your order</p>
              </div>
            </div>
          </label>
          
          <label className={`payment-option ${formData.paymentMode === 'card' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="paymentMode"
              value="card"
              checked={formData.paymentMode === 'card'}
              onChange={handleChange}
            />
            <div className="payment-option-content">
              <span className="payment-icon">💳</span>
              <div>
                <strong>Credit/Debit Card</strong>
                <p>Pay securely with your card</p>
              </div>
            </div>
          </label>
          
          <label className={`payment-option ${formData.paymentMode === 'upi' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="paymentMode"
              value="upi"
              checked={formData.paymentMode === 'upi'}
              onChange={handleChange}
            />
            <div className="payment-option-content">
              <span className="payment-icon">📱</span>
              <div>
                <strong>UPI Payment</strong>
                <p>Pay using UPI apps</p>
              </div>
            </div>
          </label>
        </div>
      </div>

      <button type="submit" className="place-order-btn">
        <span className="btn-icon">✓</span>
        Place Order Now
      </button>
    </form>
  );
};

export default CheckoutForm;
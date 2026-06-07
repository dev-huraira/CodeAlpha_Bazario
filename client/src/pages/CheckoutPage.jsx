import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { placeOrder } from '../api';
import LoadingButton from '../components/LoadingButton';

const CheckoutPage = () => {
  const {
    cartItems,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    couponCode,
    clearCart
  } = useCart();

  const { showToast } = useToast();
  const navigate = useNavigate();

  // Step tracker (1: Shipping, 2: Payment, 3: Review)
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  // Shipping Address Form State
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Pakistan'
  });

  // Touched state for validation on blur
  const [touched, setTouched] = useState({
    fullName: false,
    phone: false,
    addressLine1: false,
    city: false,
    state: false,
    zipCode: false
  });

  // Payment Method State
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress((prev) => ({ ...prev, [name]: value }));
  };

  // Field validations
  const getFieldError = (field) => {
    if (!touched[field]) return '';
    const val = shippingAddress[field]?.trim();
    if (!val) {
      return `${field.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())} is required`;
    }
    if (field === 'phone') {
      // Pakistani phone format indicator or generic 10-12 digit check
      const phoneRegex = /^03\d{2}-\d{7}$|^\d{10,11}$/;
      if (!phoneRegex.test(val)) {
        return 'Please enter phone in format 03XX-XXXXXXX';
      }
    }
    return '';
  };

  const isStep1Valid = 
    shippingAddress.fullName.trim() !== '' &&
    shippingAddress.phone.trim() !== '' &&
    !getFieldError('phone') &&
    shippingAddress.addressLine1.trim() !== '' &&
    shippingAddress.city.trim() !== '' &&
    shippingAddress.state.trim() !== '' &&
    shippingAddress.zipCode.trim() !== '';

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step === 1 && isStep1Valid) {
      setStep(2);
      window.scrollTo(0, 0);
    } else if (step === 2) {
      setStep(3);
      window.scrollTo(0, 0);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    setErrorBanner('');
    try {
      const orderItems = cartItems.map((item) => ({
        product: item.id || item._id,
        name: item.name,
        image: item.image,
        price: parseFloat(item.price),
        originalPrice: parseFloat(item.originalPrice || item.price),
        quantity: item.quantity,
        category: item.category || 'Electronics'
      }));

      const orderPayload = {
        items: orderItems,
        shippingAddress,
        paymentMethod,
        pricing: {
          subtotal,
          shipping,
          tax,
          discount,
          couponCode,
          total
        },
        notes: orderNotes
      };

      const response = await placeOrder(orderPayload);
      if (response.success && response.order) {
        clearCart();
        showToast('Order placed successfully!', 'success');
        navigate(`/order-success/${response.order.orderNumber}`);
      } else {
        setErrorBanner('Failed to place order. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setErrorBanner(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Redirect to cart if empty
  if (cartItems.length === 0 && !loading) {
    return (
      <div className="max-w-4xl mx-auto py-12 text-center select-none font-sans">
        <h2 className="text-subtitle font-bold text-textPrimary mb-4">Your cart is empty</h2>
        <button
          onClick={() => navigate('/products')}
          className="bg-primary hover:bg-primaryHover text-white px-6 py-2.5 rounded-lg text-body-sm font-semibold transition-colors"
        >
          Go to Store
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 font-sans text-textPrimary select-none">
      {/* Error banner */}
      {errorBanner && (
        <div className="bg-red-50 border border-red-200 text-danger p-4 rounded-lg mb-6 text-body-sm font-semibold animate-fadeIn flex items-center gap-2">
          <span>⚠️</span>
          <span>{errorBanner}</span>
        </div>
      )}

      {/* Step Indicator */}
      <div className="bg-white border border-borderCustom rounded-lg p-5 mb-6 shadow-card flex items-center justify-between">
        {/* Step 1 */}
        <div className="flex items-center gap-2 flex-1 justify-center md:justify-start">
          <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-body-sm transition-all border ${
            step >= 1 ? 'bg-[#E6F7FF] border-[#1677FF] text-[#1677FF]' : 'bg-gray-100 border-gray-200 text-textSecondary'
          }`}>
            1
          </span>
          <span className={`hidden md:inline font-semibold text-body-sm ${
            step >= 1 ? 'text-textPrimary' : 'text-textSecondary'
          }`}>
            📦 Shipping Info
          </span>
        </div>
        {/* Dash */}
        <div className="hidden md:block h-[1px] bg-gray-200 flex-1 mx-4"></div>
        {/* Step 2 */}
        <div className="flex items-center gap-2 flex-1 justify-center">
          <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-body-sm transition-all border ${
            step >= 2 ? 'bg-[#E6F7FF] border-[#1677FF] text-[#1677FF]' : 'bg-gray-100 border-gray-200 text-textSecondary'
          }`}>
            2
          </span>
          <span className={`hidden md:inline font-semibold text-body-sm ${
            step >= 2 ? 'text-textPrimary' : 'text-textSecondary'
          }`}>
            💳 Payment
          </span>
        </div>
        {/* Dash */}
        <div className="hidden md:block h-[1px] bg-gray-200 flex-1 mx-4"></div>
        {/* Step 3 */}
        <div className="flex items-center gap-2 flex-1 justify-center md:justify-end">
          <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-body-sm transition-all border ${
            step >= 3 ? 'bg-[#E6F7FF] border-[#1677FF] text-[#1677FF]' : 'bg-gray-100 border-gray-200 text-textSecondary'
          }`}>
            3
          </span>
          <span className={`hidden md:inline font-semibold text-body-sm ${
            step >= 3 ? 'text-textPrimary' : 'text-textSecondary'
          }`}>
            ✅ Review & Place
          </span>
        </div>
      </div>

      {/* Main 2-Column Grid */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Left Column: Forms and Summaries (60%) */}
        <div className="w-full lg:w-[60%] space-y-6">
          
          {/* STEP 1: SHIPPING INFORMATION */}
          {step === 1 && (
            <div className="bg-white border border-borderCustom rounded-lg p-6 shadow-card animate-fadeIn">
              <h2 className="text-subtitle font-bold text-textPrimary mb-6 flex items-center gap-2 border-b border-borderCustom pb-4">
                <span>📦</span> Shipping Information
              </h2>
              <form onSubmit={handleNextStep} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1">
                    Full Name <span className="text-danger">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-textSecondary text-body select-none">
                      👤
                    </span>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={shippingAddress.fullName}
                      onChange={handleChange}
                      onBlur={() => handleBlur('fullName')}
                      placeholder="e.g. Ahmed Khan"
                      className={`w-full pl-9 pr-4 py-2 border rounded-lg text-body-sm bg-[#F9F9F9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                        getFieldError('fullName') ? 'border-danger focus:border-danger' : 'border-borderCustom focus:border-primary'
                      }`}
                    />
                  </div>
                  {getFieldError('fullName') && (
                    <p className="text-xs text-danger mt-1 font-semibold">{getFieldError('fullName')}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1">
                    Phone Number <span className="text-danger">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-textSecondary text-body select-none">
                      📞
                    </span>
                    <input
                      type="text"
                      name="phone"
                      required
                      value={shippingAddress.phone}
                      onChange={handleChange}
                      onBlur={() => handleBlur('phone')}
                      placeholder="03XX-XXXXXXX"
                      className={`w-full pl-9 pr-4 py-2 border rounded-lg text-body-sm bg-[#F9F9F9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                        getFieldError('phone') ? 'border-danger focus:border-danger' : 'border-borderCustom focus:border-primary'
                      }`}
                    />
                  </div>
                  {getFieldError('phone') && (
                    <p className="text-xs text-danger mt-1 font-semibold">{getFieldError('phone')}</p>
                  )}
                </div>

                {/* Address Line 1 */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1">
                    Address Line 1 <span className="text-danger">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-textSecondary text-body select-none">
                      🏠
                    </span>
                    <input
                      type="text"
                      name="addressLine1"
                      required
                      value={shippingAddress.addressLine1}
                      onChange={handleChange}
                      onBlur={() => handleBlur('addressLine1')}
                      placeholder="House/Flat No, Street"
                      className={`w-full pl-9 pr-4 py-2 border rounded-lg text-body-sm bg-[#F9F9F9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                        getFieldError('addressLine1') ? 'border-danger focus:border-danger' : 'border-borderCustom focus:border-primary'
                      }`}
                    />
                  </div>
                  {getFieldError('addressLine1') && (
                    <p className="text-xs text-danger mt-1 font-semibold">{getFieldError('addressLine1')}</p>
                  )}
                </div>

                {/* Address Line 2 */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1">
                    Address Line 2 (Optional)
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-textSecondary text-body select-none">
                      🏠
                    </span>
                    <input
                      type="text"
                      name="addressLine2"
                      value={shippingAddress.addressLine2}
                      onChange={handleChange}
                      placeholder="Area, Landmark"
                      className="w-full pl-9 pr-4 py-2 border border-borderCustom rounded-lg text-body-sm bg-[#F9F9F9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                {/* Three-Column Fields: City, State, ZIP */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* City */}
                  <div>
                    <label className="block text-body-sm font-semibold text-textPrimary mb-1">
                      City <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={shippingAddress.city}
                      onChange={handleChange}
                      onBlur={() => handleBlur('city')}
                      placeholder="e.g. Karachi"
                      className={`w-full px-4 py-2 border rounded-lg text-body-sm bg-[#F9F9F9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                        getFieldError('city') ? 'border-danger focus:border-danger' : 'border-borderCustom focus:border-primary'
                      }`}
                    />
                    {getFieldError('city') && (
                      <p className="text-xs text-danger mt-1 font-semibold">{getFieldError('city')}</p>
                    )}
                  </div>

                  {/* State */}
                  <div>
                    <label className="block text-body-sm font-semibold text-textPrimary mb-1">
                      State / Province <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="state"
                      required
                      value={shippingAddress.state}
                      onChange={handleChange}
                      onBlur={() => handleBlur('state')}
                      placeholder="e.g. Sindh"
                      className={`w-full px-4 py-2 border rounded-lg text-body-sm bg-[#F9F9F9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                        getFieldError('state') ? 'border-danger focus:border-danger' : 'border-borderCustom focus:border-primary'
                      }`}
                    />
                    {getFieldError('state') && (
                      <p className="text-xs text-danger mt-1 font-semibold">{getFieldError('state')}</p>
                    )}
                  </div>

                  {/* ZIP */}
                  <div>
                    <label className="block text-body-sm font-semibold text-textPrimary mb-1">
                      ZIP Code <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      required
                      value={shippingAddress.zipCode}
                      onChange={handleChange}
                      onBlur={() => handleBlur('zipCode')}
                      placeholder="e.g. 74200"
                      className={`w-full px-4 py-2 border rounded-lg text-body-sm bg-[#F9F9F9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                        getFieldError('zipCode') ? 'border-danger focus:border-danger' : 'border-borderCustom focus:border-primary'
                      }`}
                    />
                    {getFieldError('zipCode') && (
                      <p className="text-xs text-danger mt-1 font-semibold">{getFieldError('zipCode')}</p>
                    )}
                  </div>
                </div>

                {/* Country */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1">
                    Country <span className="text-danger">*</span>
                  </label>
                  <select
                    name="country"
                    value={shippingAddress.country}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-borderCustom rounded-lg text-body-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all cursor-pointer font-medium text-textPrimary"
                  >
                    <option value="Pakistan">Pakistan</option>
                    <option value="UAE">UAE</option>
                    <option value="UK">UK</option>
                    <option value="USA">USA</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Continue button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={!isStep1Valid}
                    className={`w-full py-3 rounded-lg text-body font-bold transition-all ${
                      isStep1Valid 
                        ? 'bg-primary hover:bg-primaryHover text-white shadow-sm' 
                        : 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed'
                    }`}
                  >
                    Continue to Payment
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 2: PAYMENT METHOD */}
          {step === 2 && (
            <div className="bg-white border border-borderCustom rounded-lg p-6 shadow-card animate-fadeIn space-y-6">
              <h2 className="text-subtitle font-bold text-textPrimary mb-6 flex items-center gap-2 border-b border-borderCustom pb-4">
                <span>💳</span> Choose Payment Method
              </h2>
              
              <div className="space-y-4">
                {/* COD Option */}
                <label 
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex items-start gap-4 p-4 border rounded-xl cursor-pointer select-none transition-all ${
                    paymentMethod === 'cod' 
                      ? 'border-[#1677FF] bg-[#EBF3FF]/40 shadow-sm' 
                      : 'border-borderCustom hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="mt-1.5 focus:ring-primary text-primary border-gray-300"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🚚</span>
                      <span className="font-bold text-body-sm text-textPrimary">Cash on Delivery (COD)</span>
                      <span className="bg-[#F6FFED] text-success text-[10px] font-bold border border-green-200 px-2 py-0.5 rounded-full">
                        Most Popular
                      </span>
                    </div>
                    <p className="text-[12px] text-textSecondary mt-1">Pay with cash when your package is delivered to your door.</p>
                  </div>
                </label>

                {/* Card Option */}
                <label 
                  onClick={() => setPaymentMethod('card')}
                  className={`flex flex-col gap-4 p-4 border rounded-xl cursor-pointer select-none transition-all ${
                    paymentMethod === 'card' 
                      ? 'border-[#1677FF] bg-[#EBF3FF]/40 shadow-sm' 
                      : 'border-borderCustom hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="mt-1.5 focus:ring-primary text-primary border-gray-300"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">💳</span>
                        <span className="font-bold text-body-sm text-textPrimary">Credit / Debit Card</span>
                      </div>
                      <p className="text-[12px] text-textSecondary mt-1">Visa, Mastercard, American Express accepted securely.</p>
                    </div>
                  </div>

                  {/* Show Card Info inputs if selected */}
                  {paymentMethod === 'card' && (
                    <div className="pl-8 pt-2 grid grid-cols-1 md:grid-cols-3 gap-3 animate-fadeIn" onClick={(e) => e.stopPropagation()}>
                      <div className="md:col-span-3">
                        <label className="block text-[11px] font-semibold text-textSecondary mb-1">Card Number</label>
                        <input
                          type="text"
                          placeholder="1234 5678 1234 5678"
                          value={cardDetails.cardNumber}
                          onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                          className="w-full border border-borderCustom rounded-lg px-3 py-1.5 text-body-sm focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-textSecondary mb-1">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={cardDetails.cardExpiry}
                          onChange={(e) => setCardDetails({ ...cardDetails, cardExpiry: e.target.value })}
                          className="w-full border border-borderCustom rounded-lg px-3 py-1.5 text-body-sm focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-textSecondary mb-1">CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          value={cardDetails.cardCvv}
                          onChange={(e) => setCardDetails({ ...cardDetails, cardCvv: e.target.value })}
                          className="w-full border border-borderCustom rounded-lg px-3 py-1.5 text-body-sm focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white"
                        />
                      </div>
                    </div>
                  )}
                </label>

                {/* PayPal Option */}
                <label 
                  onClick={() => setPaymentMethod('paypal')}
                  className={`flex items-start gap-4 p-4 border rounded-xl cursor-pointer select-none transition-all ${
                    paymentMethod === 'paypal' 
                      ? 'border-[#1677FF] bg-[#EBF3FF]/40 shadow-sm' 
                      : 'border-borderCustom hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    checked={paymentMethod === 'paypal'}
                    onChange={() => setPaymentMethod('paypal')}
                    className="mt-1.5 focus:ring-primary text-primary border-gray-300"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🅿️</span>
                      <span className="font-bold text-body-sm text-textPrimary">PayPal</span>
                    </div>
                    <p className="text-[12px] text-textSecondary mt-1">Pay securely through your PayPal balance or linked bank accounts.</p>
                  </div>
                </label>
              </div>

              {/* Action buttons */}
              <div className="flex gap-4 pt-4 border-t border-borderCustom">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="flex-1 py-2.5 border border-primary text-primary hover:bg-blue-50 text-body-sm font-semibold rounded-lg transition-colors focus:outline-none"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="flex-1 py-2.5 bg-primary hover:bg-primaryHover text-white text-body-sm font-semibold rounded-lg transition-colors shadow-sm focus:outline-none"
                >
                  Continue to Review
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: REVIEW & PLACE ORDER */}
          {step === 3 && (
            <div className="bg-white border border-borderCustom rounded-lg p-6 shadow-card animate-fadeIn space-y-6">
              <h2 className="text-subtitle font-bold text-textPrimary mb-6 flex items-center gap-2 border-b border-borderCustom pb-4">
                <span>🔍</span> Review Your Order
              </h2>

              {/* Items List */}
              <div className="space-y-4">
                <h3 className="text-body font-bold text-textPrimary">Items Summary</h3>
                <div className="border border-borderCustom rounded-lg divide-y divide-borderCustom overflow-hidden">
                  {cartItems.map((item) => (
                    <div key={item.id} className="p-3 flex items-center justify-between gap-4 bg-gray-50/20">
                      <div className="flex items-center gap-3">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-10 h-10 object-contain bg-white border border-borderCustom rounded p-0.5" 
                        />
                        <div>
                          <p className="text-body-sm font-semibold text-textPrimary line-clamp-1 max-w-[280px]">{item.name}</p>
                          <p className="text-xs text-textSecondary">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="text-body-sm font-bold text-textPrimary">
                        ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Box */}
              <div className="bg-[#F9F9F9] border border-borderCustom rounded-lg p-4 relative">
                <button 
                  onClick={() => setStep(1)} 
                  className="absolute top-4 right-4 text-xs font-semibold text-primary hover:underline hover:text-primaryHover"
                >
                  Edit
                </button>
                <h4 className="text-body-sm font-bold text-textPrimary mb-2">📍 Shipping Address</h4>
                <div className="text-xs text-textSecondary space-y-1">
                  <p className="font-semibold text-textPrimary">{shippingAddress.fullName}</p>
                  <p>📞 {shippingAddress.phone}</p>
                  <p>{shippingAddress.addressLine1}</p>
                  {shippingAddress.addressLine2 && <p>{shippingAddress.addressLine2}</p>}
                  <p>{shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}</p>
                  <p>{shippingAddress.country}</p>
                </div>
              </div>

              {/* Payment Box */}
              <div className="bg-[#F9F9F9] border border-borderCustom rounded-lg p-4 relative">
                <button 
                  onClick={() => setStep(2)} 
                  className="absolute top-4 right-4 text-xs font-semibold text-primary hover:underline hover:text-primaryHover"
                >
                  Edit
                </button>
                <h4 className="text-body-sm font-bold text-textPrimary mb-2">💳 Payment Method</h4>
                <p className="text-xs font-semibold text-textPrimary">
                  {paymentMethod === 'cod' && '🚚 Cash on Delivery (COD)'}
                  {paymentMethod === 'card' && '💳 Credit / Debit Card (Mock)'}
                  {paymentMethod === 'paypal' && '🅿️ PayPal (Mock)'}
                </p>
              </div>

              {/* Back button */}
              <button
                type="button"
                onClick={handlePrevStep}
                className="w-full py-2 border border-borderCustom text-textSecondary hover:bg-gray-50 text-body-sm font-semibold rounded-lg transition-colors focus:outline-none"
              >
                ← Back to Payment Method
              </button>
            </div>
          )}

        </div>

        {/* Right Column: Totals Summary Cards (40%) */}
        <div className="w-full lg:w-[40%] space-y-4 lg:sticky lg:top-20">
          <div className="bg-white border border-borderCustom rounded-lg p-5 shadow-card space-y-4">
            <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3">Order Summary</h3>
            
            <div className="space-y-2.5 text-body-sm font-medium text-textSecondary">
              <div className="flex justify-between items-center">
                <span>Subtotal</span>
                <span className="text-textPrimary font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span>Shipping</span>
                <span className="text-textPrimary font-semibold">
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span>Tax (1%)</span>
                <span className="text-textPrimary font-semibold">${tax.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between items-center text-danger font-semibold bg-red-50 px-2 py-1 rounded">
                  <span>Discount ({couponCode})</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
            </div>

            <hr className="border-borderCustom" />

            <div className="flex justify-between items-center text-subtitle font-bold">
              <span>Total:</span>
              <span className="text-[#1677FF]">${total.toFixed(2)}</span>
            </div>

            {/* Notes Section */}
            {step === 3 && (
              <div className="pt-2">
                <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                  Order Notes (Optional)
                </label>
                <textarea
                  placeholder="Instructions for delivery, e.g., please call before arriving..."
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  maxLength={300}
                  className="w-full border border-borderCustom rounded-lg p-3 text-body-sm placeholder-textMuted bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none h-20"
                />
              </div>
            )}

            {/* Submit / Place Order Button */}
            {step === 3 ? (
              <LoadingButton
                onClick={handlePlaceOrder}
                loading={loading}
                className="w-full bg-[#52C41A] hover:bg-[#45a616] text-white font-bold rounded-lg transition-colors select-none text-[16px] shadow-sm cursor-pointer"
                style={{ height: '52px' }}
              >
                Place Order
              </LoadingButton>
            ) : (
              <button
                type="button"
                onClick={step === 1 ? handleNextStep : handleNextStep}
                disabled={step === 1 && !isStep1Valid}
                className={`w-full font-bold rounded-lg transition-all text-center text-body-sm ${
                  step === 1 && !isStep1Valid 
                    ? 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed' 
                    : 'bg-primary hover:bg-primaryHover text-white shadow-sm cursor-pointer'
                }`}
                style={{ height: '48px', lineHeight: '48px' }}
              >
                {step === 1 ? 'Continue to Payment' : 'Continue to Review'}
              </button>
            )}

            {/* Security Badges Row */}
            <div className="flex items-center justify-between gap-2 border-t border-borderCustom pt-4 mt-2 text-[10px] text-textMuted font-bold uppercase select-none">
              <span className="flex items-center gap-1">🔒 Secure checkout</span>
              <span className="flex items-center gap-1">🚚 Free returns</span>
              <span className="flex items-center gap-1">✅ Verified seller</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

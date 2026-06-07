import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import LoadingButton from '../components/LoadingButton';

const CartPage = () => {

  const {
    cartItems,
    savedItems,
    cartCount,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    couponCode,
    discountPercent,
    updateQuantity,
    removeFromCart,
    clearCart,
    saveForLater,
    moveToCart,
    removeFromSaved,
    applyCoupon,
    removeCoupon
  } = useCart();

  const { user } = useAuth();
  const navigate = useNavigate();

  // Coupon inputs states
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  // Mobile context menu state (per-item dropdown menu)
  const [activeMenuId, setActiveMenuId] = useState(null);

  // Handle checkout
  const handleCheckout = () => {
    if (!user) {
      alert('Please login to checkout');
      navigate('/login');
    } else {
      setCheckoutLoading(true);
      setTimeout(() => {
        setCheckoutLoading(false);
        alert('Proceeding to Checkout! Total amount: $' + total.toFixed(2));
      }, 1000);
    }
  };

  // Handle coupon apply
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    
    if (!couponInput.trim()) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    setCouponLoading(true);
    setTimeout(() => {
      setCouponLoading(false);
      const result = applyCoupon(couponInput);
      if (result.success) {
        setCouponSuccess(`Success! ${result.percent}% discount applied.`);
        setCouponInput('');
      } else {
        setCouponError(result.message);
      }
    }, 600);
  };

  const handleRemoveCouponClick = () => {
    removeCoupon();
    setCouponSuccess('');
    setCouponError('');
  };

  // Render Empty State if no items in cart
  if (cartItems.length === 0) {
    return (
      <div className="w-full font-sans max-w-7xl mx-auto px-4 lg:px-6 py-10">
        <div className="flex flex-col items-center justify-center min-h-[45vh] bg-white border border-borderCustom rounded-xl shadow-card p-12 text-center animate-fadeIn">
          <div className="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center text-[80px] mb-6 select-none animate-bounce">
            🛒
          </div>
          <h1 className="text-[22px] font-bold text-textPrimary mb-2">Your cart is empty</h1>
          <p className="text-textSecondary text-body mb-8 max-w-md">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link
            to="/products"
            className="bg-primary hover:bg-primaryHover text-white text-body font-semibold px-6 py-3 rounded-md transition-all shadow-sm focus:outline-none flex items-center gap-2"
          >
            Continue Shopping →
          </Link>
        </div>

        {/* Saved For Later section below empty cart if items exist */}
        {savedItems.length > 0 && (
          <div className="mt-12 animate-fadeIn">
            <h2 className="text-subtitle font-bold text-textPrimary mb-6 border-b border-borderCustom pb-4">
              Saved for later ({savedItems.length})
            </h2>

            {/* Desktop grid for Saved items */}
            <div className="hidden md:grid grid-cols-4 gap-5">
              {savedItems.map((item) => (
                <div key={item.id} className="bg-white border border-borderCustom rounded-lg p-4 shadow-card hover:shadow-md transition-all flex flex-col justify-between group">
                  <div>
                    <div className="w-full h-[160px] bg-white rounded flex items-center justify-center p-2 mb-3 overflow-hidden border border-gray-50 select-none">
                      <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="text-subtitle font-bold text-textPrimary mb-1 select-none">
                      ${parseFloat(item.price).toFixed(2)}
                    </div>
                    <h3 className="text-[12px] text-textSecondary leading-snug line-clamp-2 h-[34px] overflow-hidden mb-4">
                      {item.name}
                    </h3>
                  </div>
                  <button
                    onClick={() => moveToCart(item.id)}
                    className="w-full border border-primary text-primary hover:bg-primary hover:text-white transition-all py-2 text-body-sm font-semibold rounded focus:outline-none"
                  >
                    Move to cart
                  </button>
                </div>
              ))}
            </div>

            {/* Mobile list for Saved items */}
            <div className="md:hidden flex flex-col gap-3">
              {savedItems.map((item) => (
                <div key={item.id} className="bg-white border border-borderCustom rounded-lg p-3 shadow-card flex flex-col gap-3">
                  <div className="flex gap-3 items-center">
                    <div className="w-[60px] h-[60px] bg-gray-50 rounded flex items-center justify-center p-1 border border-borderCustom shrink-0">
                      <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-[13px] font-bold text-textPrimary truncate">{item.name}</h4>
                      <p className="text-[13px] font-semibold text-primary mt-0.5">${parseFloat(item.price).toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => moveToCart(item.id)}
                      className="flex-1 border border-primary text-primary hover:bg-primary/5 transition-colors py-2 text-[12px] font-semibold rounded focus:outline-none"
                    >
                      Move to cart
                    </button>
                    <button
                      onClick={() => removeFromSaved(item.id)}
                      className="border border-danger text-danger hover:bg-danger/5 transition-colors px-4 py-2 text-[12px] font-semibold rounded focus:outline-none"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-full font-sans text-textPrimary animate-fadeIn pb-12 select-none">
      
      {/* ========================================================================= */}
      {/* 1. DESKTOP LAYOUT (screen size md and above) */}
      {/* ========================================================================= */}
      <div className="hidden md:block max-w-7xl mx-auto px-4 lg:px-6">
        
        {/* Page Title */}
        <h1 className="text-[20px] font-bold text-textPrimary py-6">
          My cart ({cartItems.length})
        </h1>

        {/* 2-Column Grid */}
        <div className="flex flex-col md:flex-row gap-6 items-start">
          
          {/* Left Column (Main Cart Details) */}
          <div className="flex-1 bg-white border border-borderCustom rounded-lg shadow-sm">
            
            {/* Cart Items List */}
            <div className="divide-y divide-borderCustom">
              {cartItems.map((item) => (
                <div key={item.id} className="p-4 flex gap-4 items-start bg-white">
                  
                  {/* Product Image */}
                  <div className="w-20 h-20 bg-white border border-borderCustom rounded p-1 flex items-center justify-center shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  {/* Product Info & Actions */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-4">
                      {/* Name */}
                      <h3 className="text-body font-bold text-textPrimary leading-snug hover:text-primary transition-colors cursor-pointer truncate max-w-[400px]">
                        {item.name}
                      </h3>
                      {/* Price */}
                      <span className="text-body font-bold text-textPrimary shrink-0 text-right">
                        ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    {/* Details tags */}
                    <div className="text-[13px] text-textSecondary mt-1 space-y-0.5">
                      <p>
                        Size: {item.selectedSize || 'medium'}, Color: {item.selectedColor || 'blue'}, Material: {item.material || 'Plastic'}
                      </p>
                      <p className="text-[12px] text-textMuted">
                        Seller: {item.seller || 'Artel Market'}
                      </p>
                    </div>

                    {/* Action buttons + Qty Dropdown */}
                    <div className="flex items-center justify-between mt-4">
                      {/* Left: Action triggers */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="border border-danger text-danger hover:bg-danger hover:text-white transition-all text-[12px] px-3 py-1 rounded-md font-semibold focus:outline-none"
                        >
                          Remove
                        </button>
                        <button
                          onClick={() => saveForLater(item)}
                          className="border border-primary text-primary hover:bg-primary hover:text-white transition-all text-[12px] px-3 py-1 rounded-md font-semibold focus:outline-none"
                        >
                          Save for later
                        </button>
                      </div>

                      {/* Right: Quantity Dropdown */}
                      <div className="relative shrink-0">
                        <select
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                          className="w-20 pl-2 pr-6 py-1 text-body-sm font-semibold border border-borderCustom rounded-md focus:outline-none cursor-pointer appearance-none bg-white text-textPrimary"
                        >
                          {[...Array(Math.max(10, item.quantity)).keys()].map((n) => (
                            <option key={n + 1} value={n + 1}>
                              Qty: {n + 1}
                            </option>
                          ))}
                        </select>
                        <span className="absolute right-2 top-2 pointer-events-none text-textMuted text-[9px]">▼</span>
                      </div>
                    </div>

                  </div>

                </div>
              ))}
            </div>

            {/* Bottom Row */}
            <div className="flex justify-between items-center p-4 border-t border-borderCustom bg-gray-50/50">
              <button
                onClick={() => navigate('/products')}
                className="bg-primary hover:bg-primaryHover text-white text-body-sm font-semibold px-4 py-2 rounded transition-all shadow-sm focus:outline-none flex items-center gap-2"
              >
                <span>←</span> Back to shop
              </button>
              <button
                onClick={clearCart}
                className="text-primary hover:text-danger text-body-sm font-semibold transition-colors focus:outline-none"
              >
                Remove all
              </button>
            </div>

          </div>

          {/* Right Column (Sidebar Order Summary) */}
          <div className="w-[320px] bg-white border border-borderCustom rounded-lg p-4 sticky top-20 shadow-sm">
            
            {/* Coupon Section */}
            <div className="mb-4">
              <h3 className="text-body font-bold text-textPrimary mb-2.5">
                Have a coupon?
              </h3>
              <form onSubmit={handleApplyCoupon} className="flex h-[38px] rounded overflow-hidden">
                <input
                  type="text"
                  placeholder="Add coupon"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="flex-1 px-3 py-1.5 text-body-sm border border-r-0 border-borderCustom rounded-l-md focus:outline-none placeholder-textMuted bg-white text-textPrimary"
                />
                <LoadingButton
                  type="submit"
                  loading={couponLoading}
                  className="px-4 py-1.5 text-body-sm font-bold text-primary border border-borderCustom rounded-r-md bg-white hover:bg-gray-50 transition-colors focus:outline-none"
                >
                  Apply
                </LoadingButton>
              </form>

              {/* Coupon Success/Error Message */}
              {couponError && (
                <p className="text-xs text-danger mt-1.5 font-semibold">⚠️ {couponError}</p>
              )}
              {couponSuccess && (
                <p className="text-xs text-success mt-1.5 font-semibold">✓ {couponSuccess}</p>
              )}
              {couponCode && (
                <div className="flex items-center justify-between bg-green-50 border border-green-200 text-green-700 text-[11px] font-bold rounded px-2.5 py-1.5 mt-2.5 select-none">
                  <span>Applied: <strong className="text-success">{couponCode}</strong> ({discountPercent}% off)</span>
                  <button onClick={handleRemoveCouponClick} className="text-danger hover:text-red-700 font-bold ml-2">✕</button>
                </div>
              )}
            </div>

            <hr className="border-borderCustom my-3.5" />

            {/* Cost Breakdown */}
            <div className="space-y-2.5 text-body text-textSecondary font-medium">
              <div className="flex justify-between items-center">
                <span>Subtotal:</span>
                <span className="text-textPrimary font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Discount:</span>
                <span className="text-danger font-semibold">- ${discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Tax:</span>
                <span className="text-textMuted font-semibold">+ ${tax.toFixed(2)}</span>
              </div>
            </div>

            <hr className="border-borderCustom my-3.5" />

            {/* Total */}
            <div className="flex justify-between items-center mb-5">
              <span className="text-subtitle font-bold text-textPrimary">Total:</span>
              <span className="text-[18px] font-bold text-[#1A1A1A]">${total.toFixed(2)}</span>
            </div>

            {/* Checkout Button */}
            <LoadingButton
              onClick={handleCheckout}
              loading={checkoutLoading}
              className="w-full bg-[#52C41A] hover:bg-[#45a616] text-white font-bold rounded shadow transition-all cursor-pointer focus:outline-none"
              style={{ height: '44px', fontSize: '16px' }}
            >
              Checkout
            </LoadingButton>

            {/* Payment Icons */}
            <div className="flex flex-wrap gap-1.5 items-center justify-center mt-5 border-t border-borderCustom pt-4">
              <span className="px-2 py-0.5 text-[10px] font-bold border border-borderCustom rounded bg-gray-50 text-blue-800 shadow-sm font-sans select-none">AMEX</span>
              <span className="px-2 py-0.5 text-[10px] font-bold border border-borderCustom rounded bg-gray-50 text-red-500 shadow-sm font-sans select-none">Mastercard</span>
              <span className="px-2 py-0.5 text-[10px] font-bold border border-borderCustom rounded bg-gray-50 text-blue-600 shadow-sm font-sans select-none">PayPal</span>
              <span className="px-2 py-0.5 text-[10px] font-bold border border-borderCustom rounded bg-gray-50 text-indigo-900 shadow-sm font-sans select-none">VISA</span>
              <span className="px-2 py-0.5 text-[10px] font-bold border border-borderCustom rounded bg-gray-50 text-black shadow-sm font-sans select-none"> Pay</span>
            </div>

          </div>

        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-3 gap-6 bg-white border border-borderCustom rounded-lg p-5 mt-6 shadow-sm select-none">
          <div className="flex gap-3 items-start">
            <span className="text-2xl mt-0.5 bg-gray-50 p-2 rounded-full border border-borderCustom">🔒</span>
            <div>
              <h4 className="text-body font-bold text-textPrimary leading-snug">Secure payment</h4>
              <p className="text-textSecondary text-[12px] mt-0.5 leading-normal">Have you ever finally just</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="text-2xl mt-0.5 bg-gray-50 p-2 rounded-full border border-borderCustom">💬</span>
            <div>
              <h4 className="text-body font-bold text-textPrimary leading-snug">Customer support</h4>
              <p className="text-textSecondary text-[12px] mt-0.5 leading-normal">Have you ever finally just</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="text-2xl mt-0.5 bg-gray-50 p-2 rounded-full border border-borderCustom">🚚</span>
            <div>
              <h4 className="text-body font-bold text-textPrimary leading-snug">Free delivery</h4>
              <p className="text-textSecondary text-[12px] mt-0.5 leading-normal">Have you ever finally just</p>
            </div>
          </div>
        </div>

        {/* Saved for Later Section */}
        {savedItems.length > 0 && (
          <div className="mt-10">
            <h2 className="text-subtitle font-bold text-textPrimary mb-4">
              Saved for later
            </h2>
            <div className="grid grid-cols-4 gap-4">
              {savedItems.map((item) => (
                <div key={item.id} className="bg-white border border-borderCustom rounded-lg p-4 shadow-card hover:shadow-md transition-all flex flex-col justify-between group">
                  <div>
                    <div className="w-full h-[160px] bg-white rounded flex items-center justify-center p-2 mb-3 overflow-hidden border border-gray-50 select-none">
                      <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="text-subtitle font-bold text-textPrimary mb-1 select-none">
                      ${parseFloat(item.price).toFixed(2)}
                    </div>
                    <h3 className="text-[12px] text-textSecondary leading-snug line-clamp-2 h-[34px] overflow-hidden mb-4">
                      {item.name}
                    </h3>
                  </div>
                  <button
                    onClick={() => moveToCart(item.id)}
                    className="w-full border border-primary text-primary hover:bg-primary hover:text-white transition-all py-2 text-body-sm font-semibold rounded focus:outline-none"
                  >
                    Move to cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Promo Banner */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white rounded-lg px-6 py-6 lg:py-8 mt-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow select-none font-sans">
          <div>
            <h3 className="text-subtitle lg:text-[20px] font-bold">Super discount on more than 100 USD</h3>
            <p className="text-blue-100 text-body-sm mt-1 font-medium font-sans">Have you ever seen such bargains? Discover our premium collections now.</p>
          </div>
          <button
            onClick={() => navigate('/products')}
            className="bg-[#FA8C16] hover:bg-orange-600 text-white font-bold text-body-sm px-6 py-2.5 rounded shadow transition-all flex-shrink-0 cursor-pointer focus:outline-none"
          >
            Shop now
          </button>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 2. MOBILE LAYOUT (screen size below md) */}
      {/* ========================================================================= */}
      <div className="md:hidden flex flex-col min-h-screen bg-gray-50 font-sans pb-[80px]">
        
        {/* Mobile Header */}
        <div className="flex items-center gap-3 bg-white px-4 py-3 border-b border-borderCustom shadow-sm select-none">
          <button
            onClick={() => navigate(-1)}
            className="text-textPrimary text-lg font-bold hover:scale-105 active:scale-95 transition-transform p-1"
          >
            ←
          </button>
          <span className="text-[16px] font-bold text-textPrimary">Shopping cart</span>
        </div>

        {/* Mobile Items List */}
        <div className="bg-white px-4 divide-y divide-borderCustom">
          {cartItems.map((item) => (
            <div key={item.id} className="py-4 relative flex flex-col gap-3">
              
              {/* Row 1: Image, Details, Menu trigger */}
              <div className="flex gap-3 items-start">
                
                {/* Image */}
                <div className="w-[60px] h-[60px] bg-white border border-borderCustom rounded flex items-center justify-center p-1 shrink-0">
                  <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                </div>
                
                {/* Info details */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-[13px] font-semibold text-textPrimary leading-snug line-clamp-2 pr-5">
                    {item.name}
                  </h4>
                  <div className="text-[11px] text-textSecondary mt-0.5 space-y-0.5">
                    <p>Size: {item.selectedSize || 'medium'}, Color: {item.selectedColor || 'blue'}</p>
                    <p>Seller: {item.seller || 'Artel Market'}</p>
                  </div>
                </div>

                {/* Vertical menu icon (⋮) */}
                <div className="relative">
                  <button
                    onClick={() => setActiveMenuId(activeMenuId === item.id ? null : item.id)}
                    className="p-1 hover:bg-gray-100 rounded text-textSecondary focus:outline-none text-lg leading-none"
                  >
                    ⋮
                  </button>

                  {/* Context Actions Dropdown */}
                  {activeMenuId === item.id && (
                    <div className="absolute right-0 mt-1 bg-white border border-borderCustom shadow-lg rounded-md py-1 w-[130px] z-20 text-left animate-fadeIn">
                      <button
                        onClick={() => {
                          saveForLater(item);
                          setActiveMenuId(null);
                        }}
                        className="w-full px-3 py-1.5 text-[12px] text-primary hover:bg-gray-50 text-left font-medium"
                      >
                        Save for later
                      </button>
                      <button
                        onClick={() => {
                          removeFromCart(item.id);
                          setActiveMenuId(null);
                        }}
                        className="w-full px-3 py-1.5 text-[12px] text-danger hover:bg-gray-50 text-left font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>

              </div>

              {/* Row 2: Quantity Control and Price */}
              <div className="flex items-center justify-between">
                
                {/* Quantity Control (- [qty] +) */}
                <div className="flex items-center border border-borderCustom rounded bg-white">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 flex items-center justify-center text-textSecondary font-bold hover:bg-gray-50 active:bg-gray-100 transition-colors focus:outline-none"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-[12px] font-semibold select-none border-x border-borderCustom leading-8">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-textSecondary font-bold hover:bg-gray-50 active:bg-gray-100 transition-colors focus:outline-none"
                  >
                    +
                  </button>
                </div>

                {/* Price */}
                <span className="text-[13px] font-bold text-textPrimary">
                  ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                </span>

              </div>

            </div>
          ))}
        </div>

        {/* Mobile Summary Section (gray bg) */}
        <div className="bg-gray-50 p-4 border-t border-borderCustom space-y-4">
          <div className="bg-white border border-borderCustom rounded-lg p-3 space-y-2.5">
            <div className="flex justify-between items-center text-body-sm text-textSecondary">
              <span>Items ({cartCount}):</span>
              <span className="text-textPrimary font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between items-center text-body-sm text-textSecondary">
                <span>Discount:</span>
                <span className="text-danger font-semibold">- ${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between items-center text-body-sm text-textSecondary">
              <span>Shipping:</span>
              <span className="text-textPrimary font-semibold">${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-body-sm text-textSecondary">
              <span>Tax:</span>
              <span className="text-textPrimary font-semibold">${tax.toFixed(2)}</span>
            </div>
            
            <hr className="border-borderCustom my-2" />
            
            <div className="flex justify-between items-center text-body font-bold">
              <span className="text-textPrimary">Total:</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
          
          {/* Mobile coupon section */}
          <div className="bg-white border border-borderCustom rounded-lg p-3">
            <h4 className="text-body-sm font-bold text-textPrimary mb-2">Apply Coupon</h4>
            <form onSubmit={handleApplyCoupon} className="flex h-[36px] rounded overflow-hidden">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                className="flex-1 px-3 py-1 text-body-sm border border-r-0 border-borderCustom rounded-l focus:outline-none placeholder-textMuted bg-white text-textPrimary"
              />
              <LoadingButton
                type="submit"
                loading={couponLoading}
                className="px-4 py-1 text-body-sm font-bold text-primary border border-borderCustom rounded-r bg-white active:bg-gray-100 transition-colors focus:outline-none"
              >
                Apply
              </LoadingButton>
            </form>
            {couponError && <p className="text-xs text-danger mt-1">⚠️ {couponError}</p>}
            {couponSuccess && <p className="text-xs text-success mt-1">✓ {couponSuccess}</p>}
            {couponCode && (
              <div className="flex items-center justify-between bg-green-50 border border-green-200 text-green-700 text-[11px] font-bold rounded px-2.5 py-1 mt-2">
                <span>Applied: <strong>{couponCode}</strong> (-${discount.toFixed(2)})</span>
                <button onClick={handleRemoveCouponClick} className="text-danger hover:text-red-700 font-bold">✕</button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Saved for Later Section */}
        {savedItems.length > 0 && (
          <div className="bg-white p-4 border-t border-borderCustom mt-3">
            <h3 className="text-body font-bold text-textPrimary mb-3">Saved for later</h3>
            <div className="flex flex-col gap-3">
              {savedItems.map((item) => (
                <div key={item.id} className="border border-borderCustom rounded-lg p-3 bg-white shadow-sm flex flex-col gap-3">
                  <div className="flex gap-3 items-center">
                    <div className="w-[60px] h-[60px] bg-white border border-borderCustom rounded flex items-center justify-center p-1 shrink-0">
                      <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-[12px] font-bold text-textPrimary leading-snug truncate">{item.name}</h4>
                      <p className="text-[12px] font-bold text-primary mt-1">${parseFloat(item.price).toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => moveToCart(item.id)}
                      className="flex-1 border border-primary text-primary active:bg-primary/5 transition-colors py-2 text-[12px] font-semibold rounded focus:outline-none"
                    >
                      Move to cart
                    </button>
                    <button
                      onClick={() => removeFromSaved(item.id)}
                      className="border border-danger text-danger active:bg-danger/5 transition-colors px-3 py-2 text-[12px] font-semibold rounded focus:outline-none"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Mobile Sticky/Fixed Bottom Checkout Button */}
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-[#52C41A] border-t border-borderCustom shadow-lg">
          <LoadingButton
            onClick={handleCheckout}
            loading={checkoutLoading}
            className="w-full text-white font-bold select-none cursor-pointer focus:outline-none text-[16px] hover:bg-[#45a616] active:bg-[#45a616] transition-colors"
            style={{ height: '52px' }}
          >
            Checkout ({cartCount} items)
          </LoadingButton>
        </div>

      </div>

    </div>
  );
};

export default CartPage;

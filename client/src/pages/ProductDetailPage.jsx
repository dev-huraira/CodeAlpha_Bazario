import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { dummyProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import useProduct from '../hooks/useProduct';
import useProducts from '../hooks/useProducts';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { saveForLater, addToCart, savedItems } = useCart();

  // Fetch product from API
  const { product, loading, error } = useProduct(id);

  // States
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('Description');
  const [selectedImage, setSelectedImage] = useState('');
  const [notification, setNotification] = useState('');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);


  // Generate variation thumbnails from product images array or fallback
  const thumbnails = useMemo(() => {
    if (!product) return [];
    if (product.images && product.images.length > 0) {
      return product.images;
    }
    return [product.image];
  }, [product]);

  // Set default main image when product changes
  useEffect(() => {
    if (product) {
      setSelectedImage(product.images?.[0] || product.image);
      setQuantity(1);
    }
  }, [product]);

  // Price Tiers calculations based on quantity
  // Tier 1: 1 - 99 pcs (Default price)
  // Tier 2: 100 - 699 pcs (10% off)
  // Tier 3: 700+ pcs (20% off)
  const tierPrices = useMemo(() => {
    if (!product) return { tier1: 0, tier2: 0, tier3: 0 };
    return {
      tier1: product.price,
      tier2: product.price * 0.9,
      tier3: product.price * 0.8,
    };
  }, [product]);

  const activeTier = useMemo(() => {
    if (quantity < 50) return 0; // Not in standard tier but we can highlight tier1 by default or if qty < 100
    if (quantity >= 50 && quantity < 100) return 1; // 50-100 pcs
    if (quantity >= 100 && quantity < 700) return 2; // 100-700 pcs
    return 3; // 700+ pcs
  }, [quantity]);

  // Determine current unit price based on qty selected
  const currentUnitPrice = useMemo(() => {
    if (!product) return 0;
    if (quantity < 100) return tierPrices.tier1;
    if (quantity >= 100 && quantity < 700) return tierPrices.tier2;
    return tierPrices.tier3;
  }, [quantity, tierPrices, product]);



  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleQuantityChange = (e) => {
    const val = parseInt(e.target.value);
    if (isNaN(val) || val < 1) {
      setQuantity(1);
    } else if (val > product.stock) {
      setQuantity(product.stock);
    } else {
      setQuantity(val);
    }
  };

  const handleSendInquiry = () => {
    alert('Login to send inquiry');
  };

  const handleSaveForLater = (e) => {
    e.preventDefault();
    saveForLater(product);
    showNotification('Product saved to saved items list!');
  };

  const handleAddToCart = () => {
    addToCart({ ...product, price: currentUnitPrice }, quantity);
    showNotification(`Successfully added ${quantity} item(s) to cart!`);
  };

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification('');
    }, 3500);
  };

  // Star rendering helper
  const renderStars = (ratingVal) => {
    const stars = [];
    const floor = Math.floor(ratingVal || 0);
    const hasHalf = ratingVal % 1 !== 0;
    for (let i = 1; i <= 5; i++) {
      if (i <= floor) {
        stars.push(<span key={i} className="text-[#FAAD14]">★</span>);
      } else if (i === floor + 1 && hasHalf) {
        stars.push(
          <span key={i} className="text-[#FAAD14] relative inline-block select-none">
            <span className="absolute overflow-hidden w-1/2 left-0 top-0">★</span>
            <span className="text-gray-200">★</span>
          </span>
        );
      } else {
        stars.push(<span key={i} className="text-gray-200">★</span>);
      }
    }
    return stars;
  };

  // Find related products (same category)
  const {
    products: relatedProducts,
    loading: loadingRelated,
    error: errorRelated
  } = useProducts({ category: product?.category, limit: 6 });

  // Exclude current product and use fallback logic if empty
  const finalRelated = useMemo(() => {
    if (!product) return [];
    return (relatedProducts || []).filter(
      (p) => p.id !== product.id && p._id !== product._id
    );
  }, [relatedProducts, product]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <LoadingSpinner size="lg" message="Loading product details..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-white border border-borderCustom rounded-xl shadow-card p-12 text-center font-sans">
        <div className="w-20 h-20 rounded-full bg-danger/10 flex items-center justify-center text-danger text-4xl mb-6">
          ⚠️
        </div>
        <h1 className="text-page font-bold text-textPrimary mb-2">
          {error ? 'Error Loading Product' : 'Product Not Found'}
        </h1>
        <p className="text-textSecondary text-body mb-6">
          {error || 'The product you are looking for does not exist or has been removed.'}
        </p>
        <button
          onClick={() => navigate('/products')}
          className="bg-primary hover:bg-primaryHover text-white text-body-sm font-semibold px-5 py-2.5 rounded-md transition-all shadow-sm"
        >
          Back to Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans relative">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#1A1A1A] text-white px-5 py-3 rounded-lg shadow-2xl flex items-center gap-2 border border-white/10 animate-slideUp font-medium text-body-sm">
          <span className="text-success text-lg">✓</span>
          <span>{notification}</span>
        </div>
      )}

      {/* 1. Breadcrumbs */}
      <div className="flex items-center gap-2 text-[13px] text-textSecondary mb-5 select-none flex-wrap font-sans">
        <span className="hover:text-primary cursor-pointer transition-colors" onClick={() => navigate('/')}>Home</span>
        <span className="text-textMuted text-[10px]">&gt;</span>
        <span className="hover:text-primary cursor-pointer transition-colors" onClick={() => navigate(`/products?category=${product.category}`)}>{product.category}</span>
        <span className="text-textMuted text-[10px]">&gt;</span>
        <span className="hover:text-primary cursor-pointer transition-colors" onClick={() => navigate(`/products?category=${product.category}`)}>{product.subcategory || "Men's wear"}</span>
        <span className="text-textMuted text-[10px]">&gt;</span>
        <span className="text-textPrimary font-medium truncate max-w-[200px]">{product.name}</span>
      </div>

      {/* 2. Main Detail Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start bg-white border border-borderCustom rounded-xl p-4 lg:p-6 shadow-sm mb-6">
        
        {/* Left Column (40% width / 5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="relative">
            {/* In Stock Badge */}
            <span className="absolute top-3 left-3 bg-[#E8FFE8] text-[#52C41A] border border-[#52C41A]/30 text-body-sm font-semibold px-2.5 py-1 rounded flex items-center gap-1 shadow-sm select-none z-10">
              <span>In stock</span>
              <span>✓</span>
            </span>

            {/* Main Product Image */}
            <div 
              onClick={() => setIsLightboxOpen(true)}
              className="w-full aspect-square border border-borderCustom rounded-lg bg-gray-50 flex items-center justify-center p-6 overflow-hidden select-none shadow-sm cursor-zoom-in"
            >
              <img
                src={selectedImage || product.images?.[0] || product.image}
                alt={product.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain transition-all duration-300 hover:scale-150 opacity-0"
                onLoad={(e) => e.target.classList.remove('opacity-0')}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                }}
              />
            </div>
          </div>

          {/* Thumbnail Row */}
          {thumbnails.length > 1 && (
            <div className="grid grid-cols-6 gap-2 select-none">
              {thumbnails.map((thumb, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(thumb)}
                  className={`aspect-square border rounded-md overflow-hidden bg-gray-50 p-1 hover:border-primary transition-all flex items-center justify-center ${
                    selectedImage === thumb ? 'border-primary ring-2 ring-primary/10 shadow-sm' : 'border-borderCustom'
                  }`}
                >
                  <img 
                    src={thumb} 
                    alt={`variant-${idx}`} 
                    loading="lazy"
                    className="max-h-full max-w-full object-contain opacity-0 transition-opacity duration-300"
                    onLoad={(e) => e.target.classList.remove('opacity-0')}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column (60% width / 7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          
          {/* Title and Rating Row */}
          <div>
            <h1 className="text-[20px] font-bold text-textPrimary leading-snug tracking-tight">
              {product.name}
            </h1>
            
            {/* Rating details */}
            <div className="flex flex-wrap items-center gap-2 mt-2 text-body-sm text-textSecondary select-none">
              <div className="flex text-lg leading-none">{renderStars(product.rating)}</div>
              <span className="text-rating font-bold">{product.rating * 2} score</span>
              <span className="text-textMuted">•</span>
              
              {/* Chat icon + Reviews */}
              <div className="flex items-center gap-1.5 text-textSecondary hover:text-primary cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-textMuted">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                </svg>
                <span>{product.reviewCount || 32} reviews</span>
              </div>
              <span className="text-textMuted">•</span>

              {/* Shopping bag icon + Sold */}
              <div className="flex items-center gap-1.5 text-textSecondary">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-textMuted">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
                <span>{product.orders || 154} sold</span>
              </div>
            </div>
          </div>

          {/* Price Tiers Table */}
          <div className="border border-borderCustom rounded-lg overflow-hidden select-none">
            <div className="grid grid-cols-3 divide-x divide-borderCustom text-center bg-gray-50 border-b border-borderCustom py-2 text-body-sm font-semibold text-textSecondary">
              <div>50-100 pcs</div>
              <div>100-700 pcs</div>
              <div>700+ pcs</div>
            </div>
            <div className="grid grid-cols-3 divide-x divide-borderCustom text-center text-subtitle font-bold text-textPrimary py-3.5 bg-white">
              
              {/* Tier 1 Box */}
              <div className={`transition-all py-1 ${activeTier === 1 || activeTier === 0 ? 'bg-[#FFF8E8] text-accent' : 'bg-white'}`}>
                ${tierPrices.tier1.toFixed(2)}
              </div>
              
              {/* Tier 2 Box */}
              <div className={`transition-all py-1 ${activeTier === 2 ? 'bg-[#FFF8E8] text-accent' : 'bg-white'}`}>
                ${tierPrices.tier2.toFixed(2)}
              </div>
              
              {/* Tier 3 Box */}
              <div className={`transition-all py-1 ${activeTier === 3 ? 'bg-[#FFF8E8] text-accent' : 'bg-white'}`}>
                ${tierPrices.tier3.toFixed(2)}
              </div>

            </div>
          </div>

          {/* Specs Table */}
          <div className="text-body-sm mt-1">
            <div className="border-t border-borderCustom">
              <div className="flex border-b border-borderCustom py-2">
                <span className="w-1/3 text-textMuted font-normal">Price:</span>
                <span className="w-2/3 text-textPrimary font-semibold">Negotiable</span>
              </div>
              <div className="flex border-b border-borderCustom py-2">
                <span className="w-1/3 text-textMuted font-normal">Type:</span>
                <span className="w-2/3 text-textPrimary font-semibold">{product.subcategory || "Classic electronics"}</span>
              </div>
              <div className="flex border-b border-borderCustom py-2">
                <span className="w-1/3 text-textMuted font-normal">Material:</span>
                <span className="w-2/3 text-textPrimary font-semibold">Plastic and metallic material</span>
              </div>
              <div className="flex border-b border-borderCustom py-2">
                <span className="w-1/3 text-textMuted font-normal">Design:</span>
                <span className="w-2/3 text-textPrimary font-semibold">Modern nice</span>
              </div>
              <div className="flex border-b border-borderCustom py-2">
                <span className="w-1/3 text-textMuted font-normal">Customization:</span>
                <span className="w-2/3 text-textPrimary font-semibold">Customized logo and design</span>
              </div>
              <div className="flex border-b border-borderCustom py-2">
                <span className="w-1/3 text-textMuted font-normal">Protection:</span>
                <span className="w-2/3 text-textPrimary font-semibold">Refund Policy</span>
              </div>
              <div className="flex border-b border-borderCustom py-2">
                <span className="w-1/3 text-textMuted font-normal">Warranty:</span>
                <span className="w-2/3 text-textPrimary font-semibold">2 years full warranty</span>
              </div>
            </div>
          </div>

          {/* Quantity Selector & Add to Cart Controls */}
          <div className="flex flex-wrap items-center gap-4 border-t border-borderCustom pt-5 mt-1 select-none">
            {/* Quantity Selector */}
            <div className="flex items-center">
              <span className="text-body-sm text-textSecondary mr-3 font-semibold">Quantity:</span>
              <div className="flex items-center border border-borderCustom rounded bg-white">
                <button
                  onClick={handleDecrement}
                  disabled={quantity <= 1}
                  className="px-3 py-1.5 text-textSecondary font-bold hover:bg-gray-50 active:bg-gray-100 transition-colors disabled:opacity-40 focus:outline-none"
                >
                  −
                </button>
                <input
                  type="text"
                  value={quantity}
                  onChange={handleQuantityChange}
                  className="w-12 text-center text-body-sm font-semibold border-x border-borderCustom py-1 focus:outline-none"
                />
                <button
                  onClick={handleIncrement}
                  disabled={quantity >= product.stock}
                  className="px-3 py-1.5 text-textSecondary font-bold hover:bg-gray-50 active:bg-gray-100 transition-colors disabled:opacity-40 focus:outline-none"
                >
                  +
                </button>
              </div>
              <span className="text-[12px] text-textMuted ml-3 font-semibold">
                ({product.stock} items left in stock)
              </span>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary hover:bg-primaryHover text-white font-semibold py-2 px-5 rounded-md transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer focus:outline-none min-w-[150px]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
              </svg>
              Add to cart
            </button>
          </div>

        </div>

      </div>

      {/* 3. Supplier Card Sidebar (German, Guanjoi Trading) + Tabs Section Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left 9-columns: Tabs Section */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* Tab component */}
          <div className="bg-white border border-borderCustom rounded-lg overflow-hidden shadow-sm">
            {/* Tab Bar */}
            <div className="flex border-b border-borderCustom bg-gray-50 select-none overflow-x-auto scrollbar-none font-sans font-semibold text-body-sm text-textSecondary">
              {['Description', 'Reviews', 'Shipping', 'About seller'].map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 border-b-2 font-bold transition-all hover:text-primary whitespace-nowrap focus:outline-none ${
                      isActive
                        ? 'border-primary text-primary bg-white'
                        : 'border-transparent text-textSecondary'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Tab Content Box */}
            <div className="p-5 lg:p-6 font-sans">
              
              {activeTab === 'Description' && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Paragraph info */}
                  <div className="text-textSecondary text-body leading-relaxed space-y-3">
                    <p>
                      Introduce a premium user experience with this high-grade commercial product. Engineered to perfection using top quality materials, this is ideal for heavy-duty consumer applications.
                    </p>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                    </p>
                  </div>

                  {/* Inner Specs Table */}
                  <div className="border border-borderCustom rounded-lg overflow-hidden">
                    <table className="w-full text-body-sm text-left border-collapse">
                      <tbody>
                        <tr className="border-b border-borderCustom bg-gray-50/50">
                          <td className="px-4 py-2.5 font-semibold text-textSecondary w-1/3 border-r border-borderCustom">Model</td>
                          <td className="px-4 py-2.5 text-textPrimary">MT-23948</td>
                        </tr>
                        <tr className="border-b border-borderCustom">
                          <td className="px-4 py-2.5 font-semibold text-textSecondary w-1/3 border-r border-borderCustom">Style</td>
                          <td className="px-4 py-2.5 text-textPrimary">Modern / Casual / Professional</td>
                        </tr>
                        <tr className="border-b border-borderCustom bg-gray-50/50">
                          <td className="px-4 py-2.5 font-semibold text-textSecondary w-1/3 border-r border-borderCustom">Certificate</td>
                          <td className="px-4 py-2.5 text-textPrimary">CE / ISO9001 / FCC Certified</td>
                        </tr>
                        <tr className="border-b border-borderCustom">
                          <td className="px-4 py-2.5 font-semibold text-textSecondary w-1/3 border-r border-borderCustom">Size</td>
                          <td className="px-4 py-2.5 text-textPrimary">Standard / Customizable size and colors</td>
                        </tr>
                        <tr className="bg-white">
                          <td className="px-4 py-2.5 font-semibold text-textSecondary w-1/3 border-r border-borderCustom">Memory</td>
                          <td className="px-4 py-2.5 text-textPrimary">High Capacity / Multi-channel speed support</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Feature Checkmarks (4 items) */}
                  <div className="space-y-2 select-none">
                    <h4 className="text-body font-bold text-textPrimary">Key Features</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-body-sm text-textSecondary font-semibold">
                      <div className="flex items-center gap-2 text-success">
                        <span>✓</span>
                        <span className="text-textSecondary">Premium grade materials for durability</span>
                      </div>
                      <div className="flex items-center gap-2 text-success">
                        <span>✓</span>
                        <span className="text-textSecondary">Eco-friendly production process & design</span>
                      </div>
                      <div className="flex items-center gap-2 text-success">
                        <span>✓</span>
                        <span className="text-textSecondary">Ergonomic design optimized for daily use</span>
                      </div>
                      <div className="flex items-center gap-2 text-success">
                        <span>✓</span>
                        <span className="text-textSecondary">Fully compliant with international standards</span>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {activeTab === 'Reviews' && (
                <div className="space-y-6 animate-fadeIn">
                  <h4 className="text-body font-bold text-textPrimary">Customer Reviews ({product.reviewCount || 32})</h4>
                  
                  <div className="space-y-4 divide-y divide-borderCustom">
                    {[
                      { name: 'John Doe', rating: 5, date: 'May 12, 2026', comment: 'Absolutely outstanding quality! Exceeded my expectations. The shipping was incredibly fast and customer service responded quickly.' },
                      { name: 'Sarah Miller', rating: 4, date: 'April 28, 2026', comment: 'Very good product, matches description perfectly. The metal frame is robust and color variations look very nice in person.' },
                      { name: 'David Schmidt', rating: 5, date: 'March 15, 2026', comment: 'Highly recommended supplier! Product works flawlessly, packaging was highly secure. Will order again in bulk.' },
                    ].map((rev, idx) => (
                      <div key={idx} className={`pt-4 ${idx === 0 ? 'pt-0' : ''}`}>
                        <div className="flex items-center justify-between">
                           <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-body-sm uppercase">
                              {rev.name.charAt(0)}
                            </div>
                            <div>
                              <h5 className="text-body-sm font-bold text-textPrimary">{rev.name}</h5>
                              <div className="flex leading-none mt-0.5">{renderStars(rev.rating)}</div>
                            </div>
                          </div>
                          <span className="text-textMuted text-[12px]">{rev.date}</span>
                        </div>
                        <p className="text-textSecondary text-body-sm mt-2.5 leading-relaxed">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Shipping' && (
                <div className="space-y-4 animate-fadeIn text-textSecondary text-body-sm leading-relaxed">
                  <h4 className="text-body font-bold text-textPrimary">Shipping & Delivery Information</h4>
                  <p>We provide worldwide shipping. Orders are dispatched from Germany, Berlin within 1-3 business days. Delivery times vary depending on the destination, carrier options selected, and custom processing times.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div className="border border-borderCustom rounded-lg p-3 text-center bg-gray-50/50">
                      <span className="text-2xl">⚡</span>
                      <h5 className="font-bold text-textPrimary text-body-sm mt-1">Express Shipping</h5>
                      <p className="text-textMuted text-[12px] mt-0.5">3-5 Business Days</p>
                    </div>
                    <div className="border border-borderCustom rounded-lg p-3 text-center bg-gray-50/50">
                      <span className="text-2xl">🌐</span>
                      <h5 className="font-bold text-textPrimary text-body-sm mt-1">Standard Shipping</h5>
                      <p className="text-textMuted text-[12px] mt-0.5">10-15 Business Days</p>
                    </div>
                    <div className="border border-borderCustom rounded-lg p-3 text-center bg-gray-50/50">
                      <span className="text-2xl">📦</span>
                      <h5 className="font-bold text-textPrimary text-body-sm mt-1">Cargo Bulk Logistics</h5>
                      <p className="text-textMuted text-[12px] mt-0.5">Custom Quotes & Timelines</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'About seller' && (
                <div className="space-y-4 animate-fadeIn text-textSecondary text-body-sm leading-relaxed">
                  <h4 className="text-body font-bold text-textPrimary">About Guanjoi Trading LLC</h4>
                  <p>Guanjoi Trading LLC is a globally integrated manufacturer and supplier of top-tier consumer products and technical hardware. Operating out of Berlin, Germany, they have maintained verified seller status since 2018.</p>
                  
                  <div className="border border-borderCustom rounded-lg p-4 bg-gray-50/30 flex flex-wrap gap-6 items-center">
                    <div>
                      <span className="text-[12px] text-textMuted block">Establishment Year</span>
                      <span className="font-bold text-textPrimary text-body">2018</span>
                    </div>
                    <div className="w-px h-8 bg-borderCustom hidden sm:block" />
                    <div>
                      <span className="text-[12px] text-textMuted block">Verified Badges</span>
                      <span className="font-bold text-success text-body">Verified Supplier, Verified Manufacturer</span>
                    </div>
                    <div className="w-px h-8 bg-borderCustom hidden sm:block" />
                    <div>
                      <span className="text-[12px] text-textMuted block">Transaction volume</span>
                      <span className="font-bold text-textPrimary text-body">Over $12M+ USD annually</span>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

        {/* Right 3-columns Sidebar Sticky Area (Supplier Widget + similar products) */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          
          {/* A. Supplier Widget Card */}
          <div className="bg-white border border-borderCustom rounded-lg p-4 shadow-sm font-sans flex flex-col gap-4">
            
            {/* Avatar & supplier title */}
            <div className="flex gap-3 items-center select-none">
              <div className="w-11 h-11 bg-teal-600 rounded-full flex items-center justify-center text-white text-lg font-bold">
                R
              </div>
              <div className="min-w-0">
                <span className="text-textMuted text-[12px] block">Supplier</span>
                <span className="text-textPrimary font-bold text-body-sm block truncate">Guanjoi Trading LLC</span>
              </div>
            </div>

            {/* Properties specs */}
            <div className="border-t border-borderCustom pt-3.5 space-y-2 text-body-sm text-textSecondary">
              <div className="flex items-center gap-2">
                <span className="text-base">🇩🇪</span>
                <span>Germany, Berlin</span>
              </div>
              <div className="flex items-center gap-2 text-success font-semibold">
                <span>✓</span>
                <span>Verified Seller</span>
              </div>
              <div className="flex items-center gap-2 text-textMuted">
                <span>🌐</span>
                <span>Worldwide shipping</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-2 border-t border-borderCustom pt-3.5 select-none">
              <button
                onClick={handleSendInquiry}
                className="w-full bg-primary hover:bg-primaryHover text-white text-body-sm font-bold py-2.5 rounded transition-colors text-center cursor-pointer shadow-sm focus:outline-none"
              >
                Send inquiry
              </button>
              
              <button
                onClick={() => navigate('/products')}
                className="w-full bg-white border border-borderCustom text-primary hover:bg-gray-50 text-body-sm font-semibold py-2.5 rounded transition-colors text-center cursor-pointer shadow-sm focus:outline-none"
              >
                Seller's profile
              </button>
              
              <button
                onClick={handleSaveForLater}
                className="w-full text-textSecondary hover:text-primary hover:underline text-body-sm font-semibold py-1 rounded transition-colors text-center cursor-pointer focus:outline-none"
              >
                ♡ Save for later
              </button>
            </div>

          </div>

          {/* B. Sticky Widget: "You may like" Section */}
          <div className="bg-white border border-borderCustom rounded-lg p-4 shadow-sm font-sans flex flex-col gap-4 sticky top-6">
            <h4 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-2.5">You may like</h4>
            
            <div className="flex flex-col gap-3">
              {dummyProducts.slice(5, 10).map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/products/${item.id}`)}
                  className="group flex gap-2.5 items-center cursor-pointer select-none"
                >
                  <div className="w-10 h-10 bg-gray-50 border border-borderCustom rounded flex items-center justify-center p-1 flex-shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      loading="lazy"
                      className="max-h-full max-w-full object-contain opacity-0 transition-opacity duration-300"
                      onLoad={(e) => e.target.classList.remove('opacity-0')}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                      }}
                    />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-[12px] text-textSecondary group-hover:text-primary transition-colors leading-tight line-clamp-2">
                      {item.name}
                    </h5>
                    <p className="text-[12px] font-bold text-textPrimary mt-0.5">${(item.price * 0.9).toFixed(2)} - ${item.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* 4. Related Products Row */}
      <div className="border-t border-borderCustom pt-8 mt-10">
        <h3 className="text-section font-bold text-textPrimary mb-4 font-sans select-none">Related products</h3>
        
        {/* Horizontal scroll slider */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 font-sans select-none min-h-[150px]">
          {loadingRelated ? (
            Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="aspect-square bg-gray-100 animate-pulse rounded-lg flex items-center justify-center border border-borderCustom" />
            ))
          ) : errorRelated ? (
            <div className="col-span-full py-6 text-center">
              <ErrorMessage message={errorRelated} />
            </div>
          ) : finalRelated.length === 0 ? (
            <div className="col-span-full py-6 text-center text-sm text-textSecondary">
              No related products found
            </div>
          ) : (
            finalRelated.map((item) => {
              const isSaved = savedItems.some((s) => s.id === item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => navigate(`/products/${item.id}`)}
                  className="group relative bg-white border border-borderCustom rounded-lg shadow-card p-2.5 cursor-pointer hover:shadow-md transition-all flex flex-col justify-between"
                >
                  {/* Wishlist Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isSaved) {
                        // Already saved -> remove
                        const index = savedItems.findIndex((s) => s.id === item.id);
                        if (index > -1) {
                          saveForLater(item.id);
                        }
                      } else {
                        saveForLater(item);
                      }
                    }}
                    className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white shadow-card flex items-center justify-center border border-borderCustom hover:scale-105 transition-transform"
                    aria-label="Wishlist"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill={isSaved ? '#FF4D4F' : 'none'}
                      stroke={isSaved ? '#FF4D4F' : '#999999'}
                      strokeWidth={2}
                      className="w-3.5 h-3.5 transition-colors duration-200"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                  </button>

                  <div>
                    <div className="w-full aspect-square bg-gray-50 rounded flex items-center justify-center p-1.5 mb-2 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        loading="lazy"
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-all duration-300 opacity-0" 
                        onLoad={(e) => e.target.classList.remove('opacity-0')}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                        }}
                      />
                    </div>
                    <h4 className="text-[12px] text-textSecondary leading-snug line-clamp-2 h-[34px] overflow-hidden group-hover:text-primary transition-colors">
                      {item.name}
                    </h4>
                  </div>

                  <p className="text-[13px] font-bold text-textPrimary mt-1">${(item.price * 0.9).toFixed(2)} - ${item.price.toFixed(2)}</p>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* 5. Promo Banner (Full-width blue banner) */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white rounded-lg px-6 py-6 lg:py-8 mt-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow select-none font-sans">
        <div>
          <h3 className="text-subtitle lg:text-[20px] font-bold">Super discount on more than 100 USD</h3>
          <p className="text-blue-100 text-body-sm mt-1 font-medium">Have you ever seen such bargains? Discover our premium collections now.</p>
        </div>
        <button
          onClick={() => navigate('/products')}
          className="bg-[#FA8C16] hover:bg-orange-600 text-white font-bold text-body-sm px-6 py-2.5 rounded shadow transition-all flex-shrink-0 cursor-pointer focus:outline-none"
        >
          Shop now
        </button>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 animate-fadeIn">
          {/* Close Button */}
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 text-white text-3xl font-bold font-mono focus:outline-none hover:text-gray-300 transition-colors z-50"
            aria-label="Close lightbox"
          >
            ✕
          </button>
          {/* Backdrop click */}
          <div
            onClick={() => setIsLightboxOpen(false)}
            className="absolute inset-0 cursor-zoom-out"
          />
          {/* Lightbox Image */}
          <img
            src={selectedImage || product.images?.[0] || product.image}
            alt={product.name}
            loading="lazy"
            className="max-h-[90vh] max-w-[90vw] object-contain z-10 animate-scaleIn rounded select-none opacity-0 transition-opacity duration-300"
            onLoad={(e) => e.target.classList.remove('opacity-0')}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
            }}
          />
        </div>
      )}

    </div>
  );
};

export default ProductDetailPage;

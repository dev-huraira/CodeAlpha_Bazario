import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { dummyProducts } from '../data/products';
import ProductCard from '../components/ProductCard';
import LoadingButton from '../components/LoadingButton';
import useProducts from '../hooks/useProducts';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';

const HomePage = () => {
  const navigate = useNavigate();

  // --- REAL DATA FETCHING ---
  const { 
    products: recommendedProducts, 
    loading: loadingRecommended, 
    error: errorRecommended,
    refetch: refetchRecommended
  } = useProducts({ limit: 10, sort: 'newest' });

  const {
    products: dealsProducts,
    loading: loadingDeals,
    error: errorDeals
  } = useProducts({ sort: 'price_asc', limit: 5 });

  // --- TIMER STATE (Section 2) ---
  // 4 days, 13 hours, 34 minutes, 56 seconds in seconds = 394496
  const [timeLeft, setTimeLeft] = useState(394496);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 394496; // Reset to keep UI alive
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(timeLeft / (3600 * 24));
  const hours = Math.floor((timeLeft % (3600 * 24)) / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const formatNum = (num) => String(num).padStart(2, '0');

  // --- RFQ FORM STATE (Section 5) ---
  const [rfqItem, setRfqItem] = useState('');
  const [rfqDetails, setRfqDetails] = useState('');
  const [rfqQty, setRfqQty] = useState('');
  const [rfqUnit, setRfqUnit] = useState('Pcs');
  const [rfqSubmitted, setRfqSubmitted] = useState(false);
  const [rfqLoading, setRfqLoading] = useState(false);

  const handleRfqSubmit = (e) => {
    e.preventDefault();
    if (!rfqItem.trim()) return;
    setRfqLoading(true);
    setTimeout(() => {
      setRfqLoading(false);
      setRfqSubmitted(true);
      setTimeout(() => {
        setRfqItem('');
        setRfqDetails('');
        setRfqQty('');
        setRfqUnit('Pcs');
        setRfqSubmitted(false);
      }, 4000);
    }, 800);
  };

  // --- NEWSLETTER STATE (Section 9) ---
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterLoading, setNewsletterLoading] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newsletterEmail.trim())) {
      alert('Please enter a valid email address.');
      return;
    }

    setNewsletterLoading(true);
    setTimeout(() => {
      setNewsletterLoading(false);
      setNewsletterSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail('');
        setNewsletterSubscribed(false);
      }, 4000);
    }, 800);
  };


  // --- CATEGORY SIDENAV CLICK (Section 1) ---
  const handleCategoryClick = (category) => {
    if (category === "More category >") {
      navigate('/products');
    } else {
      navigate(`/products?category=${encodeURIComponent(category)}`);
    }
  };

  // --- DUMMY DATA FOR GRIDS (Sections 3 & 4) ---
  const homeOutdoorProducts = [
    { name: "Soft chairs", price: "From USD 19", image: "https://images.unsplash.com/photo-1560184897-ad57012c0981?w=200&q=80" },
    { name: "Sofa & chair", price: "From USD 29", image: "https://images.unsplash.com/photo-1658946376017-63df61eec797?w=200&q=80" },
    { name: "Kitchen dishes", price: "From USD 10", image: "https://images.unsplash.com/photo-1514852451047-f8e1d1cd9b64?w=200&q=80" },
    { name: "Smart bulb", price: "From USD 15", image: "https://images.unsplash.com/photo-1590845947698-8924d7409b56?w=200&q=80" },
    { name: "Kitchen mixer", price: "From USD 39", image: "https://images.unsplash.com/photo-1693875161668-5c4ae0f2bf20?w=200&q=80" },
    { name: "Blenders", price: "From USD 25", image: "https://images.unsplash.com/photo-1585237672814-8f85a8118bf6?w=200&q=80" },
    { name: "Home appliance", price: "From USD 49", image: "https://images.unsplash.com/photo-1632923565835-6582b54f2105?w=200&q=80" },
    { name: "Coffee maker", price: "From USD 89", image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=200&q=80" }
  ];

  const electronicsProducts = [
    { name: "Smart watches", price: "From USD 19", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=200&q=80" },
    { name: "Cameras", price: "From USD 89", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200&q=80" },
    { name: "Headphones", price: "From USD 10", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80" },
    { name: "Wireless Mouse", price: "From USD 19", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=200&q=80" },
    { name: "Gaming set", price: "From USD 49", image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=200&q=80" },
    { name: "Laptops & PC", price: "From USD 299", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&q=80" },
    { name: "Smartphones", price: "From USD 149", image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=200&q=80" },
    { name: "Office Keyboard", price: "From USD 19", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&q=80" }
  ];

  // --- DUMMY DATA FOR SERVICES (Section 7) ---
  const extraServices = [
    {
      title: "Source from Industry Hubs",
      icon: "🔍",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80"
    },
    {
      title: "Customize Your Products",
      icon: "📋",
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400&q=80"
    },
    {
      title: "Fast, reliable shipping by ocean or air",
      icon: "✈️",
      image: "https://images.unsplash.com/photo-1766699623043-4a8d729fa645?w=400&q=80"
    },
    {
      title: "Product monitoring and inspection",
      icon: "🌐",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80"
    }
  ];

  // --- DUMMY DATA FOR REGIONS (Section 8) ---
  const suppliersRegion = [
    { flag: "🇦🇪", country: "Arabic Emirates", domain: "shopname.ae" },
    { flag: "🇦🇺", country: "Australia", domain: "shopname.com.au" },
    { flag: "🇺🇸", country: "United States", domain: "shopname.us" },
    { flag: "🇷🇺", country: "Russia", domain: "shopname.ru" },
    { flag: "🇮🇹", country: "Italy", domain: "shopname.it" },
    { flag: "🇩🇰", country: "Denmark", domain: "shopname.dk" },
    { flag: "🇫🇷", country: "France", domain: "shopname.fr" },
    { flag: "🇨🇳", country: "China", domain: "shopname.cn" },
    { flag: "🇬🇧", country: "Great Britain", domain: "shopname.co.uk" },
    { flag: "🇵🇰", country: "Pakistan", domain: "shopname.pk" }
  ];

  const displayRecommended = recommendedProducts.filter(
    (prod) => !dealsProducts.some((deal) => deal.id === prod.id)
  );

  return (
    <div className="bg-[#F5F5F5] w-full pb-12 overflow-x-hidden">
      
      {/* SECTION 1 — HERO BANNER (Full width wrapper, centered content) */}
      <section className="bg-white w-full border-b border-borderCustom">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-4 md:py-6">
          <div className="flex gap-4 h-auto md:h-[280px]">
            {/* LEFT SIDEBAR (Category list) */}
            <div className="w-[200px] shrink-0 bg-white border border-borderCustom rounded-lg flex flex-col justify-between hidden md:flex h-full py-2">
              <nav className="flex flex-col w-full">
                {[
                  { name: "Automobiles", active: true },
                  { name: "Clothes and wear" },
                  { name: "Home interiors" },
                  { name: "Computer and tech" },
                  { name: "Tools, equipments" },
                  { name: "Sports and outdoor" },
                  { name: "Animal and pets" },
                  { name: "Machinery tools" },
                  { name: "More category >" }
                ].map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleCategoryClick(item.name)}
                    className={`w-full text-left text-[13px] px-4 py-2 hover:bg-blue-50 transition-colors font-medium border-l-4 ${
                      item.active 
                        ? 'border-primary bg-blue-50 text-primary font-semibold' 
                        : 'border-transparent text-[#1A1A1A]'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </nav>
            </div>

            {/* CENTER BANNER (Latest trending) */}
            <div className="flex-1 bg-gradient-to-r from-[#E8F5F0] to-[#C8EDE5] rounded-lg p-6 md:p-8 flex flex-col justify-between min-h-[200px] md:h-full relative overflow-hidden shadow-sm">
              <div className="z-10">
                <span className="text-[14px] text-gray-500 font-semibold uppercase tracking-wider block">
                  Latest trending
                </span>
                <h2 className="text-[24px] md:text-[28px] font-black text-[#1A1A1A] mt-1 leading-tight max-w-[200px] md:max-w-xs">
                  Electronic items
                </h2>
                <button 
                  onClick={() => navigate('/products?category=electronics')}
                  className="bg-white border border-[#1A1A1A] text-[#1A1A1A] hover:bg-gray-50 text-xs md:text-sm font-semibold rounded-[4px] py-2 px-5 mt-4 transition-colors duration-200 shadow-sm"
                >
                  Learn more
                </button>
              </div>

              {/* Product Mockup Image overlay */}
              <div className="absolute right-2 bottom-0 w-[140px] sm:w-[220px] md:w-[260px] h-[130px] sm:h-[180px] md:h-[220px] flex items-end justify-center pointer-events-none select-none">
                <img 
                  src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80" 
                  alt="Products Collage"
                  className="object-contain max-h-full opacity-90 opacity-0 transition-opacity duration-300"
                  onLoad={(e) => e.target.classList.remove('opacity-0')}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                  }}
                />
              </div>
            </div>

            {/* RIGHT SIDEBAR (Hi user, join now) */}
            <div className="w-[150px] lg:w-[200px] shrink-0 flex flex-col gap-2 h-full hidden md:flex">
              {/* TOP CARD */}
              <div className="bg-[#EBF3FF] rounded-lg p-3 flex flex-col gap-2 flex-1 justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm">👤</div>
                  <p className="text-[13px] text-[#1A1A1A] font-medium leading-tight">
                    Hi, user<br />let's get started
                  </p>
                </div>
                <button
                  onClick={() => navigate('/register')}
                  className="bg-[#1677FF] hover:bg-primaryHover text-white text-[12px] font-semibold py-1.5 px-3 rounded-[4px] w-full text-center transition-colors shadow-sm"
                >
                  Join now
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="bg-white border border-borderCustom text-[#1677FF] hover:bg-blue-50 text-[12px] font-semibold py-1.5 px-3 rounded-[4px] w-full text-center transition-colors shadow-sm"
                >
                  Log In
                </button>
              </div>

              {/* MIDDLE CARD */}
              <div className="bg-[#FA8C16] text-white rounded-lg p-3 text-[12px] flex items-center justify-center font-semibold text-center hover:opacity-95 transition-opacity cursor-pointer h-[75px]" onClick={() => navigate('/products')}>
                Get US $10 off with a new supplier
              </div>

              {/* BOTTOM CARD */}
              <div className="bg-[#13C2C2] text-white rounded-lg p-3 text-[12px] flex items-center justify-center font-semibold text-center hover:opacity-95 transition-opacity cursor-pointer h-[75px]" onClick={() => navigate('/products')}>
                Send quotes with supplier preferences
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — DEALS AND OFFERS */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-1 mt-6">
        <div className="bg-white border border-borderCustom rounded-lg flex flex-col md:flex-row overflow-hidden shadow-card">
          {/* Header & Countdown Timer */}
          <div className="p-5 flex flex-row md:flex-col justify-between items-center md:items-start md:w-[250px] shrink-0 border-b md:border-b-0 md:border-r border-borderCustom bg-white">
            <div>
              <h3 className="text-[16px] font-bold text-[#1A1A1A]">Deals and offers</h3>
              <p className="text-[13px] text-gray-500 mt-0.5">Hygiene equipments</p>
            </div>
            
            {/* Timer boxes */}
            <div className="flex gap-2 mt-2 md:mt-6">
              {[
                { val: days, label: "Days" },
                { val: hours, label: "Hour" },
                { val: minutes, label: "Min" },
                { val: seconds, label: "Sec" }
              ].map((box, idx) => (
                <div key={idx} className="bg-[#1A1A1A] text-white rounded-[4px] py-1.5 px-2 min-w-[44px] text-center flex flex-col items-center">
                  <span className="text-[14px] font-bold leading-none">{formatNum(box.val)}</span>
                  <span className="text-[9px] text-gray-400 font-medium mt-0.5">{box.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Products lists (Horizontal scroll on mobile, grid on desktop) */}
          <div className="flex-1 flex overflow-x-auto md:grid md:grid-cols-5 divide-x divide-borderCustom scrollbar-none min-h-[150px]">
            {loadingDeals ? (
              <div className="col-span-5 flex justify-center items-center w-full"><LoadingSpinner size="md" /></div>
            ) : errorDeals ? (
              <div className="col-span-5 flex justify-center items-center w-full p-4 text-sm text-red-500">{errorDeals}</div>
            ) : dealsProducts.length === 0 ? (
              <div className="col-span-5 flex justify-center items-center w-full text-sm text-textSecondary">No deals available</div>
            ) : (
              dealsProducts.map((p) => {
                const discountPercent = p.originalPrice && p.originalPrice > p.price
                  ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
                  : 15;
                return (
                  <div
                    key={p.id}
                    onClick={() => navigate(`/products/${p.id}`)}
                    className="flex-1 min-w-[140px] md:min-w-0 bg-white p-4 flex flex-col items-center justify-between text-center cursor-pointer hover:bg-gray-50 transition-colors flex-shrink-0"
                  >
                    <div className="w-[80px] h-[80px] flex items-center justify-center bg-gray-50 rounded-md p-1.5 select-none">
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        className="max-h-full max-w-full object-contain opacity-0 transition-opacity duration-300" 
                        onLoad={(e) => e.target.classList.remove('opacity-0')}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                        }}
                      />
                    </div>
                    <div className="flex flex-col items-center mt-2 w-full">
                      <h4 className="text-[13px] text-textSecondary font-normal truncate max-w-[110px]">{p.name}</h4>
                      <span className="bg-[#FF4D4F] text-white text-[11px] font-bold px-2 py-0.5 rounded-full mt-2 inline-block">
                        -{discountPercent}%
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3 — HOME AND OUTDOOR */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-1 mt-6">
        <div className="bg-white border border-borderCustom rounded-lg flex flex-col md:flex-row overflow-hidden shadow-card">
          
          {/* Left Featured Block */}
          <div className="w-full md:w-[240px] shrink-0 bg-[#FA8C16] text-white p-5 flex flex-col justify-between relative overflow-hidden min-h-[140px] md:min-h-full">
            <div>
              <h3 className="text-[20px] font-bold leading-tight max-w-[150px]">Home and outdoor</h3>
              <Link 
                to="/products?category=home" 
                className="bg-white text-primary hover:text-primaryHover hover:bg-gray-50 transition-colors inline-block rounded-md text-xs font-semibold py-1.5 px-4 mt-3 shadow-sm"
              >
                Source now →
              </Link>
            </div>
            
            {/* Visual background placeholder/thumbnail inside banner */}
            <div className="absolute right-2 bottom-2 w-24 h-24 opacity-80 pointer-events-none hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1493663284031-b7e3aaa4d159?w=200&q=80" 
                alt="Home thumb" 
                className="object-contain opacity-0 transition-opacity duration-300" 
                onLoad={(e) => e.target.classList.remove('opacity-0')}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                }}
              />
            </div>
          </div>

          {/* Right Product Grid */}
          <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 divide-x divide-y divide-borderCustom">
            {homeOutdoorProducts.map((p, idx) => (
              <div 
                key={idx}
                onClick={() => navigate('/products?category=home')}
                className="p-4 flex justify-between bg-white hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex flex-col justify-between max-w-[100px]">
                  <h4 className="text-[13px] text-textPrimary font-semibold leading-tight line-clamp-2">{p.name}</h4>
                  <span className="text-[12px] text-textMuted font-medium">{p.price}</span>
                </div>
                <div className="w-[60px] h-[60px] flex items-center justify-center shrink-0 p-1">
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    className="max-h-full max-w-full object-contain opacity-0 transition-opacity duration-300" 
                    onLoad={(e) => e.target.classList.remove('opacity-0')}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 4 — CONSUMER ELECTRONICS */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-1 mt-6">
        <div className="bg-white border border-borderCustom rounded-lg flex flex-col md:flex-row overflow-hidden shadow-card">
          
          {/* Left Featured Block */}
          <div className="w-full md:w-[240px] shrink-0 bg-[#00A2AE] text-white p-5 flex flex-col justify-between relative overflow-hidden min-h-[140px] md:min-h-full">
            <div>
              <h3 className="text-[20px] font-bold leading-tight max-w-[150px]">Consumer electronics</h3>
              <Link 
                to="/products?category=electronics" 
                className="bg-white text-[#00A2AE] hover:text-[#008080] hover:bg-gray-50 transition-colors inline-block rounded-md text-xs font-semibold py-1.5 px-4 mt-3 shadow-sm"
              >
                Source now →
              </Link>
            </div>
            
            {/* Visual background placeholder/thumbnail inside banner */}
            <div className="absolute right-2 bottom-2 w-24 h-24 opacity-80 pointer-events-none hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1484704849700-f032a568e944?w=200&q=80" 
                alt="Electronics thumb" 
                className="object-contain opacity-0 transition-opacity duration-300" 
                onLoad={(e) => e.target.classList.remove('opacity-0')}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                }}
              />
            </div>
          </div>

          {/* Right Product Grid */}
          <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 divide-x divide-y divide-borderCustom">
            {electronicsProducts.map((p, idx) => (
              <div 
                key={idx}
                onClick={() => navigate('/products?category=electronics')}
                className="p-4 flex justify-between bg-white hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex flex-col justify-between max-w-[100px]">
                  <h4 className="text-[13px] text-textPrimary font-semibold leading-tight line-clamp-2">{p.name}</h4>
                  <span className="text-[12px] text-textMuted font-medium">{p.price}</span>
                </div>
                <div className="w-[60px] h-[60px] flex items-center justify-center shrink-0 p-1">
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    className="max-h-full max-w-full object-contain opacity-0 transition-opacity duration-300" 
                    onLoad={(e) => e.target.classList.remove('opacity-0')}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 5 — PROMO BANNER (Full width background) */}
      <section className="bg-gradient-to-r from-[#1677FF] to-[#0050B3] w-full mt-8 shadow-inner relative overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8 md:py-12 flex flex-col lg:flex-row justify-between items-center gap-8 relative z-10">
          {/* Left Text Column */}
          <div className="text-white max-w-lg text-center lg:text-left">
            <h2 className="text-[22px] md:text-[28px] font-black leading-tight">
              An easy way to send requests to all suppliers
            </h2>
            <p className="text-[14px] text-blue-100 font-medium mt-3 leading-relaxed">
              Send details about the item you need, get multiple quotes in minutes, and evaluate supplier preferences easily.
            </p>
          </div>

          {/* Right inquiry form */}
          <div className="bg-white rounded-lg p-5 w-full max-w-[480px] shadow-lg">
            <h3 className="text-[16px] font-bold text-textPrimary mb-4">Send quote to suppliers</h3>
            
            {rfqSubmitted ? (
              <div className="bg-[#E6F7FF] border border-[#91D5FF] text-primary p-4 rounded-md text-center py-8 font-medium animate-fadeIn">
                <span className="text-2xl block mb-2">🎉</span>
                Your inquiry has been sent successfully!<br />
                Suppliers will contact you shortly.
              </div>
            ) : (
              <form onSubmit={handleRfqSubmit} className="flex flex-col gap-3">
                {/* Item Name Input */}
                <input 
                  type="text" 
                  required
                  placeholder="What item do you need?"
                  value={rfqItem}
                  onChange={(e) => setRfqItem(e.target.value)}
                  className="w-full border border-borderCustom rounded-[4px] px-3.5 py-2 text-xs md:text-sm text-textPrimary placeholder-textMuted focus:border-primary focus:outline-none"
                />

                {/* Textarea details */}
                <textarea
                  placeholder="Type more details"
                  rows="3"
                  value={rfqDetails}
                  onChange={(e) => setRfqDetails(e.target.value)}
                  className="w-full border border-borderCustom rounded-[4px] px-3.5 py-2 text-xs md:text-sm text-textPrimary placeholder-textMuted focus:border-primary focus:outline-none resize-none"
                ></textarea>

                {/* Row inputs */}
                <div className="flex gap-3">
                  <input
                    type="number"
                    min="1"
                    placeholder="Quantity"
                    value={rfqQty}
                    onChange={(e) => setRfqQty(e.target.value)}
                    className="flex-1 border border-borderCustom rounded-[4px] px-3.5 py-2 text-xs md:text-sm text-textPrimary placeholder-textMuted focus:border-primary focus:outline-none"
                  />
                  <div className="relative">
                    <select
                      value={rfqUnit}
                      onChange={(e) => setRfqUnit(e.target.value)}
                      className="border border-borderCustom rounded-[4px] pl-3.5 pr-8 py-2 text-xs md:text-sm text-textPrimary bg-white focus:border-primary focus:outline-none appearance-none cursor-pointer h-full"
                    >
                      <option value="Pcs">Pcs</option>
                      <option value="Ltrs">Ltrs</option>
                      <option value="Kgs">Kgs</option>
                      <option value="Box">Box</option>
                    </select>
                    <span className="absolute right-3.5 top-3.5 pointer-events-none text-textMuted text-[9px]">▼</span>
                  </div>
                </div>

                {/* Submit button */}
                <LoadingButton
                  type="submit"
                  loading={rfqLoading}
                  className="w-full bg-[#1677FF] hover:bg-primaryHover text-white text-xs md:text-sm font-semibold py-2.5 rounded-[4px] transition-all shadow-md mt-2"
                >
                  Send inquiry
                </LoadingButton>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 6 — RECOMMENDED ITEMS */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-1 mt-8">
        <h3 className="text-[18px] font-bold text-textPrimary mb-4">Recommended items</h3>
        
        {/* Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {loadingRecommended ? (
            Array.from({ length: 10 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))
          ) : errorRecommended ? (
            <div className="col-span-full">
              <ErrorMessage message={errorRecommended} onRetry={refetchRecommended} />
            </div>
          ) : displayRecommended.length === 0 ? (
            <div className="col-span-full text-center py-10 text-textSecondary">No recommendations found</div>
          ) : (
            displayRecommended.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))
          )}
        </div>
      </section>

      {/* SECTION 7 — OUR EXTRA SERVICES */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-1 mt-8">
        <h3 className="text-[18px] font-bold text-textPrimary mb-4">Our extra services</h3>
        
        {/* Services Row (4 cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {extraServices.map((service, idx) => (
            <div 
              key={idx}
              className="bg-white border border-borderCustom rounded-lg overflow-hidden relative shadow-card hover:shadow-md transition-shadow cursor-pointer flex flex-col h-[150px] group"
              onClick={() => navigate('/products')}
            >
              {/* Photo background area */}
              <div className="h-[95px] w-full overflow-hidden relative bg-gray-100 select-none">
                <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors duration-300 z-10"></div>
                <img 
                  src={service.image} 
                  alt={service.title} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 opacity-0" 
                  onLoad={(e) => e.target.classList.remove('opacity-0')}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                  }}
                />
              </div>

              {/* Overlapping icon circle */}
              <div className="w-9 h-9 bg-[#EBF3FF] border-2 border-white rounded-full flex items-center justify-center absolute top-[75px] right-4 z-20 shadow-sm text-sm font-semibold select-none group-hover:scale-110 transition-transform">
                {service.icon}
              </div>

              {/* White footer text card */}
              <div className="flex-1 bg-white px-4 py-2.5 flex items-center">
                <h4 className="text-[13px] font-semibold text-[#1A1A1A] leading-snug pr-8 group-hover:text-primary transition-colors line-clamp-2">
                  {service.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 8 — SUPPLIERS BY REGION */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-1 mt-8">
        <h3 className="text-[18px] font-bold text-textPrimary mb-4">Suppliers by region</h3>
        
        {/* Flags and Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-4 gap-x-2">
          {suppliersRegion.map((region, idx) => (
            <div 
              key={idx}
              onClick={() => navigate('/products')}
              className="flex items-center gap-3 hover:opacity-85 transition-opacity cursor-pointer p-1.5 rounded hover:bg-white border border-transparent hover:border-borderCustom"
            >
              <span className="text-[24px] select-none leading-none">{region.flag}</span>
              <div className="leading-tight">
                <div className="text-[13px] font-semibold text-textPrimary">{region.country}</div>
                <div className="text-[12px] text-textMuted">{region.domain}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 9 — NEWSLETTER (Full width background) */}
      <section className="bg-[#EFF2F5] border-t border-b border-borderCustom py-12 px-4 text-center mt-10 w-full relative">
        <div className="max-w-lg mx-auto flex flex-col items-center">
          <h3 className="text-[18px] md:text-[20px] font-bold text-textPrimary">
            Subscribe on our newsletter
          </h3>
          <p className="text-[13px] text-textSecondary mt-1 leading-relaxed">
            Get daily news on upcoming offers from many suppliers all over the world
          </p>
          
          {newsletterSubscribed ? (
            <div className="mt-6 bg-green-50 border border-green-200 text-success font-medium py-3.5 px-6 rounded-lg text-sm w-full max-w-[400px] animate-fadeIn">
              Thanks for subscribing!
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row items-stretch justify-center gap-2 mt-6 w-full max-w-[420px]">
              <input
                type="email"
                required
                placeholder="Email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 bg-white border border-borderCustom rounded-[4px] px-4 py-2.5 text-xs md:text-sm text-textPrimary placeholder-textMuted focus:border-primary focus:outline-none"
              />
              <LoadingButton
                type="submit"
                loading={newsletterLoading}
                className="bg-[#1677FF] hover:bg-primaryHover text-white px-6 py-2.5 rounded-[4px] font-semibold text-xs md:text-sm transition-colors shadow-sm focus:outline-none whitespace-nowrap"
              >
                Subscribe
              </LoadingButton>
            </form>
          )}
        </div>
      </section>

    </div>
  );
};

export default HomePage;

import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { dummyProducts } from '../data/products';

const HotOffersPage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Timer state (e.g., 2 hours 14 mins 35 secs)
  const [timeLeft, setTimeLeft] = useState(8075); 

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 8075 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Filter products with discounts (originalPrice > price)
  const dealProducts = useMemo(() => {
    return dummyProducts.filter(p => p.originalPrice && p.originalPrice > p.price);
  }, []);

  // Filter based on selected category tab
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return dealProducts;
    return dealProducts.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
  }, [dealProducts, selectedCategory]);

  const categoriesList = ['All', 'Electronics', 'Smartphones', 'Computers', 'Fashion', 'Sports', 'Home', 'Beauty'];

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Page Header / Hero Banner */}
      <div className="bg-gradient-to-r from-[#FF4D4F] to-[#FF7875] rounded-xl p-6 md:p-8 text-white shadow-md relative overflow-hidden mb-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-2xl relative z-10">
          <span className="bg-white/20 text-white text-[12px] font-bold uppercase tracking-wider px-3 py-1 rounded-full select-none">
            Limited Time Sourcing Deals
          </span>
          <h1 className="text-page font-black text-2xl md:text-3xl leading-tight mt-3">
            Super Discounts & Hot Sourcing Deals
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed">
            Get the lowest prices directly from certified suppliers. High-volume discounts with secure cargo handling and quick dispatch.
          </p>
          
          {/* Countdown block */}
          <div className="flex items-center gap-3 mt-6">
            <span className="text-body-sm font-semibold select-none">Deals end in:</span>
            <span className="bg-white text-[#FF4D4F] font-mono font-bold text-subtitle px-4.5 py-1.5 rounded-lg shadow-sm">
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="bg-white border border-borderCustom rounded-xl p-2.5 shadow-sm flex items-center gap-1.5 overflow-x-auto scrollbar-none mb-6 select-none">
        {categoriesList.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 text-body-sm font-semibold rounded-lg transition-all whitespace-nowrap focus:outline-none ${
              selectedCategory === cat
                ? 'bg-[#E6F7FF] text-primary'
                : 'text-textSecondary hover:bg-gray-50 hover:text-textPrimary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Deals */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-borderCustom rounded-xl p-12 text-center shadow-sm">
          <span className="text-4xl block mb-2">🎁</span>
          <p className="text-textSecondary text-body font-medium">No active hot offers in this category right now.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredProducts.map((p) => {
            const discountPercent = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
            return (
              <div
                key={p.id}
                onClick={() => navigate(`/products/${p.id}`)}
                className="bg-white border border-borderCustom hover:border-primary rounded-xl overflow-hidden shadow-card hover:shadow-md transition-all cursor-pointer flex flex-col group relative"
              >
                {/* Sale Badge */}
                <span className="absolute top-2.5 left-2.5 bg-[#FF4D4F] text-white text-[11px] font-black px-2 py-0.5 rounded-md z-10 shadow-sm">
                  -{discountPercent}% OFF
                </span>

                {/* Image Area */}
                <div className="w-full aspect-square bg-gray-50 p-4 flex items-center justify-center overflow-hidden border-b border-borderCustom select-none relative">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-all duration-300 opacity-0"
                    onLoad={(e) => e.target.classList.remove('opacity-0')}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                    }}
                  />
                </div>

                {/* Details Area */}
                <div className="p-3.5 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[11px] text-textMuted font-bold uppercase tracking-wider block">
                      {p.brand}
                    </span>
                    <h4 className="text-[13px] font-semibold text-textPrimary group-hover:text-primary transition-colors line-clamp-2 mt-0.5 leading-snug">
                      {p.name}
                    </h4>
                  </div>

                  <div className="mt-3">
                    {/* Prices */}
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className="text-[15px] font-bold text-[#FF4D4F]">${p.price.toFixed(2)}</span>
                      <span className="text-body-sm text-textMuted line-through font-normal">
                        ${p.originalPrice.toFixed(2)}
                      </span>
                    </div>

                    <div className="border-t border-borderCustom mt-2.5 pt-2 flex items-center justify-between text-[11px] text-textSecondary font-medium">
                      <span>Min Order: 50 pcs</span>
                      <span className="bg-gray-100 px-1.5 py-0.5 rounded text-[10px] text-textMuted uppercase font-bold">
                        Hot
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default HotOffersPage;

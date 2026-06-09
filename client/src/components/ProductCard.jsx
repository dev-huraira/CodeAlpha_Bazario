import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const { id, name, price, originalPrice, image, rating, reviewCount } = product;
  const wishlisted = isWishlisted(id);

  const handleCardClick = () => {
    navigate(`/products/${id}`);
  };

  const handleWishlistToggle = (e) => {
    e.stopPropagation();
    toggleWishlist(id);
  };


  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  // Helper to render rating stars
  const renderStars = (ratingVal) => {
    const stars = [];
    const floor = Math.floor(ratingVal || 0);
    for (let i = 1; i <= 5; i++) {
      if (i <= floor) {
        stars.push(
          <span key={i} className="text-[#FAAD14]">★</span>
        );
      } else {
        stars.push(
          <span key={i} className="text-gray-200">★</span>
        );
      }
    }
    return stars;
  };

  return (
    <div 
      onClick={handleCardClick}
      className="group relative bg-white border border-borderCustom rounded-lg shadow-card p-3 cursor-pointer hover:shadow-md transition-all flex flex-col justify-between"
    >
      {/* Wishlist Button */}
      <button
        onClick={handleWishlistToggle}
        className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-white shadow-card flex items-center justify-center border border-borderCustom hover:scale-105 transition-transform"
        aria-label="Add to wishlist"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill={wishlisted ? "#FF4D4F" : "none"} 
          stroke={wishlisted ? "#FF4D4F" : "#999999"} 
          strokeWidth={2}
          className="w-5 h-5 transition-colors duration-200"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      </button>

      <div>
        {/* Product Image Area */}
        <div className="w-full h-[160px] bg-[#F7F7F7] rounded-md flex items-center justify-center relative overflow-hidden mb-3 select-none">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105 opacity-0"
            onLoad={(e) => e.target.classList.remove('opacity-0')}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
            }}
          />
        </div>

        {/* Product details */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[14px] font-bold text-[#1A1A1A]">
            ${price ? price.toFixed(2) : "0.00"}
          </span>
          {originalPrice && originalPrice !== price && (
            <span className="text-[12px] text-textMuted line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Rating Row */}
        {rating && (
          <div className="flex items-center gap-1 mt-1 text-xs text-textSecondary">
            <div className="flex text-sm leading-none">
              {renderStars(rating)}
            </div>
            <span className="text-textMuted text-[11px] ml-0.5">
              ({reviewCount || 0})
            </span>
          </div>
        )}

        {/* Product Name */}
        <h3 className="text-[12px] text-textSecondary font-normal leading-snug mt-1.5 line-clamp-2 h-[34px] overflow-hidden group-hover:text-primary transition-colors">
          {name}
        </h3>
      </div>

      {/* Add To Cart Button */}
      <div className="mt-3">
        <button
          onClick={handleAddToCart}
          className="w-full bg-primary hover:bg-primaryHover text-white text-xs font-semibold py-2 px-3 rounded-md transition-all flex items-center justify-center gap-1.5 md:opacity-0 md:group-hover:opacity-100 focus:outline-none"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

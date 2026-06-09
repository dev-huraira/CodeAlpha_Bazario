import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CategoryTabs from './CategoryTabs';
import SearchBar from './SearchBar';

const NavbarMobile = ({ onToggleSidebar }) => {
  const { cartCount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [isSearchOpen, setIsSearchOpen] = useState(!!searchParams.get('search'));

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <div className="w-full bg-white md:hidden border-b border-borderCustom">
      {/* ROW 1 */}
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left: Hamburger & Logo */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onToggleSidebar}
            className="p-1 text-textPrimary hover:bg-gray-100 rounded"
            aria-label="Toggle menu"
          >
            {/* Hamburger Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <Link to="/" className="flex items-center gap-2">
            {/* Shopping Bag Icon */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="#1677FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="3" y1="6" x2="21" y2="6" stroke="#1677FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 10a4 4 0 01-8 0" stroke="#1677FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-page font-bold text-[#1677FF] tracking-tight" style={{ fontSize: '20px' }}>Bazario</span>
          </Link>
        </div>

        {/* Right: Search, Cart & Profile Icons */}
        <div className="flex items-center gap-4">
          {/* Search Toggle Icon */}
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className={`p-1 transition-colors ${isSearchOpen ? 'text-primary' : 'text-textSecondary hover:text-primary'}`}
            aria-label="Toggle search"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.608 10.608z" />
            </svg>
          </button>

          {/* Cart Icon with badge */}
          <Link to="/cart" className="relative p-1 text-textSecondary hover:text-primary transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-danger text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center justify-center min-w-[16px] h-[16px] border border-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Profile Icon / Avatar */}
          {user ? (
            <button 
              onClick={onToggleSidebar} 
              className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-bold text-xs select-none focus:outline-none"
            >
              {user.name.charAt(0).toUpperCase()}
            </button>
          ) : (
            <Link to="/login" className="p-1 text-textSecondary hover:text-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </Link>
          )}
        </div>
      </div>

      {/* ROW 2 */}
      {isSearchOpen && (
        <div className="px-4 pb-3 animate-fadeIn">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <SearchBar
              initialValue={searchQuery}
              onSearch={(q) => setSearchQuery(q)}
              placeholder="Search..."
              className="w-full bg-[#F5F5F5] text-textPrimary placeholder-textMuted border border-transparent focus:border-primary focus:bg-white focus:outline-none rounded-lg py-2 pl-10 pr-10 text-body transition-colors"
            />
            <span className="absolute left-3 top-2.5 text-textMuted pointer-events-none z-10">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.608 10.608z" />
              </svg>
            </span>
          </form>
        </div>
      )}

      {/* CATEGORY TABS */}
      <CategoryTabs />
    </div>
  );
};

export default NavbarMobile;

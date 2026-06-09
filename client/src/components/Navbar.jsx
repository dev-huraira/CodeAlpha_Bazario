import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import NavbarMobile from './NavbarMobile';
import SearchBar from './SearchBar';

const categories = [
  'All category',
  'Electronics',
  'Smartphones',
  'Computers',
  'Fashion',
  'Sports',
  'Home & Kitchen',
  'Beauty',
  'Books'
];

const Navbar = () => {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Search States
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All category');

  // Interactive Menu States
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeLangCurrencyDropdown, setActiveLangCurrencyDropdown] = useState(false);
  const [activeShipDropdown, setActiveShipDropdown] = useState(false);
  const [activeHelpDropdown, setActiveHelpDropdown] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Refs for clicking outside to close
  const megaMenuRef = useRef(null);
  const langDropdownRef = useRef(null);
  const shipDropdownRef = useRef(null);
  const helpDropdownRef = useRef(null);
  const profileDropdownRef = useRef(null);

  // Close menus when location changes
  useEffect(() => {
    setIsMegaMenuOpen(false);
    setIsMobileSidebarOpen(false);
    setActiveLangCurrencyDropdown(false);
    setActiveShipDropdown(false);
    setActiveHelpDropdown(false);
    setIsProfileOpen(false);
  }, [location]);

  // Sync search state from URL search parameters
  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '');
    setSelectedCategory(searchParams.get('category') || 'All category');
  }, [searchParams]);

  // Click outside to close helper
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        setIsMegaMenuOpen(false);
      }
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target)) {
        setActiveLangCurrencyDropdown(false);
      }
      if (shipDropdownRef.current && !shipDropdownRef.current.contains(event.target)) {
        setActiveShipDropdown(false);
      }
      if (helpDropdownRef.current && !helpDropdownRef.current.contains(event.target)) {
        setActiveHelpDropdown(false);
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) {
      params.set('search', searchQuery.trim());
    }
    if (selectedCategory && selectedCategory !== 'All category') {
      params.set('category', selectedCategory);
    }
    navigate(`/products?${params.toString()}`);
  };

  const handleCategorySelect = (category) => {
    setIsMegaMenuOpen(false);
    if (category === 'All category') {
      navigate('/products');
    } else {
      navigate(`/products?category=${encodeURIComponent(category)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white w-full shadow-sm">
      {/* 1. MOBILE NAVBAR */}
      <NavbarMobile onToggleSidebar={() => setIsMobileSidebarOpen(true)} />

      {/* 2. DESKTOP NAVBAR */}
      <div className="hidden md:block w-full">
        {/* ROW 1: Logo, Search, Icons */}
        <div className="border-b border-borderCustom bg-white py-4">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 flex items-center justify-between gap-6">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="#1677FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="3" y1="6" x2="21" y2="6" stroke="#1677FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 10a4 4 0 01-8 0" stroke="#1677FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-page font-bold text-[#1677FF] tracking-tight" style={{ fontSize: '24px' }}>Bazario</span>
            </Link>

            {/* Search Bar Group */}
            <form 
              onSubmit={handleSearchSubmit} 
              className="flex flex-1 max-w-[660px] border-2 border-primary rounded-[6px] overflow-hidden bg-white h-[44px]"
            >
              {/* Dropdown container */}
              <div className="relative flex items-center shrink-0 border-r border-borderCustom bg-gray-50 hover:bg-gray-100 transition-colors">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-transparent text-textPrimary py-1.5 pl-3 pr-8 cursor-pointer focus:outline-none text-body appearance-none font-medium h-full"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <span className="absolute right-3.5 top-4 pointer-events-none text-textSecondary text-[10px]">▼</span>
              </div>

              {/* Input field */}
              <div className="flex-1 h-full min-w-0">
                <SearchBar
                  initialValue={searchQuery}
                  onSearch={(q) => setSearchQuery(q)}
                  placeholder="Search products, brands, categories..."
                  className="w-full h-full text-textPrimary placeholder-textMuted px-4 py-2 text-body focus:outline-none bg-transparent"
                />
              </div>

              {/* Search Button */}
              <button 
                type="submit" 
                className="bg-primary hover:bg-primaryHover text-white px-7 font-semibold text-body transition-colors shrink-0 flex items-center h-full"
              >
                Search
              </button>
            </form>

            {/* Right Icons Navigation */}
            <div className="flex items-center gap-6 shrink-0">
              {/* Profile */}
              {user ? (
                <div className="relative font-sans" ref={profileDropdownRef}>
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex flex-col items-center group text-textSecondary hover:text-primary focus:outline-none transition-all"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-bold text-xs select-none">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-[12px] mt-1 font-medium select-none truncate max-w-[80px]">
                      {user.name.split(' ')[0]}
                    </span>
                  </button>
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 bg-white border border-borderCustom shadow-md rounded-md py-1.5 w-[140px] z-50 text-left font-normal animate-fadeIn">
                      {user.role === 'admin' && (
                        <Link to="/admin" className="block px-4 py-1.5 text-body font-semibold text-primary hover:bg-gray-50 hover:text-primaryHover transition-colors">
                          Admin Panel
                        </Link>
                      )}
                      <Link to="/my-orders" className="block px-4 py-1.5 text-body text-textSecondary hover:bg-gray-50 hover:text-primary transition-colors">
                        My Orders
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          setIsProfileOpen(false);
                        }}
                        className="w-full text-left block px-4 py-1.5 text-body text-textSecondary hover:bg-gray-50 hover:text-primary transition-colors font-medium focus:outline-none"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link to="/login" className="flex flex-col items-center group text-textSecondary hover:text-primary transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6 group-hover:scale-105 transition-transform">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                    <span className="text-[12px] mt-1 font-medium select-none">Login</span>
                  </Link>
                  <Link to="/register" className="flex flex-col items-center group text-textSecondary hover:text-primary transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6 group-hover:scale-105 transition-transform">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235A8.25 8.25 0 0114.89 16c2.63 0 4.867 1.24 6.275 3.149M4 19.235A8.228 8.228 0 0012 20.25a8.227 8.227 0 007.165-4.135" />
                    </svg>
                    <span className="text-[12px] mt-1 font-medium select-none">Register</span>
                  </Link>
                </>
              )}

              {/* Message */}
              <Link to="/messages" className="flex flex-col items-center group text-textSecondary hover:text-primary transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6 group-hover:scale-105 transition-transform">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                </svg>
                <span className="text-[12px] mt-1 font-medium select-none">Message</span>
              </Link>

              {/* Orders */}
              <Link to="/my-orders" className="flex flex-col items-center group text-textSecondary hover:text-primary transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6 group-hover:scale-105 transition-transform">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                </svg>
                <span className="text-[12px] mt-1 font-medium select-none">Orders</span>
              </Link>

              {/* Cart */}
              <Link to="/cart" className="flex flex-col items-center group text-textSecondary hover:text-primary relative transition-all">
                <div className="relative">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6 group-hover:scale-105 transition-transform">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                  </svg>
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-2 bg-danger text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center justify-center min-w-[17px] h-[17px] border border-white animate-pulse">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="text-[12px] mt-1 font-medium select-none">My cart</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ROW 2: Mega Dropdown Toggle, Links, Right settings */}
        <div className="border-b border-borderCustom bg-white relative">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 flex items-center justify-between h-[48px]">
            {/* Left: Category toggle button */}
            <div className="flex items-center gap-6 h-full relative" ref={megaMenuRef}>
              <button
                onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                className="flex items-center gap-2 font-medium text-textPrimary hover:text-primary transition-colors h-full focus:outline-none"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
                <span>All category</span>
              </button>

              {/* Mega Dropdown Menu */}
              {isMegaMenuOpen && (
                <div className="absolute top-[48px] left-0 bg-white border border-borderCustom shadow-lg rounded-b-md py-2 w-[240px] z-50 animate-fadeIn">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategorySelect(cat)}
                      className="w-full text-left px-4 py-2 text-body text-textPrimary hover:bg-gray-50 hover:text-primary transition-colors font-medium"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Center: Main Nav Links */}
            <nav className="flex items-center gap-6 text-body font-medium text-textPrimary">
              <Link to="/hot-offers" className="hover:text-primary transition-colors">Hot offers</Link>
              <Link to="/gift-boxes" className="hover:text-primary transition-colors">Gift boxes</Link>
              <Link to="/projects" className="hover:text-primary transition-colors">Projects</Link>
              <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
              
              {/* Help Dropdown */}
              <div className="relative" ref={helpDropdownRef}>
                <button
                  onClick={() => setActiveHelpDropdown(!activeHelpDropdown)}
                  className="flex items-center gap-1 hover:text-primary focus:outline-none transition-colors"
                >
                  <span>Help</span>
                  <span className="text-[9px]">▼</span>
                </button>
                {activeHelpDropdown && (
                  <div className="absolute right-0 mt-2 bg-white border border-borderCustom shadow-md rounded-md py-1.5 w-[140px] z-50 text-left font-normal">
                    <Link to="/faq" className="block px-4 py-1.5 text-body text-textSecondary hover:bg-gray-50 hover:text-primary">FAQ</Link>
                    <Link to="/shipping" className="block px-4 py-1.5 text-body text-textSecondary hover:bg-gray-50 hover:text-primary">Shipping</Link>
                    <Link to="/refunds" className="block px-4 py-1.5 text-body text-textSecondary hover:bg-gray-50 hover:text-primary">Refunds</Link>
                  </div>
                )}
              </div>
            </nav>

            {/* Right: Languages, Country shipping */}
            <div className="flex items-center gap-6 text-body font-medium text-textPrimary">
              {/* Lang/Currency */}
              <div className="relative" ref={langDropdownRef}>
                <button
                  onClick={() => setActiveLangCurrencyDropdown(!activeLangCurrencyDropdown)}
                  className="flex items-center gap-1 hover:text-primary focus:outline-none transition-colors"
                >
                  <span>English, USD</span>
                  <span className="text-[9px]">▼</span>
                </button>
                {activeLangCurrencyDropdown && (
                  <div className="absolute right-0 mt-2 bg-white border border-borderCustom shadow-md rounded-md py-1.5 w-[160px] z-50 text-left font-normal">
                    <button className="w-full text-left px-4 py-1.5 text-body text-textSecondary hover:bg-gray-50 hover:text-primary">English, USD</button>
                    <button className="w-full text-left px-4 py-1.5 text-body text-textSecondary hover:bg-gray-50 hover:text-primary">Deutsch, EUR</button>
                    <button className="w-full text-left px-4 py-1.5 text-body text-textSecondary hover:bg-gray-50 hover:text-primary">Español, USD</button>
                  </div>
                )}
              </div>

              {/* Ship to */}
              <div className="relative" ref={shipDropdownRef}>
                <button
                  onClick={() => setActiveShipDropdown(!activeShipDropdown)}
                  className="flex items-center gap-1 hover:text-primary focus:outline-none transition-colors"
                >
                  <span>Ship to 🇩🇪</span>
                  <span className="text-[9px]">▼</span>
                </button>
                {activeShipDropdown && (
                  <div className="absolute right-0 mt-2 bg-white border border-borderCustom shadow-md rounded-md py-1.5 w-[140px] z-50 text-left font-normal">
                    <button className="w-full text-left px-4 py-1.5 text-body text-textSecondary hover:bg-gray-50 hover:text-primary">Germany 🇩🇪</button>
                    <button className="w-full text-left px-4 py-1.5 text-body text-textSecondary hover:bg-gray-50 hover:text-primary">United States 🇺🇸</button>
                    <button className="w-full text-left px-4 py-1.5 text-body text-textSecondary hover:bg-gray-50 hover:text-primary">Canada 🇨🇦</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. MOBILE SIDEBAR DRAWER OVERLAY */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Overlay Background */}
          <div 
            onClick={() => setIsMobileSidebarOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
          ></div>
          
          {/* Drawer Body */}
          <div className="relative flex flex-col w-[280px] max-w-xs bg-white h-full shadow-2xl animate-slideRight">
            {/* Header: User Welcome Info */}
            <div className="flex flex-col gap-3 px-4 py-5 bg-[#F5F5F5] border-b border-borderCustom">
              <div className="flex items-center justify-between">
                {user ? (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-body font-semibold text-textPrimary truncate max-w-[140px]">{user.name}</div>
                      <div className="text-[11px] text-textSecondary">{user.role}</div>
                    </div>
                  </div>
                ) : (
                  <Link 
                    to="/login"
                    onClick={() => setIsMobileSidebarOpen(false)}
                    className="flex items-center gap-3 hover:opacity-85"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-body font-semibold text-textPrimary">Sign in | Register</div>
                      <div className="text-[11px] text-textSecondary">Manage your account</div>
                    </div>
                  </Link>
                )}
                
                {/* Close Button */}
                <button 
                  onClick={() => setIsMobileSidebarOpen(false)}
                  className="p-1 hover:bg-gray-200 rounded-full"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-textSecondary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Menu Items */}
            <div className="flex-1 overflow-y-auto py-3">
              <div className="px-4 py-2 text-[12px] font-bold text-textSecondary uppercase tracking-wider">Navigation</div>
              <nav className="flex flex-col border-b border-borderCustom pb-3">
                <Link to="/" className="flex items-center gap-3 px-4 py-2.5 text-body font-medium text-textPrimary hover:bg-gray-50 hover:text-primary">
                  <span>Home</span>
                </Link>
                <Link to="/hot-offers" className="flex items-center gap-3 px-4 py-2.5 text-body font-medium text-textPrimary hover:bg-gray-50 hover:text-primary">
                  <span>Hot offers</span>
                </Link>
                {user && (
                  <Link to="/my-orders" className="flex items-center gap-3 px-4 py-2.5 text-body font-medium text-textPrimary hover:bg-gray-50 hover:text-primary">
                    <span>My Orders</span>
                  </Link>
                )}
                {user && user.role === 'admin' && (
                  <Link 
                    to="/admin" 
                    onClick={() => setIsMobileSidebarOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-body font-semibold text-primary hover:bg-gray-50"
                  >
                    <span>📊 Admin Panel</span>
                  </Link>
                )}
                <Link to="/cart" className="flex items-center gap-3 px-4 py-2.5 text-body font-medium text-textPrimary hover:bg-gray-50 hover:text-primary justify-between">
                  <span>My Cart</span>
                  {cartCount > 0 && <span className="bg-danger text-white text-[11px] font-bold px-2 py-0.5 rounded-full">{cartCount}</span>}
                </Link>
                {user ? (
                  <button
                    onClick={() => {
                      logout();
                      setIsMobileSidebarOpen(false);
                    }}
                    className="w-full text-left flex items-center gap-3 px-4 py-2.5 text-body font-medium text-danger hover:bg-gray-50 transition-colors font-sans focus:outline-none"
                  >
                    <span>Logout</span>
                  </button>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setIsMobileSidebarOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-body font-medium text-textPrimary hover:bg-gray-50 hover:text-primary">
                      <span>Login</span>
                    </Link>
                    <Link to="/register" onClick={() => setIsMobileSidebarOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-body font-medium text-textPrimary hover:bg-gray-50 hover:text-primary">
                      <span>Register</span>
                    </Link>
                  </>
                )}
              </nav>

              <div className="px-4 pt-4 py-2 text-[12px] font-bold text-textSecondary uppercase tracking-wider">Categories</div>
              <nav className="flex flex-col border-b border-borderCustom pb-3">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className="w-full text-left px-4 py-2.5 text-body font-medium text-textPrimary hover:bg-gray-50 hover:text-primary transition-colors"
                  >
                    {cat}
                  </button>
                ))}
              </nav>

              <div className="px-4 pt-4 py-2 text-[12px] font-bold text-textSecondary uppercase tracking-wider">Settings & Help</div>
              <nav className="flex flex-col">
                <button className="flex items-center gap-3 px-4 py-2.5 text-body text-textSecondary hover:bg-gray-50">
                  <span>Language / Currency: English, USD</span>
                </button>
                <button className="flex items-center gap-3 px-4 py-2.5 text-body text-textSecondary hover:bg-gray-50">
                  <span>Ship to: Germany 🇩🇪</span>
                </button>
                <Link to="/contact" className="flex items-center gap-3 px-4 py-2.5 text-body text-textSecondary hover:bg-gray-50">
                  <span>Contact us</span>
                </Link>
                <Link to="/help-center" className="flex items-center gap-3 px-4 py-2.5 text-body text-textSecondary hover:bg-gray-50">
                  <span>Help Center</span>
                </Link>
              </nav>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

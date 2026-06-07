import React, { useState, useEffect } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import { getOrderStats } from '../../api';

const AdminLayout = () => {
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  const fetchPendingCount = async () => {
    try {
      const data = await getOrderStats();
      if (data.success && data.stats) {
        setPendingCount(data.stats.pendingOrders || 0);
      }
    } catch (err) {
      console.error('Error fetching pending orders in layout:', err);
    }
  };

  useEffect(() => {
    fetchPendingCount();
    // Refetch when location changes or poll every 20s
    const timer = setInterval(fetchPendingCount, 20000);
    return () => clearInterval(timer);
  }, [location.pathname]);

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: '📊' },
    { name: 'Products', path: '/admin/products', icon: '📦' },
    { name: 'Add Product', path: '/admin/products/add', icon: '➕' },
    { name: 'Users', path: '/admin/users', icon: '👥', isPlaceholder: true },
    { name: 'Orders', path: '/admin/orders', icon: '📋' },
  ];

  // Find active item name for mobile header display
  const activeItem = navItems.find(item => {
    if (item.path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(item.path);
  }) || navItems[0];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F5F5F5]">
      {/* Mobile Top Dropdown Bar */}
      <div className="md:hidden w-full bg-white border-b border-borderCustom shadow-sm relative z-20 select-none">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-lg tracking-tight text-primary">Bazario Admin</span>
            <span className="text-xs font-semibold text-textMuted uppercase tracking-wider bg-gray-100 px-1.5 py-0.5 rounded">Panel</span>
          </div>
          
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 text-body-sm font-semibold border border-borderCustom px-3 py-1.5 rounded bg-white hover:bg-gray-50 transition-all text-textPrimary focus:outline-none"
          >
            <span>{activeItem.icon} {activeItem.name}</span>
            <span className="text-[10px] text-textSecondary">{isDropdownOpen ? '▲' : '▼'}</span>
          </button>
        </div>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-borderCustom shadow-md py-1 z-30 animate-fadeIn">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin'}
                onClick={() => setIsDropdownOpen(false)}
                className={({ isActive }) => {
                  const baseClass = "flex items-center gap-3 px-5 py-2.5 text-body-sm font-medium transition-all duration-200 border-l-4";
                  if (isActive) {
                    return `${baseClass} text-primary bg-[#E6F7FF] border-primary font-semibold`;
                  }
                  return `${baseClass} text-textSecondary border-transparent hover:bg-blue-50 hover:text-primary`;
                }}
              >
                <span className="text-section leading-none">{item.icon}</span>
                <span>{item.name}</span>
                {item.name === 'Orders' && pendingCount > 0 && (
                  <span className="ml-2 bg-[#FA8C16] text-white text-[10px] font-bold px-2 py-0.5 rounded-full select-none animate-pulse">
                    {pendingCount}
                  </span>
                )}
                {item.isPlaceholder && (
                  <span className="ml-auto text-[10px] bg-gray-100 text-gray-500 py-0.5 px-1.5 rounded">
                    Soon
                  </span>
                )}
              </NavLink>
            ))}
            <div className="border-t border-borderCustom mt-1 p-3">
              <Link
                to="/"
                onClick={() => setIsDropdownOpen(false)}
                className="flex items-center gap-2 text-body-sm font-semibold text-primary hover:underline"
              >
                <span>←</span>
                <span>Back to Store</span>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Sidebar: 240px fixed left, white background, shadow (Desktop Only) */}
      <aside className="hidden md:flex w-[240px] bg-white border-r border-borderCustom shadow-card fixed left-0 top-0 bottom-0 h-screen flex-col z-10 select-none">
        
        {/* Top: Bazario Logo + Admin Panel Label */}
        <div className="p-6 border-b border-borderCustom">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-extrabold text-[22px] tracking-tight text-primary">Bazario</span>
          </Link>
          <div className="text-[12px] font-semibold text-textMuted uppercase mt-1 tracking-wider">
            Admin Panel
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 py-4">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/admin'}
                  className={({ isActive }) => {
                    const baseClass = "flex items-center gap-3 px-5 py-3 text-body-sm font-medium transition-all duration-200 border-r-4";
                    if (isActive) {
                      return `${baseClass} text-primary bg-[#E6F7FF] border-primary font-semibold`;
                    }
                    return `${baseClass} text-textSecondary border-transparent hover:bg-blue-50 hover:text-primary`;
                  }}
                >
                  <span className="text-section leading-none">{item.icon}</span>
                  <span>{item.name}</span>
                  {item.name === 'Orders' && pendingCount > 0 && (
                    <span className="ml-auto bg-[#FA8C16] text-white text-[10px] font-bold px-2 py-0.5 rounded-full select-none animate-pulse">
                      {pendingCount}
                    </span>
                  )}
                  {item.isPlaceholder && (
                    <span className="ml-auto text-[10px] bg-gray-100 text-gray-500 py-0.5 px-1.5 rounded">
                      Soon
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom Area: Back to Store Link */}
        <div className="p-5 border-t border-borderCustom">
          <Link
            to="/"
            className="flex items-center gap-2 text-body-sm font-semibold text-primary hover:text-primaryHover hover:underline transition-colors"
          >
            <span>←</span>
            <span>Back to Store</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area: padding 24px, offset by sidebar width on desktop */}
      <main className="flex-1 md:ml-[240px] p-[24px] min-h-screen">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;

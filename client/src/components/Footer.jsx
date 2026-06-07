import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-borderCustom mt-auto w-full">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10">
        {/* Top Section */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-8">
          {/* Column 1: Logo, Info & Socials */}
          <div className="col-span-2 md:col-span-2 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-primary">
                <path fillRule="evenodd" d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 004.25 22.5h15.5a1.875 1.875 0 001.865-2.071l-1.263-12a1.875 1.875 0 00-1.865-1.679H16.5V6a4.5 4.5 0 10-9 0zM12 3a3 3 0 00-3 3v.75h6V6a3 3 0 00-3-3zm-3 8.25a.75.75 0 100-1.5.75.75 0 000 1.5zm6 0a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
              </svg>
              <span className="text-section font-bold text-primary tracking-tight">Bazario</span>
            </Link>
            <p className="text-textSecondary text-body-sm leading-relaxed max-w-[240px]">
              Best information about the company goes here. We offer the best platform to trade worldwide.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-1">
              <a href="#" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-primary/10 text-textSecondary hover:text-primary flex items-center justify-center transition-all duration-200" title="Facebook">
                <span className="text-sm font-semibold select-none">🅵</span>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-primary/10 text-textSecondary hover:text-primary flex items-center justify-center transition-all duration-200" title="Twitter">
                <span className="text-sm font-semibold select-none">🆃</span>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-primary/10 text-textSecondary hover:text-primary flex items-center justify-center transition-all duration-200" title="LinkedIn">
                <span className="text-sm font-semibold select-none">🅻</span>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-primary/10 text-textSecondary hover:text-primary flex items-center justify-center transition-all duration-200" title="Instagram">
                <span className="text-sm font-semibold select-none">🅸</span>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-primary/10 text-textSecondary hover:text-primary flex items-center justify-center transition-all duration-200" title="YouTube">
                <span className="text-sm font-semibold select-none">🆈</span>
              </a>
            </div>
          </div>

          {/* Column 2: About */}
          <div className="flex flex-col gap-3">
            <h4 className="text-body font-bold text-textPrimary uppercase tracking-wider">About</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">About Us</Link></li>
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Find store</Link></li>
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Categories</Link></li>
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Blogs</Link></li>
            </ul>
          </div>

          {/* Column 3: Partnership */}
          <div className="flex flex-col gap-3">
            <h4 className="text-body font-bold text-textPrimary uppercase tracking-wider">Partnership</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">About Us</Link></li>
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Find store</Link></li>
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Categories</Link></li>
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Blogs</Link></li>
            </ul>
          </div>

          {/* Column 4: Information */}
          <div className="flex flex-col gap-3">
            <h4 className="text-body font-bold text-textPrimary uppercase tracking-wider">Information</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Help Center</Link></li>
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Money Refund</Link></li>
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Shipping</Link></li>
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Contact us</Link></li>
            </ul>
          </div>

          {/* Column 5: For Users */}
          <div className="flex flex-col gap-3">
            <h4 className="text-body font-bold text-textPrimary uppercase tracking-wider">For Users</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/login" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Login</Link></li>
              <li><Link to="/register" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Register</Link></li>
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Settings</Link></li>
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">My Orders</Link></li>
            </ul>
          </div>

          {/* Column 6: Get App */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-3">
            <h4 className="text-body font-bold text-textPrimary uppercase tracking-wider">Get App</h4>
            <div className="flex flex-col gap-2 sm:flex-row md:flex-col">
              {/* App Store Badge */}
              <a href="#" className="flex items-center gap-2 bg-[#1A1A1A] hover:bg-black text-white px-3 py-1.5 rounded-md transition-colors border border-gray-800">
                <span className="text-lg">🍎</span>
                <div className="text-left leading-tight">
                  <div className="text-[9px] text-gray-400 font-medium">Download on the</div>
                  <div className="text-xs font-semibold">App Store</div>
                </div>
              </a>
              {/* Google Play Badge */}
              <a href="#" className="flex items-center gap-2 bg-[#1A1A1A] hover:bg-black text-white px-3 py-1.5 rounded-md transition-colors border border-gray-800">
                <span className="text-lg">🤖</span>
                <div className="text-left leading-tight">
                  <div className="text-[9px] text-gray-400 font-medium">GET IT ON</div>
                  <div className="text-xs font-semibold">Google Play</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-borderCustom pt-6 pb-2 text-center">
          <p className="text-textMuted text-muted select-none">
            &copy; {new Date().getFullYear()} Bazario. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

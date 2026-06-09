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
              <a href="https://www.linkedin.com/in/m-huraira-a0a173407" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-primary/10 text-textSecondary hover:text-primary flex items-center justify-center transition-all duration-200" title="LinkedIn">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="https://github.com/dev-huraira/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-primary/10 text-textSecondary hover:text-primary flex items-center justify-center transition-all duration-200" title="GitHub">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-gray-100 hover:bg-primary/10 text-textSecondary hover:text-primary flex items-center justify-center transition-all duration-200" title="X (Twitter)">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: About */}
          <div className="flex flex-col gap-3">
            <h4 className="text-body font-bold text-textPrimary uppercase tracking-wider">About</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/about" className="text-textSecondary hover:text-primary text-body-sm transition-colors">About Us</Link></li>
              <li><Link to="/find-store" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Find store</Link></li>
              <li><Link to="/products" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Categories</Link></li>
              <li><Link to="/blogs" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Blogs</Link></li>
              <li><Link to="/developer" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Meet the Developer</Link></li>
            </ul>
          </div>

          {/* Column 3: Partnership */}
          <div className="flex flex-col gap-3">
            <h4 className="text-body font-bold text-textPrimary uppercase tracking-wider">Partnership</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/partnership" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Partnership Program</Link></li>
              <li><Link to="/affiliate" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Affiliate Center</Link></li>
              <li><Link to="/supplier-portal" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Supplier Portal</Link></li>
              <li><Link to="/brand-registry" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Brand Registry</Link></li>
            </ul>
          </div>

          {/* Column 4: Information */}
          <div className="flex flex-col gap-3">
            <h4 className="text-body font-bold text-textPrimary uppercase tracking-wider">Information</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/help-center" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Help Center</Link></li>
              <li><Link to="/refunds" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Money Refund</Link></li>
              <li><Link to="/shipping" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Shipping</Link></li>
              <li><Link to="/contact" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Contact us</Link></li>
            </ul>
          </div>

          {/* Column 5: For Users */}
          <div className="flex flex-col gap-3">
            <h4 className="text-body font-bold text-textPrimary uppercase tracking-wider">For Users</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/login" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Login</Link></li>
              <li><Link to="/register" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Register</Link></li>
              <li><Link to="/settings" className="text-textSecondary hover:text-primary text-body-sm transition-colors">Settings</Link></li>
              <li><Link to="/my-orders" className="text-textSecondary hover:text-primary text-body-sm transition-colors">My Orders</Link></li>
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

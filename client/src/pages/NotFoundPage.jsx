import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-6 text-center font-sans">
      <div className="max-w-md w-full bg-white border border-borderCustom rounded-xl shadow-card p-10 flex flex-col items-center">
        <h1 className="text-[80px] font-bold text-textMuted leading-none tracking-tight">404</h1>
        <h2 className="text-section font-bold text-textPrimary mt-4 mb-2">Page not found</h2>
        <p className="text-textSecondary text-body mb-6">
          The page you're looking for doesn't exist.
        </p>
        <Link 
          to="/" 
          className="bg-primary hover:bg-primaryHover text-white px-6 py-2.5 rounded-md font-semibold text-body transition-colors duration-200"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;

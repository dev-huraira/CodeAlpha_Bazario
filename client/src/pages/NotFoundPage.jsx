import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-white border border-borderCustom rounded-xl shadow-card p-10 flex flex-col items-center">
        <span className="text-8xl mb-6">🕵️‍♂️</span>
        <h1 className="text-[72px] font-extrabold text-primary leading-none tracking-tight">404</h1>
        <h2 className="text-section font-bold text-textPrimary mt-4 mb-2">Page Not Found</h2>
        <p className="text-textSecondary text-body mb-6">
          Oops! The page you are looking for does not exist or has been moved.
        </p>
        <Link 
          to="/" 
          className="bg-primary hover:bg-primaryHover text-white px-6 py-2.5 rounded-md font-semibold text-body transition-colors duration-200"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;

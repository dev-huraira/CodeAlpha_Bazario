import React from 'react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-red-50/50 border border-red-200 rounded-xl text-center w-full max-w-lg mx-auto">
      <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-600 text-xl font-bold mb-4">
        ⚠️
      </div>
      <h4 className="text-base font-bold text-red-800 mb-1">Something went wrong</h4>
      <p className="text-sm text-red-700 mb-4">{message || 'Failed to load data. Please check your connection.'}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold py-2 px-5 rounded-md transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;

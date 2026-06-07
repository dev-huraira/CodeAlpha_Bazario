import React from 'react';

const ProductCardSkeleton = () => {
  return (
    <div className="bg-white border border-borderCustom rounded-lg p-3 shadow-card flex flex-col justify-between h-full animate-pulse select-none">
      <div>
        {/* Image Area Skeleton */}
        <div className="w-full h-[160px] bg-gray-200 rounded-md mb-3" />
        
        {/* Price Row Skeleton */}
        <div className="flex items-center gap-1.5 mt-2">
          <div className="h-5 bg-gray-200 rounded w-1/3" />
          <div className="h-4 bg-gray-200 rounded w-1/4" />
        </div>

        {/* Rating Row Skeleton */}
        <div className="flex items-center gap-1 mt-2.5">
          <div className="h-3 bg-gray-200 rounded w-1/2" />
        </div>

        {/* Name Skeleton - 2 lines */}
        <div className="space-y-1.5 mt-3">
          <div className="h-3 bg-gray-200 rounded w-full" />
          <div className="h-3 bg-gray-200 rounded w-5/6" />
        </div>
      </div>

      {/* Button Skeleton */}
      <div className="mt-4">
        <div className="h-8 bg-gray-200 rounded-md w-full" />
      </div>
    </div>
  );
};

export default ProductCardSkeleton;

import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const categories = [
  'All category',
  'Gadgets',
  'Clothes',
  'Accessories',
  'Phones',
  'Tablets',
  'Audio'
];

const CategoryTabs = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All category';

  const handleTabClick = (category) => {
    if (category === 'All category') {
      navigate('/products');
    } else {
      navigate(`/products?category=${encodeURIComponent(category)}`);
    }
  };

  return (
    <div className="w-full bg-white border-b border-borderCustom md:hidden">
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <div className="flex overflow-x-auto whitespace-nowrap no-scrollbar py-3 px-4 gap-4 scroll-smooth">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => handleTabClick(category)}
              className={`text-body-sm font-medium pb-1 border-b-2 transition-colors duration-200 ${
                isActive
                  ? 'text-primary border-primary font-semibold'
                  : 'text-textSecondary border-transparent hover:text-primary'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryTabs;

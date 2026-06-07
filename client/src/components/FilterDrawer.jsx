import React from 'react';
import SearchBar from './SearchBar';

const FilterDrawer = ({
  isOpen,
  onClose,
  localSearch,
  setLocalSearch,
  activeCategory,
  handleCategoryClick,
  selectedBrands,
  handleBrandChange,
  selectedFeatures,
  handleFeatureChange,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  condition,
  setCondition,
  selectedRatings,
  handleRatingChange,
  verifiedOnly,
  setVerifiedOnly,
  clearAllFilters,
  applyPriceRange,
  activeFiltersCount,
  loading,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end font-sans">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 transition-opacity animate-fadeIn"
      />

      {/* Drawer Content */}
      <div className="relative bg-white rounded-t-2xl max-h-[85vh] overflow-y-auto p-5 shadow-2xl flex flex-col z-10 animate-slideUp">
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-borderCustom mb-4 flex-shrink-0">
          <h3 className="text-subtitle font-bold text-textPrimary flex items-center gap-1.5">
            Filter & Sort
            {activeFiltersCount > 0 && (
              <span className="bg-primary text-white text-[11px] px-1.5 py-0.5 rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </h3>
          <button
            onClick={onClose}
            className="text-textMuted hover:text-textPrimary text-lg font-bold font-mono p-1 focus:outline-none"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Filters */}
        <div className="flex-1 overflow-y-auto space-y-5 pr-1 pb-4">
          
          {/* Search */}
          <div>
            <h4 className="text-body font-bold text-textPrimary mb-2">Search</h4>
            <SearchBar
              initialValue={localSearch}
              onSearch={(q) => setLocalSearch(q)}
              placeholder="Search in page..."
              className="w-full border border-borderCustom rounded px-3 py-1.5 text-body-sm text-textPrimary focus:outline-none focus:border-primary placeholder-textMuted"
              loading={loading}
            />
          </div>

          {/* Category */}
          <div>
            <h4 className="text-body font-bold text-textPrimary mb-2">Category</h4>
            <div className="flex flex-wrap gap-2">
              {['Mobile accessory', 'Electronics', 'Smartphones', 'Modern tech', 'Fashion'].map((cat) => {
                const isSel = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={`px-3 py-1 rounded-full text-body-sm transition-colors border ${
                      isSel
                        ? 'bg-primary text-white border-primary'
                        : 'bg-white text-textSecondary border-borderCustom'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Brands */}
          <div>
            <h4 className="text-body font-bold text-textPrimary mb-2">Brands</h4>
            <div className="grid grid-cols-2 gap-2">
              {['Samsung', 'Apple', 'Huawei', 'Poco', 'Lenovo'].map((brand) => (
                <label key={brand} className="flex items-center gap-2 text-body-sm text-textSecondary p-2 border border-borderCustom rounded bg-gray-50 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => handleBrandChange(brand)}
                    className="w-4 h-4 accent-primary"
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-body font-bold text-textPrimary mb-2">Features</h4>
            <div className="grid grid-cols-2 gap-2">
              {['Metallic', 'Plastic cover', '8GB Ram', 'Super power', 'Large Memory'].map((feat) => (
                <label key={feat} className="flex items-center gap-2 text-body-sm text-textSecondary p-2 border border-borderCustom rounded bg-gray-50 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedFeatures.includes(feat)}
                    onChange={() => handleFeatureChange(feat)}
                    className="w-4 h-4 accent-primary"
                  />
                  <span>{feat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h4 className="text-body font-bold text-textPrimary mb-2">Price Range</h4>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min"
                className="flex-1 border border-borderCustom rounded px-3 py-1.5 text-body-sm"
              />
              <span className="text-textSecondary">-</span>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max"
                className="flex-1 border border-borderCustom rounded px-3 py-1.5 text-body-sm"
              />
            </div>
          </div>

          {/* Condition */}
          <div>
            <h4 className="text-body font-bold text-textPrimary mb-2">Condition</h4>
            <div className="flex flex-wrap gap-2">
              {['Any', 'Refurbished', 'Brand new', 'Old items'].map((cond) => (
                <button
                  key={cond}
                  onClick={() => setCondition(cond)}
                  className={`px-3 py-1 rounded text-body-sm border ${
                    condition === cond
                      ? 'bg-primary text-white border-primary'
                      : 'bg-white text-textSecondary border-borderCustom'
                  }`}
                >
                  {cond}
                </button>
              ))}
            </div>
          </div>

          {/* Ratings */}
          <div>
            <h4 className="text-body font-bold text-textPrimary mb-2">Ratings</h4>
            <div className="flex flex-wrap gap-2">
              {[5, 4, 3, 2].map((stars) => {
                const isSel = selectedRatings.includes(stars);
                return (
                  <button
                    key={stars}
                    onClick={() => handleRatingChange(stars)}
                    className={`px-3 py-1 rounded flex items-center gap-1 border ${
                      isSel
                        ? 'bg-primary text-white border-primary'
                        : 'bg-white text-textSecondary border-borderCustom'
                    }`}
                  >
                    <span className="text-[#FAAD14] text-[12px]">★</span>
                    <span className="text-body-sm font-semibold">{stars}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Verified Only Checkbox */}
          <div>
            <label className="flex items-center gap-2.5 text-body-sm font-semibold text-textPrimary cursor-pointer select-none">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="w-5 h-5 accent-primary border-borderCustom rounded"
              />
              <span>Show Verified Sellers Only</span>
            </label>
          </div>

        </div>

        {/* Apply & Clear buttons */}
        <div className="flex gap-3 pt-3 border-t border-borderCustom mt-auto bg-white flex-shrink-0">
          <button
            onClick={clearAllFilters}
            className="flex-1 py-2.5 rounded border border-borderCustom font-bold text-textSecondary text-body-sm hover:bg-gray-50 transition-colors"
          >
            Clear All
          </button>
          <button
            onClick={() => {
              applyPriceRange();
              onClose();
            }}
            className="flex-1 py-2.5 rounded bg-primary text-white font-bold text-body-sm hover:bg-primaryHover transition-colors"
          >
            Apply Filters
          </button>
        </div>

      </div>
    </div>
  );
};

export default FilterDrawer;

import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { dummyProducts, categories } from '../data/products';
import { useCart } from '../context/CartContext';
import useProducts from '../hooks/useProducts';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import SearchBar from '../components/SearchBar';

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { savedItems, saveForLater, removeFromSaved } = useCart();

  // Search & initial category from URL query parameters
  const searchQuery = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || '';

  // --- FILTERS STATE ---
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [minPrice, setMinPrice] = useState('0');
  const [maxPrice, setMaxPrice] = useState('1200');
  const [appliedMinPrice, setAppliedMinPrice] = useState('0');
  const [appliedMaxPrice, setAppliedMaxPrice] = useState('999999');
  const [condition, setCondition] = useState('Any');
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  // --- PAGINATION & SEARCH STATES ---
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  // --- VIEW & SORT STATE ---
  const [isGridView, setIsGridView] = useState(true);

  const sortMapInv = useMemo(() => ({
    'newest': 'Featured',
    'price_asc': 'Price: Low to High',
    'price_desc': 'Price: High to Low',
    'rating': 'Rating'
  }), []);

  const [sortOption, setSortOption] = useState(() => {
    const initialSort = searchParams.get('sort') || 'newest';
    return sortMapInv[initialSort] || 'Featured';
  });

  // Sync state from URL query parameters
  useEffect(() => {
    const categoryFromUrl = searchParams.get('category') || '';
    const searchFromUrl = searchParams.get('search') || '';
    const sortFromUrl = searchParams.get('sort') || 'newest';

    if (categoryFromUrl !== activeCategory) {
      setActiveCategory(categoryFromUrl);
    }
    if (searchFromUrl !== localSearch) {
      setLocalSearch(searchFromUrl);
    }
    const mappedSort = sortMapInv[sortFromUrl] || 'Featured';
    if (mappedSort !== sortOption) {
      setSortOption(mappedSort);
    }
  }, [searchParams, activeCategory, localSearch, sortOption, sortMapInv]);

  // Update URL query parameters when category, search, or sortOption changes
  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    
    // category
    if (activeCategory) {
      params.set('category', activeCategory);
    } else {
      params.delete('category');
    }

    // search
    if (localSearch) {
      params.set('search', localSearch);
    } else {
      params.delete('search');
    }

    // sort
    const sortMap = {
      'Featured': 'newest',
      'Newest': 'newest',
      'Price: Low to High': 'price_asc',
      'Price: High to Low': 'price_desc',
      'Rating': 'rating'
    };
    const sortVal = sortMap[sortOption] || 'newest';
    if (sortVal && sortVal !== 'newest') {
      params.set('sort', sortVal);
    } else {
      params.delete('sort');
    }

    const currentParamsStr = searchParams.toString();
    const newParamsStr = params.toString();
    if (currentParamsStr !== newParamsStr) {
      setSearchParams(params);
    }
  }, [activeCategory, localSearch, sortOption, searchParams, setSearchParams]);
  
  // --- COLLAPSIBLE SIDEBAR SECTIONS ---
  const [collapsedSections, setCollapsedSections] = useState({
    category: false,
    brands: false,
    features: false,
    price: false,
    condition: false,
    ratings: false,
    manufacturer: true, // collapsed by default
  });

  // --- MOBILE DRAWER STATE ---
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const toggleSection = (section) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Reset page to 1 on any filter updates
  useEffect(() => {
    setPage(1);
  }, [
    activeCategory,
    selectedBrands,
    selectedFeatures,
    appliedMinPrice,
    appliedMaxPrice,
    condition,
    selectedRatings,
    verifiedOnly,
    localSearch,
    sortOption
  ]);

  // Construct filters for hook
  const filters = useMemo(() => {
    const sortMap = {
      'Featured': 'newest',
      'Newest': 'newest',
      'Price: Low to High': 'price_asc',
      'Price: High to Low': 'price_desc',
      'Rating': 'rating'
    };
    return {
      category: activeCategory || undefined,
      brand: selectedBrands.length > 0 ? selectedBrands[0] : undefined,
      search: localSearch || undefined,
      minPrice: appliedMinPrice !== '0' ? appliedMinPrice : undefined,
      maxPrice: appliedMaxPrice !== '999999' ? appliedMaxPrice : undefined,
      freeShipping: verifiedOnly ? true : undefined,
      rating: selectedRatings.length > 0 ? Math.min(...selectedRatings) : undefined,
      sort: sortMap[sortOption] || 'newest',
      page,
      limit
    };
  }, [
    activeCategory,
    selectedBrands,
    localSearch,
    appliedMinPrice,
    appliedMaxPrice,
    verifiedOnly,
    selectedRatings,
    sortOption,
    page,
    limit
  ]);

  const { products, loading, error, pagination } = useProducts(filters);

  // --- FILTER TOGGLES ---
  const handleBrandChange = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const handleFeatureChange = (feature) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature]
    );
  };

  const handleRatingChange = (stars) => {
    setSelectedRatings((prev) =>
      prev.includes(stars) ? prev.filter((r) => r !== stars) : [...prev, stars]
    );
  };

  const applyPriceRange = () => {
    setAppliedMinPrice(minPrice || '0');
    setAppliedMaxPrice(maxPrice || '999999');
  };

  const clearAllFilters = () => {
    setActiveCategory('');
    setSelectedBrands([]);
    setSelectedFeatures([]);
    setMinPrice('0');
    setMaxPrice('1200');
    setAppliedMinPrice('0');
    setAppliedMaxPrice('999999');
    setCondition('Any');
    setSelectedRatings([]);
    setVerifiedOnly(false);
    // Remove search param from URL
    setSearchParams({});
  };

  // Remove individual pills
  const removeBrandFilter = (brand) => {
    setSelectedBrands((prev) => prev.filter((b) => b !== brand));
  };

  const removeFeatureFilter = (feature) => {
    setSelectedFeatures((prev) => prev.filter((f) => f !== feature));
  };

  const removeRatingFilter = (stars) => {
    setSelectedRatings((prev) => prev.filter((r) => r !== stars));
  };

  const removePriceFilter = () => {
    setMinPrice('0');
    setMaxPrice('1200');
    setAppliedMinPrice('0');
    setAppliedMaxPrice('999999');
  };

  const removeConditionFilter = () => {
    setCondition('Any');
  };

  const removeCategoryFilter = () => {
    setActiveCategory('');
    setSearchParams((prev) => {
      prev.delete('category');
      return prev;
    });
  };

  const removeVerifiedFilter = () => {
    setVerifiedOnly(false);
  };

  // Helper to check if any filters are active
  const hasActiveFilters =
    activeCategory ||
    selectedBrands.length > 0 ||
    selectedFeatures.length > 0 ||
    appliedMinPrice !== '0' ||
    appliedMaxPrice !== '999999' ||
    condition !== 'Any' ||
    selectedRatings.length > 0 ||
    verifiedOnly;

  // Active filter count for mobile badge
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (activeCategory) count++;
    count += selectedBrands.length;
    count += selectedFeatures.length;
    if (appliedMinPrice !== '0' || appliedMaxPrice !== '999999') count++;
    if (condition !== 'Any') count++;
    count += selectedRatings.length;
    if (verifiedOnly) count++;
    return count;
  }, [
    activeCategory,
    selectedBrands,
    selectedFeatures,
    appliedMinPrice,
    appliedMaxPrice,
    condition,
    selectedRatings,
    verifiedOnly,
  ]);

  // Handle Category click in breadcrumb/sidebar
  const handleCategoryClick = (categoryName) => {
    setActiveCategory(categoryName);
    setSearchParams((prev) => {
      prev.set('category', categoryName);
      return prev;
    });
  };

  // Render rating stars helper
  const renderStars = (ratingVal) => {
    const stars = [];
    const floor = Math.floor(ratingVal || 0);
    const hasHalf = ratingVal % 1 !== 0;
    for (let i = 1; i <= 5; i++) {
      if (i <= floor) {
        stars.push(<span key={i} className="text-[#FAAD14]">★</span>);
      } else if (i === floor + 1 && hasHalf) {
        stars.push(
          <span key={i} className="text-[#FAAD14] relative inline-block select-none">
            <span className="absolute overflow-hidden w-1/2 left-0 top-0">★</span>
            <span className="text-gray-200">★</span>
          </span>
        );
      } else {
        stars.push(<span key={i} className="text-gray-200">★</span>);
      }
    }
    return stars;
  };

  // Wishlist actions
  const toggleWishlist = (product) => {
    const isSaved = savedItems.some((item) => item.id === product.id);
    if (isSaved) {
      removeFromSaved(product.id);
    } else {
      saveForLater(product);
    }
  };

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12">
      {/* 1. Breadcrumbs */}
      <div className="flex items-center gap-2 text-[13px] text-textSecondary mb-4 select-none flex-wrap font-sans">
        <span className="hover:text-primary cursor-pointer transition-colors" onClick={() => navigate('/')}>Home</span>
        <span className="text-textMuted text-[10px]">&gt;</span>
        <span className="hover:text-primary cursor-pointer transition-colors" onClick={() => handleCategoryClick('Fashion')}>Clothings</span>
        <span className="text-textMuted text-[10px]">&gt;</span>
        <span className="hover:text-primary cursor-pointer transition-colors" onClick={() => handleCategoryClick('Fashion')}>Men's wear</span>
        <span className="text-textMuted text-[10px]">&gt;</span>
        <span className="text-textPrimary font-medium">Summer clothing</span>
      </div>

      {/* Mobile view top controls (shown only on mobile/tablet) */}
      <div className="block lg:hidden mb-4">
        {/* Horizontal Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none select-none">
          {['Tablets', 'Phones', 'Ipads', 'Ipod', 'Fashion', 'Electronics'].map((chip) => {
            const isActive = activeCategory.toLowerCase() === chip.toLowerCase();
            return (
              <button
                key={chip}
                onClick={() => handleCategoryClick(chip === 'Phones' ? 'Smartphones' : chip)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-body-sm font-semibold transition-all border ${
                  isActive
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-white text-textSecondary border-borderCustom hover:bg-gray-50'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>

        {/* Floating actions bar */}
        <div className="flex items-center justify-between border-y border-borderCustom bg-white py-2.5 px-1">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileDrawerOpen(true)}
              className="flex items-center gap-1.5 text-body-sm font-semibold border border-borderCustom px-3 py-1.5 rounded bg-white hover:bg-gray-50 transition-all text-textPrimary"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
              </svg>
              Filter {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>
            
            <div className="relative">
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="appearance-none flex items-center gap-1 text-body-sm font-semibold border border-borderCustom pl-3 pr-8 py-1.5 rounded bg-white hover:bg-gray-50 transition-all text-textPrimary cursor-pointer focus:outline-none"
              >
                <option value="Featured">Sort: Featured</option>
                <option value="Newest">Sort: Newest</option>
                <option value="Price: Low to High">Sort: Price Low-High</option>
                <option value="Price: High to Low">Sort: Price High-Low</option>
                <option value="Rating">Sort: Rating</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-textSecondary text-[10px]">▼</div>
            </div>
          </div>

          {/* Grid / List view toggle icons */}
          <div className="flex items-center border border-borderCustom rounded bg-white overflow-hidden">
            <button
              onClick={() => setIsGridView(true)}
              className={`p-1.5 transition-colors ${isGridView ? 'bg-gray-100 text-primary' : 'text-textSecondary hover:bg-gray-50'}`}
              aria-label="Grid view"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
              </svg>
            </button>
            <button
              onClick={() => setIsGridView(false)}
              className={`p-1.5 transition-colors border-l border-borderCustom ${!isGridView ? 'bg-gray-100 text-primary' : 'text-textSecondary hover:bg-gray-50'}`}
              aria-label="List view"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.007 8.25h-.007v-.008h.007v.008Zm0-3h-.007v-.008h.007v.008Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main Page Layout Container */}
      <div className="flex gap-6 items-start font-sans">
        
        {/* --- LEFT SIDEBAR (Desktop Only) --- */}
        <aside className="hidden lg:block w-[220px] flex-shrink-0 bg-white border border-borderCustom rounded-lg p-4 sticky top-6 shadow-sm">
          
          {/* Search Input Section */}
          <div className="border-b border-borderCustom pb-4 mb-4 font-sans">
            <label className="block text-body font-bold text-textPrimary mb-2">Search results</label>
            <SearchBar
              initialValue={localSearch}
              onSearch={(q) => setLocalSearch(q)}
              placeholder="Search in page..."
              className="w-full border border-borderCustom rounded px-3 py-1.5 text-body-sm text-textPrimary focus:outline-none focus:border-primary placeholder-textMuted"
              loading={loading}
            />
          </div>

          {/* Section: Category */}
          <div className="border-b border-borderCustom pb-4 mb-4">
            <button
              onClick={() => toggleSection('category')}
              className="flex justify-between items-center w-full text-body font-bold text-textPrimary hover:text-primary transition-colors focus:outline-none"
            >
              <span>Category</span>
              <span className="text-textSecondary text-[10px]">
                {collapsedSections.category ? '▼' : '▲'}
              </span>
            </button>
            
            {!collapsedSections.category && (
              <ul className="mt-3 space-y-2 text-body-sm text-textSecondary">
                <li>
                  <button
                    onClick={() => handleCategoryClick('Mobile accessory')}
                    className={`text-left hover:text-primary hover:underline transition-colors w-full ${
                      activeCategory === 'Mobile accessory' ? 'text-primary font-semibold' : ''
                    }`}
                  >
                    Mobile accessory
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleCategoryClick('Electronics')}
                    className={`text-left hover:text-primary hover:underline transition-colors w-full ${
                      activeCategory === 'Electronics' ? 'text-primary font-semibold' : ''
                    }`}
                  >
                    Electronics
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleCategoryClick('Smartphones')}
                    className={`text-left hover:text-primary hover:underline transition-colors w-full ${
                      activeCategory === 'Smartphones' ? 'text-primary font-semibold' : ''
                    }`}
                  >
                    Smartphones
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleCategoryClick('Modern tech')}
                    className={`text-left hover:text-primary hover:underline transition-colors w-full ${
                      activeCategory === 'Modern tech' ? 'text-primary font-semibold' : ''
                    }`}
                  >
                    Modern tech
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleCategoryClick('Fashion')}
                    className={`text-left hover:text-primary hover:underline transition-colors w-full ${
                      activeCategory === 'Fashion' ? 'text-primary font-semibold' : ''
                    }`}
                  >
                    Fashion
                  </button>
                </li>
                <li>
                  <button className="text-primary font-medium hover:underline text-[12px]">See all</button>
                </li>
              </ul>
            )}
          </div>

          {/* Section: Brands */}
          <div className="border-b border-borderCustom pb-4 mb-4">
            <button
              onClick={() => toggleSection('brands')}
              className="flex justify-between items-center w-full text-body font-bold text-textPrimary hover:text-primary transition-colors focus:outline-none"
            >
              <span>Brands</span>
              <span className="text-textSecondary text-[10px]">
                {collapsedSections.brands ? '▼' : '▲'}
              </span>
            </button>

            {!collapsedSections.brands && (
              <div className="mt-3 space-y-2.5">
                {['Samsung', 'Apple', 'Huawei', 'Poco', 'Lenovo'].map((brand) => (
                  <label key={brand} className="flex items-center gap-2.5 text-body-sm text-textSecondary cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => handleBrandChange(brand)}
                      className="w-4 h-4 accent-primary rounded border-borderCustom cursor-pointer focus:ring-0 focus:ring-offset-0"
                    />
                    <span>{brand}</span>
                  </label>
                ))}
                <button className="text-primary font-medium hover:underline text-[12px] block mt-1.5">See all</button>
              </div>
            )}
          </div>

          {/* Section: Features */}
          <div className="border-b border-borderCustom pb-4 mb-4">
            <button
              onClick={() => toggleSection('features')}
              className="flex justify-between items-center w-full text-body font-bold text-textPrimary hover:text-primary transition-colors focus:outline-none"
            >
              <span>Features</span>
              <span className="text-textSecondary text-[10px]">
                {collapsedSections.features ? '▼' : '▲'}
              </span>
            </button>

            {!collapsedSections.features && (
              <div className="mt-3 space-y-2.5">
                {['Metallic', 'Plastic cover', '8GB Ram', 'Super power', 'Large Memory'].map((feat) => (
                  <label key={feat} className="flex items-center gap-2.5 text-body-sm text-textSecondary cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={selectedFeatures.includes(feat)}
                      onChange={() => handleFeatureChange(feat)}
                      className="w-4 h-4 accent-primary rounded border-borderCustom cursor-pointer"
                    />
                    <span>{feat}</span>
                  </label>
                ))}
                <button className="text-primary font-medium hover:underline text-[12px] block mt-1.5">See all</button>
              </div>
            )}
          </div>

          {/* Section: Price Range */}
          <div className="border-b border-borderCustom pb-4 mb-4 font-sans">
            <button
              onClick={() => toggleSection('price')}
              className="flex justify-between items-center w-full text-body font-bold text-textPrimary hover:text-primary transition-colors focus:outline-none"
            >
              <span>Price range</span>
              <span className="text-textSecondary text-[10px]">
                {collapsedSections.price ? '▼' : '▲'}
              </span>
            </button>

            {!collapsedSections.price && (
              <div className="mt-3 space-y-4">
                {/* Range Slider for Max Price */}
                <div className="px-1">
                  <input
                    type="range"
                    min="0"
                    max="1200"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
                  />
                  <div className="flex justify-between text-[11px] text-textMuted mt-1">
                    <span>$0</span>
                    <span>$1200+</span>
                  </div>
                </div>
                
                {/* Min / Max text inputs */}
                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <label className="text-[11px] text-textSecondary block mb-1">Min</label>
                    <input
                      type="number"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      placeholder="0"
                      className="w-full border border-borderCustom rounded px-2.5 py-1 text-body-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-[11px] text-textSecondary block mb-1">Max</label>
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder="999999"
                      className="w-full border border-borderCustom rounded px-2.5 py-1 text-body-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                {/* Apply full width blue button */}
                <button
                  onClick={applyPriceRange}
                  className="w-full bg-white border border-borderCustom text-primary hover:bg-primary hover:text-white hover:border-primary transition-all font-semibold py-1.5 rounded text-body-sm text-center cursor-pointer shadow-sm"
                >
                  Apply
                </button>
              </div>
            )}
          </div>

          {/* Section: Condition */}
          <div className="border-b border-borderCustom pb-4 mb-4">
            <button
              onClick={() => toggleSection('condition')}
              className="flex justify-between items-center w-full text-body font-bold text-textPrimary hover:text-primary transition-colors focus:outline-none"
            >
              <span>Condition</span>
              <span className="text-textSecondary text-[10px]">
                {collapsedSections.condition ? '▼' : '▲'}
              </span>
            </button>

            {!collapsedSections.condition && (
              <div className="mt-3 space-y-2.5">
                {['Any', 'Refurbished', 'Brand new', 'Old items'].map((cond) => (
                  <label key={cond} className="flex items-center gap-2.5 text-body-sm text-textSecondary cursor-pointer select-none">
                    <input
                      type="radio"
                      name="condition"
                      checked={condition === cond}
                      onChange={() => setCondition(cond)}
                      className="w-4 h-4 accent-primary cursor-pointer"
                    />
                    <span>{cond}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Section: Ratings */}
          <div className="border-b border-borderCustom pb-4 mb-4">
            <button
              onClick={() => toggleSection('ratings')}
              className="flex justify-between items-center w-full text-body font-bold text-textPrimary hover:text-primary transition-colors focus:outline-none"
            >
              <span>Ratings</span>
              <span className="text-textSecondary text-[10px]">
                {collapsedSections.ratings ? '▼' : '▲'}
              </span>
            </button>

            {!collapsedSections.ratings && (
              <div className="mt-3 space-y-2.5">
                {[5, 4, 3, 2].map((stars) => (
                  <label key={stars} className="flex items-center gap-2.5 text-body-sm text-textSecondary cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={selectedRatings.includes(stars)}
                      onChange={() => handleRatingChange(stars)}
                      className="w-4 h-4 accent-primary rounded border-borderCustom cursor-pointer"
                    />
                    <div className="flex items-center text-[12px] leading-none text-[#FAAD14]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i}>{i < stars ? '★' : '☆'}</span>
                      ))}
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Section: Manufacturer (Collapsed by default) */}
          <div>
            <button
              onClick={() => toggleSection('manufacturer')}
              className="flex justify-between items-center w-full text-body font-bold text-textPrimary hover:text-primary transition-colors focus:outline-none"
            >
              <span>Manufacturer</span>
              <span className="text-textSecondary text-[10px]">
                {collapsedSections.manufacturer ? '▼' : '▲'}
              </span>
            </button>

            {!collapsedSections.manufacturer && (
              <div className="mt-3 text-body-sm text-textMuted italic">
                No manufacturers listed.
              </div>
            )}
          </div>

        </aside>

        {/* --- MAIN CONTENT (Right Side) --- */}
        <section className="flex-1 w-full">
          
          {/* A. Header Row */}
          <div className="hidden lg:flex items-center justify-between border border-borderCustom rounded-lg p-3 bg-white mb-4 shadow-sm font-sans">
            <div>
              <span className="text-body font-bold text-textPrimary">
                {pagination.totalItems.toLocaleString()} items in{' '}
                <span className="text-primary">{activeCategory || 'All Categories'}</span>
              </span>
              {localSearch && (
                <span className="text-body-sm text-textSecondary ml-2">
                  matching "{localSearch}"
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-5">
              {/* Verified Only Checkbox */}
              <label className="flex items-center gap-2 text-body-sm text-textPrimary cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="w-4 h-4 accent-primary border-borderCustom rounded cursor-pointer"
                />
                <span>Verified only</span>
              </label>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="border border-borderCustom rounded px-3 py-1 text-body-sm font-medium bg-white focus:outline-none hover:bg-gray-50 transition-colors cursor-pointer text-textPrimary"
                >
                  <option value="Featured">Featured</option>
                  <option value="Newest">Newest</option>
                  <option value="Price: Low to High">Price: Low to High</option>
                  <option value="Price: High to Low">Price: High to Low</option>
                  <option value="Rating">Rating</option>
                </select>
              </div>

              {/* Grid / List view icons toggler */}
              <div className="flex items-center border border-borderCustom rounded bg-white overflow-hidden">
                <button
                  onClick={() => setIsGridView(true)}
                  className={`p-1.5 transition-colors ${isGridView ? 'bg-gray-100 text-primary' : 'text-textSecondary hover:bg-gray-50'}`}
                  title="Grid view"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
                  </svg>
                </button>
                <button
                  onClick={() => setIsGridView(false)}
                  className={`p-1.5 transition-colors border-l border-borderCustom ${!isGridView ? 'bg-gray-100 text-primary' : 'text-textSecondary hover:bg-gray-50'}`}
                  title="List view"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.007 8.25h-.007v-.008h.007v.008Zm0-3h-.007v-.008h.007v.008Z" />
                  </svg>
                </button>
              </div>

            </div>
          </div>

          {/* B. Active Filters Row (Desktop/Mobile) */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mb-4 p-1 font-sans">
              
              {/* Category Pill */}
              {activeCategory && (
                <span className="flex items-center gap-1 bg-white border border-borderCustom hover:border-gray-300 rounded-full px-3 py-1 text-body-sm font-medium shadow-sm">
                  <span>{activeCategory}</span>
                  <button onClick={removeCategoryFilter} className="text-textMuted hover:text-textPrimary text-[14px] font-bold pl-1 font-mono">×</button>
                </span>
              )}

              {/* Brands Pills */}
              {selectedBrands.map((brand) => (
                <span key={brand} className="flex items-center gap-1 bg-white border border-borderCustom hover:border-gray-300 rounded-full px-3 py-1 text-body-sm font-medium shadow-sm animate-scaleIn">
                  <span>{brand}</span>
                  <button onClick={() => removeBrandFilter(brand)} className="text-textMuted hover:text-textPrimary text-[14px] font-bold pl-1 font-mono">×</button>
                </span>
              ))}

              {/* Features Pills */}
              {selectedFeatures.map((feat) => (
                <span key={feat} className="flex items-center gap-1 bg-white border border-borderCustom hover:border-gray-300 rounded-full px-3 py-1 text-body-sm font-medium shadow-sm animate-scaleIn">
                  <span>{feat}</span>
                  <button onClick={() => removeFeatureFilter(feat)} className="text-textMuted hover:text-textPrimary text-[14px] font-bold pl-1 font-mono">×</button>
                </span>
              ))}

              {/* Price Pill */}
              {(appliedMinPrice !== '0' || appliedMaxPrice !== '999999') && (
                <span className="flex items-center gap-1 bg-white border border-borderCustom hover:border-gray-300 rounded-full px-3 py-1 text-body-sm font-medium shadow-sm animate-scaleIn">
                  <span>
                    Price: ${appliedMinPrice === '0' ? '0' : appliedMinPrice} -{' '}
                    {appliedMaxPrice === '999999' ? 'Any' : `$${appliedMaxPrice}`}
                  </span>
                  <button onClick={removePriceFilter} className="text-textMuted hover:text-textPrimary text-[14px] font-bold pl-1 font-mono">×</button>
                </span>
              )}

              {/* Condition Pill */}
              {condition !== 'Any' && (
                <span className="flex items-center gap-1 bg-white border border-borderCustom hover:border-gray-300 rounded-full px-3 py-1 text-body-sm font-medium shadow-sm animate-scaleIn">
                  <span>Condition: {condition}</span>
                  <button onClick={removeConditionFilter} className="text-textMuted hover:text-textPrimary text-[14px] font-bold pl-1 font-mono">×</button>
                </span>
              )}

              {/* Ratings Pills */}
              {selectedRatings.map((stars) => (
                <span key={stars} className="flex items-center gap-1 bg-white border border-borderCustom hover:border-gray-300 rounded-full px-3 py-1 text-body-sm font-medium shadow-sm animate-scaleIn">
                  <span>{stars} Stars</span>
                  <button onClick={() => removeRatingFilter(stars)} className="text-textMuted hover:text-textPrimary text-[14px] font-bold pl-1 font-mono">×</button>
                </span>
              ))}

              {/* Verified Pill */}
              {verifiedOnly && (
                <span className="flex items-center gap-1 bg-white border border-borderCustom hover:border-gray-300 rounded-full px-3 py-1 text-body-sm font-medium shadow-sm animate-scaleIn">
                  <span>Verified Only</span>
                  <button onClick={removeVerifiedFilter} className="text-textMuted hover:text-textPrimary text-[14px] font-bold pl-1 font-mono">×</button>
                </span>
              )}

              {/* Clear All Link */}
              <button
                onClick={clearAllFilters}
                className="text-primary hover:underline hover:text-primaryHover text-body-sm font-semibold ml-2 select-none"
              >
                Clear all filter
              </button>
            </div>
          )}

          {/* C. Grid / List View Layout */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-sans select-none">
              {Array.from({ length: 12 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} />
              ))}
            </div>
          ) : error ? (
            <div className="py-10">
              <ErrorMessage message={error} />
            </div>
          ) : products.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center bg-white border border-borderCustom rounded-lg p-16 text-center shadow-sm w-full font-sans">
              <span className="text-5xl mb-4 text-gray-300 select-none">🔎</span>
              <h3 className="text-[16px] font-bold text-textPrimary mb-1">No products match your criteria</h3>
              <p className="text-textSecondary text-body-sm mb-6 max-w-sm">
                Try loosening your filters, modifying search inputs, or clearing filters to see our full catalogue.
              </p>
              <button
                onClick={clearAllFilters}
                className="bg-primary hover:bg-primaryHover text-white text-body-sm font-semibold px-5 py-2.5 rounded-md transition-all shadow-sm"
              >
                Clear All Filters
              </button>
            </div>
          ) : isGridView ? (
            /* --- GRID VIEW RENDERING --- */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-sans select-none">
              {products.map((product) => {
                const isSaved = savedItems.some((item) => item.id === product.id);
                return (
                  <div
                    key={product.id}
                    onClick={() => navigate(`/products/${product.id}`)}
                    className="group relative bg-white border border-borderCustom rounded-lg shadow-card p-3 cursor-pointer hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    {/* Heart Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product);
                      }}
                      className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white shadow-card flex items-center justify-center border border-borderCustom hover:scale-105 transition-transform"
                      aria-label="Wishlist"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill={isSaved ? '#FF4D4F' : 'none'}
                        stroke={isSaved ? '#FF4D4F' : '#999999'}
                        strokeWidth={2}
                        className="w-4 h-4 transition-colors duration-200"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                      </svg>
                    </button>

                    <div>
                      {/* Centered Image */}
                      <div className="w-full h-[200px] bg-[#F7F7F7] rounded-md flex items-center justify-center p-3 relative overflow-hidden mb-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      {/* Prices row */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[16px] font-bold text-textPrimary">
                          ${product.price ? product.price.toFixed(2) : '0.00'}
                        </span>
                        {product.originalPrice && product.originalPrice !== product.price && (
                          <span className="text-[13px] text-textMuted line-through">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      {/* Rating details: orange stars + 7.5 score + 154 orders */}
                      <div className="flex items-center gap-1.5 mt-1.5 flex-wrap text-body-sm text-textSecondary select-none">
                        <div className="flex leading-none">{renderStars(product.rating)}</div>
                        <span className="text-rating font-bold text-[12px]">{product.rating * 2}</span>
                        <span className="text-textMuted text-[12px]">•</span>
                        <span className="text-textMuted text-[12px]">{product.orders || 154} orders</span>
                      </div>

                      {/* Free Shipping Tag (Green) */}
                      {product.freeShipping && (
                        <div className="mt-1.5 text-success text-[12px] font-bold select-none flex items-center gap-1">
                          <span>Free Shipping</span>
                        </div>
                      )}

                      {/* Name */}
                      <h3 className="text-[13px] text-textSecondary leading-snug mt-2 line-clamp-2 h-[36px] overflow-hidden group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* --- LIST VIEW RENDERING --- */
            <div className="flex flex-col bg-white border border-borderCustom rounded-lg divide-y divide-borderCustom shadow-sm font-sans select-none">
              {products.map((product) => {
                const isSaved = savedItems.some((item) => item.id === product.id);
                return (
                  <div
                    key={product.id}
                    onClick={() => navigate(`/products/${product.id}`)}
                    className="group flex gap-4 p-4 items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    {/* Left side: Product image (120x120px) */}
                    <div className="w-[120px] h-[120px] bg-[#F7F7F7] border border-borderCustom rounded-md flex items-center justify-center p-2 flex-shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                      />
                    </div>

                    {/* Middle: Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-body font-bold text-textPrimary group-hover:text-primary transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                      
                      {/* Price Row */}
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[16px] font-bold text-textPrimary">${product.price.toFixed(2)}</span>
                        {product.originalPrice && product.originalPrice !== product.price && (
                          <span className="text-[13px] text-textMuted line-through">${product.originalPrice.toFixed(2)}</span>
                        )}
                      </div>

                      {/* Stars / rating / score */}
                      <div className="flex items-center gap-2 mt-1.5 text-body-sm text-textSecondary select-none">
                        <div className="flex leading-none">{renderStars(product.rating)}</div>
                        <span className="text-rating font-bold text-[12px]">{product.rating * 2}</span>
                        <span className="text-textMuted">•</span>
                        <span className="text-textMuted text-[12px]">{product.orders || 154} orders</span>
                      </div>

                      {/* Description (2 lines gray) */}
                      <p className="text-textSecondary text-[13px] mt-2 line-clamp-2 leading-relaxed">
                        {product.description || 'Premium high-quality items designed for comfort, reliability, and everyday use.'}
                      </p>

                      {/* Free shipping tag */}
                      {product.freeShipping && (
                        <span className="inline-block mt-2 text-success text-[12px] font-bold">
                          Free Shipping
                        </span>
                      )}
                    </div>

                    {/* Right: Actions */}
                    <div className="flex flex-col items-end justify-between h-[120px] pl-2 flex-shrink-0">
                      {/* Wishlist Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(product);
                        }}
                        className="w-8 h-8 rounded-full bg-white shadow-card flex items-center justify-center border border-borderCustom hover:scale-105 transition-transform"
                        aria-label="Wishlist"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill={isSaved ? '#FF4D4F' : 'none'}
                          stroke={isSaved ? '#FF4D4F' : '#999999'}
                          strokeWidth={2}
                          className="w-4 h-4 transition-colors duration-200"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                      </button>

                      {/* Link to view details */}
                      <span className="text-primary hover:underline hover:text-primaryHover text-body-sm font-semibold select-none">
                        View details
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>
          )}

          {/* D. Pagination (Bottom Section) */}
          {products.length > 0 && (
            <div className="flex flex-wrap items-center justify-between mt-8 border border-borderCustom bg-white rounded-lg p-3 shadow-sm select-none font-sans text-body-sm text-textPrimary">
              
              {/* Show dropdown */}
              <div className="flex items-center gap-1">
                <span className="text-textSecondary">Show</span>
                <select
                  value={limit}
                  onChange={(e) => setLimit(Number(e.target.value))}
                  className="border border-borderCustom rounded bg-white px-2.5 py-1 text-body-sm font-medium cursor-pointer focus:outline-none"
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
              </div>

              {/* Pages indicators */}
              <div className="flex items-center gap-1.5 mt-2 sm:mt-0 font-semibold">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="w-8 h-8 rounded border border-borderCustom flex items-center justify-center text-textSecondary hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  &larr;
                </button>
                {Array.from({ length: pagination.totalPages }).map((_, idx) => {
                  const pNum = idx + 1;
                  return (
                    <button
                      key={pNum}
                      onClick={() => setPage(pNum)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${
                        page === pNum
                          ? 'bg-primary text-white'
                          : 'bg-white border border-borderCustom text-textSecondary hover:bg-gray-50'
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}
                <button
                  onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                  disabled={page === pagination.totalPages}
                  className="w-8 h-8 rounded border border-borderCustom flex items-center justify-center text-textSecondary hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  &rarr;
                </button>
              </div>
            </div>
          )}

          {/* E. Mobile list bottom section: You may also like */}
          <div className="block lg:hidden mt-8">
            <h4 className="text-body font-bold text-textPrimary mb-3.5">You may also like</h4>
            <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-none select-none">
              {dummyProducts.slice(0, 6).map((product) => (
                <div
                  key={product.id}
                  onClick={() => navigate(`/products/${product.id}`)}
                  className="bg-white border border-borderCustom rounded-lg p-3 w-[150px] flex-shrink-0 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-full h-[100px] bg-[#F7F7F7] rounded flex items-center justify-center p-1.5 mb-2 overflow-hidden">
                    <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain" />
                  </div>
                  <h5 className="text-[11px] text-textSecondary line-clamp-2 h-[32px] overflow-hidden leading-tight font-normal">
                    {product.name}
                  </h5>
                  <p className="text-[12px] font-bold text-textPrimary mt-1">${product.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>

        </section>

      </div>

      {/* --- MOBILE BOTTOM FILTER DRAWER --- */}
      {isMobileDrawerOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end font-sans">
          {/* Backdrop */}
          <div
            onClick={() => setIsMobileDrawerOpen(false)}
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
                onClick={() => setIsMobileDrawerOpen(false)}
                className="text-textMuted hover:text-textPrimary text-lg font-bold font-mono p-1"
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
                    <label key={brand} className="flex items-center gap-2 text-body-sm text-textSecondary p-2 border border-borderCustom rounded bg-gray-50 cursor-pointer">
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
                    <label key={feat} className="flex items-center gap-2 text-body-sm text-textSecondary p-2 border border-borderCustom rounded bg-gray-50 cursor-pointer">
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
                <label className="flex items-center gap-2.5 text-body-sm font-semibold text-textPrimary cursor-pointer">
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
                  setIsMobileDrawerOpen(false);
                }}
                className="flex-1 py-2.5 rounded bg-primary text-white font-bold text-body-sm hover:bg-primaryHover transition-colors"
              >
                Apply Filters
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ProductsPage;

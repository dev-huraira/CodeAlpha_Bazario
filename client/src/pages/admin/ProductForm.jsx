import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoadingButton from '../../components/LoadingButton';

const ProductForm = ({ initialValues, onSubmit, submitText = 'Save Product', title, errorMessage, loading }) => {

  const navigate = useNavigate();
  
  // Fields state
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [subcategory, setSubcategory] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [stock, setStock] = useState('');
  const [images, setImages] = useState(['']);
  const [freeShipping, setFreeShipping] = useState(false);
  const [description, setDescription] = useState('');
  const [features, setFeatures] = useState([]);
  const [badge, setBadge] = useState('');

  // Feature list input state
  const [featureInput, setFeatureInput] = useState('');

  // Categories list (all 8 allowed backend values)
  const categoriesList = [
    'Electronics',
    'Smartphones',
    'Computers',
    'Fashion',
    'Home',
    'Sports',
    'Beauty',
    'Books'
  ];

  // Populate form if initial values are provided (for Edit Mode)
  useEffect(() => {
    if (initialValues) {
      setName(initialValues.name || '');
      setCategory(initialValues.category || 'Electronics');
      setSubcategory(initialValues.subcategory || '');
      setBrand(initialValues.brand || '');
      setPrice(initialValues.price !== undefined ? initialValues.price.toString() : '');
      setOriginalPrice(initialValues.originalPrice !== undefined ? initialValues.originalPrice.toString() : '');
      setStock(initialValues.stock !== undefined ? initialValues.stock.toString() : '');
      setImages(initialValues.images && initialValues.images.length > 0 ? [...initialValues.images] : ['']);
      setFreeShipping(initialValues.freeShipping || false);
      setDescription(initialValues.description || '');
      setFeatures(initialValues.features || []);
      setBadge(initialValues.badge || '');
    }
  }, [initialValues]);

  // Image manipulation handlers
  const handleAddImageInput = (e) => {
    e.preventDefault();
    if (images.length < 5) {
      setImages([...images, '']);
    }
  };

  const handleRemoveImageInput = (index) => {
    if (images.length > 1) {
      const updated = [...images];
      updated.splice(index, 1);
      setImages(updated);
    }
  };

  const handleImageChange = (index, value) => {
    const updated = [...images];
    updated[index] = value;
    setImages(updated);
  };

  // Feature list handlers
  const handleAddFeature = (e) => {
    e.preventDefault();
    if (featureInput.trim()) {
      setFeatures([...features, featureInput.trim()]);
      setFeatureInput('');
    }
  };

  const handleRemoveFeature = (index) => {
    const updated = [...features];
    updated.splice(index, 1);
    setFeatures(updated);
  };

  // Discount percentage calculator
  const getDiscountPercentage = () => {
    const p = parseFloat(price);
    const op = parseFloat(originalPrice);
    if (!isNaN(p) && !isNaN(op) && op > p && op > 0) {
      return Math.round(((op - p) / op) * 100);
    }
    return 0;
  };

  const discount = getDiscountPercentage();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Clean image URLs (remove empty elements)
    const cleanedImages = images.filter(url => url.trim() !== '');

    const formData = {
      name: name.trim(),
      category,
      subcategory: subcategory.trim() || undefined,
      brand: brand.trim() || undefined,
      price: parseFloat(price),
      originalPrice: parseFloat(originalPrice),
      stock: parseInt(stock, 10),
      images: cleanedImages,
      freeShipping,
      description: description.trim(),
      features,
      badge: badge.trim() || undefined,
    };

    onSubmit(formData);
  };

  return (
    <div className="max-w-[800px] mx-auto bg-white rounded-lg shadow-card border border-borderCustom p-6">
      
      {/* Title */}
      <h2 className="text-section font-bold text-textPrimary mb-6 border-b border-borderCustom pb-3">
        {title}
      </h2>

      {/* API Error Red Banner */}
      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-danger px-4 py-3 rounded-lg mb-6 text-body-sm font-semibold flex items-start gap-2.5">
          <span className="text-base leading-none">⚠️</span>
          <div className="flex-1">
            <span className="block font-bold">Failed to save product:</span>
            {Array.isArray(errorMessage) ? (
              <ul className="list-disc pl-5 mt-1.5 font-normal">
                {errorMessage.map((err, idx) => <li key={idx}>{err}</li>)}
              </ul>
            ) : (
              <span className="font-normal block mt-1">{errorMessage}</span>
            )}
          </div>
        </div>
      )}

      {/* Form Grid */}
      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Name (Full Width) */}
        <div>
          <label className="block text-body-sm font-bold text-textPrimary mb-1.5">
            Product Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Sony WH-1000XM5 Headphones"
            className="w-full px-3 py-2 border border-borderCustom rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-body-sm"
          />
        </div>

        {/* Category, Subcategory, Brand Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Category Dropdown */}
          <div>
            <label className="block text-body-sm font-bold text-textPrimary mb-1.5">
              Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-borderCustom rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-body-sm bg-white"
            >
              {categoriesList.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Subcategory */}
          <div>
            <label className="block text-body-sm font-bold text-textPrimary mb-1.5">
              Subcategory
            </label>
            <input
              type="text"
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              placeholder="e.g. Audio"
              className="w-full px-3 py-2 border border-borderCustom rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-body-sm"
            />
          </div>

          {/* Brand */}
          <div>
            <label className="block text-body-sm font-bold text-textPrimary mb-1.5">
              Brand
            </label>
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="e.g. Sony"
              className="w-full px-3 py-2 border border-borderCustom rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-body-sm"
            />
          </div>
        </div>

        {/* Prices & Stock Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
          {/* Price */}
          <div>
            <label className="block text-body-sm font-bold text-textPrimary mb-1.5">
              Price ($) *
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 57.70"
              className="w-full px-3 py-2 border border-borderCustom rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-body-sm"
            />
            {/* Live Preview */}
            {discount > 0 && (
              <span className="text-success text-[12px] font-bold mt-1 block">
                🟢 You're offering {discount}% off
              </span>
            )}
          </div>

          {/* Original Price */}
          <div>
            <label className="block text-body-sm font-bold text-textPrimary mb-1.5">
              Original Price ($) *
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              required
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              placeholder="e.g. 128.00"
              className="w-full px-3 py-2 border border-borderCustom rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-body-sm"
            />
          </div>

          {/* Stock Quantity */}
          <div>
            <label className="block text-body-sm font-bold text-textPrimary mb-1.5">
              Stock Quantity *
            </label>
            <input
              type="number"
              min="0"
              required
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              placeholder="e.g. 20"
              className="w-full px-3 py-2 border border-borderCustom rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-body-sm"
            />
          </div>
        </div>

        {/* Image URLs Input Fields (dynamically up to 5) */}
        <div>
          <label className="block text-body-sm font-bold text-textPrimary mb-1.5">
            Image URLs * (Min 1, Max 5)
          </label>
          <div className="space-y-2">
            {images.map((image, index) => (
              <div key={index} className="flex gap-2 items-center">
                <span className="text-textSecondary text-body-sm w-4">{index + 1}.</span>
                <input
                  type="url"
                  required={index === 0}
                  value={image}
                  onChange={(e) => handleImageChange(index, e.target.value)}
                  placeholder="https://example.com/product-image.jpg"
                  className="flex-1 px-3 py-2 border border-borderCustom rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-body-sm"
                />
                {images.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveImageInput(index)}
                    className="p-2 text-danger hover:bg-red-50 rounded transition-colors text-subtitle font-bold focus:outline-none"
                    title="Remove Image"
                  >
                    &times;
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Add Another Image Button */}
          {images.length < 5 && (
            <button
              onClick={handleAddImageInput}
              className="mt-2 text-primary hover:text-primaryHover hover:underline text-[12px] font-semibold flex items-center gap-1 focus:outline-none select-none"
            >
              <span>➕</span>
              <span>Add another image</span>
            </button>
          )}
        </div>

        {/* Free Shipping & Badge Text */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          {/* Free Shipping Toggle */}
          <div className="pt-2">
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input
                type="checkbox"
                checked={freeShipping}
                onChange={(e) => setFreeShipping(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              <span className="ml-3 text-body-sm font-semibold text-textSecondary">
                Free Shipping
              </span>
            </label>
          </div>

          {/* Badge text */}
          <div>
            <label className="block text-body-sm font-bold text-textPrimary mb-1.5">
              Badge Text
            </label>
            <input
              type="text"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              placeholder="e.g. -25% or HOT"
              className="w-full px-3 py-2 border border-borderCustom rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-body-sm"
            />
          </div>
        </div>

        {/* Description (Full Width, 4 rows) */}
        <div>
          <label className="block text-body-sm font-bold text-textPrimary mb-1.5">
            Description *
          </label>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Provide a detailed description of the product features, specifications, and attributes..."
            className="w-full px-3 py-2 border border-borderCustom rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-body-sm"
          />
        </div>

        {/* Features Input (Dynamically added list) */}
        <div>
          <label className="block text-body-sm font-bold text-textPrimary mb-1.5">
            Product Features
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={featureInput}
              onChange={(e) => setFeatureInput(e.target.value)}
              placeholder="e.g. Industry-leading noise canceling wireless headphones"
              className="flex-1 px-3 py-2 border border-borderCustom rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-body-sm"
            />
            <button
              type="button"
              onClick={handleAddFeature}
              className="bg-gray-100 hover:bg-gray-200 border border-borderCustom text-textPrimary px-4 rounded font-semibold text-body-sm transition-colors focus:outline-none select-none"
            >
              Add
            </button>
          </div>

          {/* Features Tag/Item List */}
          {features.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between bg-gray-50 border border-borderCustom rounded px-3 py-2 text-body-sm text-textPrimary"
                >
                  <span className="flex-1 pr-3">{feat}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(idx)}
                    className="text-danger hover:text-red-700 font-extrabold focus:outline-none text-base leading-none"
                    title="Remove feature"
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Bottom Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t border-borderCustom">
          <button
            type="button"
            onClick={() => navigate('/admin/products')}
            className="px-4 py-2 border border-borderCustom rounded text-body-sm font-semibold text-textSecondary hover:bg-gray-50 hover:text-textPrimary transition-all select-none"
          >
            Cancel
          </button>
          <LoadingButton
            type="submit"
            loading={loading}
            className="px-5 py-2 bg-primary hover:bg-primaryHover text-white rounded text-body-sm font-semibold transition-all shadow-sm select-none"
          >
            {submitText}
          </LoadingButton>
        </div>

      </form>
    </div>
  );
};

export default ProductForm;

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getAllProducts, deleteProduct } from '../../api';
import { useToast } from '../../context/ToastContext';
import LoadingSpinner from '../../components/LoadingSpinner';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const { showToast } = useToast();
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getAllProducts({ includeInactive: 'true', limit: 1000 });
      if (data.success && data.products) {
        setProducts(data.products);
      } else {
        setError('Failed to load products list.');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Error occurred while loading products.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDeleteClick = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete product "${name}"?`)) {
      try {
        const res = await deleteProduct(id);
        if (res.success) {
          showToast('Product soft-deleted successfully!', 'success');
          fetchProducts();
        } else {
          showToast(res.message || 'Failed to delete product.', 'error');
        }
      } catch (err) {
        console.error(err);
        showToast(err.response?.data?.message || 'Error deleting product.', 'error');
      }
    }
  };

  // Filter products by search query in real-time
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Area */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-page font-bold text-textPrimary">All Products</h1>
          <p className="text-textSecondary text-body-sm">Manage, search, and edit your store inventory.</p>
        </div>
        <Link
          to="/admin/products/add"
          className="bg-primary hover:bg-primaryHover text-white px-5 py-2.5 rounded-lg text-body-sm font-semibold transition-colors shadow-sm flex items-center gap-2 select-none"
        >
          <span>➕</span>
          <span>Add Product</span>
        </Link>
      </div>

      {/* Search Bar & Stats summary */}
      <div className="bg-white rounded-lg shadow-card border border-borderCustom p-4 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-textSecondary text-body">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search products by name in real-time..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-borderCustom rounded-lg text-body-sm bg-[#F9F9F9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-textSecondary hover:text-textPrimary"
            >
              &times;
            </button>
          )}
        </div>

        {/* Counter Summary */}
        <div className="text-body-sm font-medium text-textSecondary flex items-center gap-2">
          <span>Found</span>
          <span className="bg-blue-50 text-primary px-2.5 py-0.5 rounded-full border border-blue-100 font-bold">
            {filteredProducts.length}
          </span>
          <span>{filteredProducts.length === 1 ? 'product' : 'products'}</span>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white rounded-lg shadow-card border border-borderCustom p-5">
        {error && (
          <div className="bg-red-50 border border-red-200 text-danger p-4 rounded-lg mb-4 text-body-sm">
            {error}
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 text-textSecondary text-body-sm">
            {searchQuery ? 'No products match your search query.' : 'No products in database yet.'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-borderCustom text-textSecondary text-body-sm bg-gray-50">
                  <th className="py-3 px-4 font-semibold w-16">#</th>
                  <th className="py-3 px-4 font-semibold w-20">Image</th>
                  <th className="py-3 px-4 font-semibold">Name</th>
                  <th className="py-3 px-4 font-semibold">Category</th>
                  <th className="py-3 px-4 font-semibold">Price</th>
                  <th className="py-3 px-4 font-semibold w-24">Stock</th>
                  <th className="py-3 px-4 font-semibold w-28">Status</th>
                  <th className="py-3 px-4 font-semibold w-28 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderCustom text-body-sm text-textPrimary">
                {filteredProducts.map((product, idx) => (
                  <tr key={product._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-textSecondary">{idx + 1}</td>
                    <td className="py-3.5 px-4">
                      <img
                        src={product.images && product.images[0] ? product.images[0] : 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80'}
                        alt={product.name}
                        loading="lazy"
                        className="w-10 h-10 object-cover rounded-[4px] border border-borderCustom bg-gray-50 opacity-0 transition-opacity duration-300"
                        onLoad={(e) => e.target.classList.remove('opacity-0')}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                        }}
                      />
                    </td>
                    <td className="py-3.5 px-4 font-semibold max-w-[240px] truncate" title={product.name}>
                      {product.name}
                    </td>
                    <td className="py-3.5 px-4 text-textSecondary">{product.category}</td>
                    <td className="py-3.5 px-4 font-semibold">${product.price.toFixed(2)}</td>
                    <td className="py-3.5 px-4">
                      <span className={product.stock < 5 ? 'text-accent font-semibold' : ''}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {product.isActive ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E6F7FF] text-[#1677FF]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF]"></span>
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gray-100 text-textSecondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-textSecondary"></span>
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex justify-center gap-3">
                        {/* Edit Button */}
                        <button
                          onClick={() => navigate(`/admin/products/edit/${product._id}`)}
                          className="p-1.5 text-primary hover:bg-blue-50 rounded transition-colors"
                          title="Edit Product"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </button>
                        {/* Delete Button */}
                        <button
                          onClick={() => handleDeleteClick(product._id, product.name)}
                          className={`p-1.5 rounded transition-colors ${
                            product.isActive 
                              ? 'text-danger hover:bg-red-50' 
                              : 'text-gray-300 cursor-not-allowed'
                          }`}
                          disabled={!product.isActive}
                          title={product.isActive ? "Delete Product" : "Already Deleted"}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProducts;

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllProducts, deleteProduct, getAllOrders, getOrderStats } from '../../api';
import { useToast } from '../../context/ToastContext';
import LoadingSpinner from '../../components/LoadingSpinner';
import OrderStatusBadge from '../../components/OrderStatusBadge';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orderStats, setOrderStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { showToast } = useToast();
  const navigate = useNavigate();

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      // Fetch up to 1000 items to do calculations in client memory
      const data = await getAllProducts({ includeInactive: 'true', limit: 1000 });
      if (data.success && data.products) {
        setProducts(data.products);
      } else {
        setError('Failed to fetch dashboard data.');
        return;
      }

      // Fetch order stats
      const statsRes = await getOrderStats();
      if (statsRes.success) {
        setOrderStats(statsRes.stats);
      }

      // Fetch recent orders
      const ordersRes = await getAllOrders({ limit: 5 });
      if (ordersRes.success) {
        setRecentOrders(ordersRes.orders || []);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Error occurred while loading data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleDeleteClick = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete product "${name}"?`)) {
      try {
        const res = await deleteProduct(id);
        if (res.success) {
          showToast('Product soft-deleted successfully!', 'success');
          fetchDashboardData();
        } else {
          showToast(res.message || 'Failed to delete product.', 'error');
        }
      } catch (err) {
        console.error(err);
        showToast(err.response?.data?.message || 'Error deleting product.', 'error');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-danger p-4 rounded-lg">
        <h3 className="font-bold text-subtitle">Error Loading Dashboard</h3>
        <p className="text-body-sm">{error}</p>
        <button
          onClick={fetchDashboardData}
          className="mt-3 bg-danger text-white px-4 py-2 rounded text-body-sm hover:opacity-90 font-medium"
        >
          Retry
        </button>
      </div>
    );
  }

  // Calculate statistics
  const totalCount = products.length;
  const activeCount = products.filter(p => p.isActive).length;
  const lowStockCount = products.filter(p => p.isActive && p.stock < 5).length;
  const inactiveCount = products.filter(p => !p.isActive).length;

  // Get recent 5 products
  const recentProducts = products.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-page font-bold text-textPrimary">Dashboard Overview</h1>
        <p className="text-textSecondary text-body-sm">Welcome to your admin control center.</p>
      </div>

      {/* Product Stats Row */}
      <div>
        <h2 className="text-body font-bold text-textSecondary uppercase tracking-wider mb-3 select-none text-xs">Inventory Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Total Products */}
          <div className="bg-white rounded-lg shadow-card border border-borderCustom p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-full flex items-center justify-center text-primary text-section">
              📦
            </div>
            <div>
              <div className="text-textSecondary text-body-sm font-medium">Total Products</div>
              <div className="text-[28px] font-extrabold text-textPrimary leading-tight">{totalCount}</div>
            </div>
          </div>

          {/* Card 2: Active Products */}
          <div className="bg-white rounded-lg shadow-card border border-borderCustom p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-green-50 border border-green-100 rounded-full flex items-center justify-center text-success text-section">
              ✅
            </div>
            <div>
              <div className="text-textSecondary text-body-sm font-medium">Active Products</div>
              <div className="text-[28px] font-extrabold text-textPrimary leading-tight">{activeCount}</div>
            </div>
          </div>

          {/* Card 3: Low Stock */}
          <div className="bg-white rounded-lg shadow-card border border-borderCustom p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-orange-50 border border-orange-100 rounded-full flex items-center justify-center text-accent text-section">
              ⚠️
            </div>
            <div>
              <div className="text-textSecondary text-body-sm font-medium">Low Stock (&lt;5)</div>
              <div className="text-[28px] font-extrabold text-textPrimary leading-tight">{lowStockCount}</div>
            </div>
          </div>

          {/* Card 4: Inactive */}
          <div className="bg-white rounded-lg shadow-card border border-borderCustom p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-red-50 border border-red-100 rounded-full flex items-center justify-center text-danger text-section">
              🗑️
            </div>
            <div>
              <div className="text-textSecondary text-body-sm font-medium">Inactive Products</div>
              <div className="text-[28px] font-extrabold text-textPrimary leading-tight">{inactiveCount}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Stats Row */}
      <div>
        <h2 className="text-body font-bold text-textSecondary uppercase tracking-wider mb-3 select-none text-xs">Order & Sales Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Total Orders */}
          <div className="bg-white rounded-lg shadow-card border border-borderCustom p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-full flex items-center justify-center text-primary text-section">
              📋
            </div>
            <div>
              <div className="text-textSecondary text-body-sm font-medium">Total Orders</div>
              <div className="text-[28px] font-extrabold text-textPrimary leading-tight">{orderStats?.totalOrders || 0}</div>
            </div>
          </div>

          {/* Card 2: Total Revenue */}
          <div className="bg-white rounded-lg shadow-card border border-borderCustom p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-green-50 border border-green-100 rounded-full flex items-center justify-center text-success text-section">
              💰
            </div>
            <div>
              <div className="text-textSecondary text-body-sm font-medium">Total Revenue</div>
              <div className="text-[28px] font-extrabold text-textPrimary leading-tight">
                ${(orderStats?.totalRevenue || 0).toFixed(2)}
              </div>
            </div>
          </div>

          {/* Card 3: Pending Orders */}
          <Link 
            to="/admin/orders?status=pending"
            className="bg-white rounded-lg shadow-card border border-borderCustom p-5 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer block"
          >
            <div className="w-12 h-12 bg-orange-50 border border-orange-100 rounded-full flex items-center justify-center text-accent text-section animate-pulse">
              ⏳
            </div>
            <div>
              <div className="text-textSecondary text-body-sm font-medium">Pending Orders</div>
              <div className="text-[28px] font-extrabold text-textPrimary leading-tight">{orderStats?.pendingOrders || 0}</div>
            </div>
          </Link>

          {/* Card 4: Orders Shipped */}
          <div className="bg-white rounded-lg shadow-card border border-borderCustom p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-cyan-50 border border-cyan-100 rounded-full flex items-center justify-center text-cyan-600 text-section">
              🚚
            </div>
            <div>
              <div className="text-textSecondary text-body-sm font-medium">Orders Shipped</div>
              <div className="text-[28px] font-extrabold text-textPrimary leading-tight">{orderStats?.shippedOrders || 0}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Products section */}
      <div className="bg-white rounded-lg shadow-card border border-borderCustom p-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-subtitle font-bold text-textPrimary">Recent Products</h2>
          <Link
            to="/admin/products"
            className="text-body-sm font-semibold text-primary hover:text-primaryHover transition-colors hover:underline"
          >
            View All Products
          </Link>
        </div>

        {recentProducts.length === 0 ? (
          <div className="text-center py-8 text-textSecondary text-body-sm">
            No products found. Add your first product to see it here!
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
                {recentProducts.map((product, idx) => (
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
                    <td className="py-3.5 px-4 font-semibold max-w-[200px] truncate" title={product.name}>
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
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#E6F7FF] text-[#1677FF]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1677FF]"></span>
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-bold bg-gray-100 text-textSecondary">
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

      {/* Recent Orders section */}
      <div className="bg-white rounded-lg shadow-card border border-borderCustom p-5">
        <div className="flex justify-between items-center mb-4 select-none">
          <h2 className="text-subtitle font-bold text-textPrimary">Recent Orders</h2>
          <Link
            to="/admin/orders"
            className="text-body-sm font-semibold text-primary hover:text-primaryHover transition-colors hover:underline"
          >
            View All Orders
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="text-center py-8 text-textSecondary text-body-sm">
            No orders found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-borderCustom text-textSecondary text-body-sm bg-gray-50 select-none">
                  <th className="py-3 px-4 font-semibold">Order #</th>
                  <th className="py-3 px-4 font-semibold">Customer</th>
                  <th className="py-3 px-4 font-semibold">Total</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold">Date</th>
                  <th className="py-3 px-4 font-semibold text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderCustom text-body-sm text-textPrimary">
                {recentOrders.map((order) => {
                  const orderId = order._id || order.id;
                  return (
                    <tr key={orderId} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-[#1677FF]">{order.orderNumber}</td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold">{order.user?.name || 'Guest User'}</p>
                        <p className="text-[11px] text-textSecondary">{order.user?.email || 'N/A'}</p>
                      </td>
                      <td className="py-3.5 px-4 font-bold">${order.pricing.total.toFixed(2)}</td>
                      <td className="py-3.5 px-4">
                        <OrderStatusBadge status={order.orderStatus} />
                      </td>
                      <td className="py-3.5 px-4 text-textSecondary">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <Link
                          to={`/admin/orders/${orderId}`}
                          className="text-primary hover:underline font-semibold text-xs"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

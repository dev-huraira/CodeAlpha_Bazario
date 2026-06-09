import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getAllOrders, getOrderStats } from '../../api';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import LoadingSpinner from '../../components/LoadingSpinner';

const AdminOrders = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Pagination & Filters
  const [page, setPage] = useState(parseInt(searchParams.get('page'), 10) || 1);
  const [totalPages, setTotalPages] = useState(1);
  const [count, setCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [activeTab, setActiveTab] = useState(searchParams.get('status') || 'all');

  const statusTabs = [
    { key: 'all', label: 'All', countKey: 'totalOrders' },
    { key: 'pending', label: 'Pending', countKey: 'pendingOrders' },
    { key: 'confirmed', label: 'Confirmed', countKey: 'confirmedOrders' },
    { key: 'processing', label: 'Processing', countKey: 'processingOrders' },
    { key: 'shipped', label: 'Shipped', countKey: 'shippedOrders' },
    { key: 'delivered', label: 'Delivered', countKey: 'deliveredOrders' },
    { key: 'cancelled', label: 'Cancelled', countKey: 'cancelledOrders' }
  ];

  const fetchStats = async () => {
    try {
      const data = await getOrderStats();
      if (data.success && data.stats) {
        setStats(data.stats);
      }
    } catch (err) {
      console.error('Error fetching admin order stats:', err);
    }
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError('');
      
      const params = {
        page,
        limit: 10
      };
      if (activeTab !== 'all') {
        params.status = activeTab;
      }
      if (searchQuery.trim()) {
        params.search = searchQuery.trim();
      }

      const data = await getAllOrders(params);
      if (data.success) {
        setOrders(data.orders || []);
        setCount(data.count || 0);
        setTotalPages(data.pagination?.totalPages || 1);
      } else {
        setError('Failed to fetch orders list.');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Error occurred while loading orders.');
    } finally {
      setLoading(false);
    }
  };

  // Sync searchParams with state
  useEffect(() => {
    fetchOrders();
    fetchStats();
  }, [page, activeTab, searchQuery]);

  const handleTabChange = (tabKey) => {
    setActiveTab(tabKey);
    setPage(1);
    
    // Update URL params
    const nextParams = new URLSearchParams(searchParams);
    if (tabKey === 'all') {
      nextParams.delete('status');
    } else {
      nextParams.set('status', tabKey);
    }
    nextParams.set('page', '1');
    setSearchParams(nextParams);
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    setPage(1);
    
    const nextParams = new URLSearchParams(searchParams);
    if (val.trim()) {
      nextParams.set('search', val.trim());
    } else {
      nextParams.delete('search');
    }
    nextParams.set('page', '1');
    setSearchParams(nextParams);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', nextPage.toString());
    setSearchParams(nextParams);
  };

  const getTabBadgeCount = (tab) => {
    if (!stats) return 0;
    return stats[tab.countKey] || 0;
  };

  const showingFrom = count === 0 ? 0 : (page - 1) * 10 + 1;
  const showingTo = Math.min(page * 10, count);

  return (
    <div className="space-y-6 font-sans text-textPrimary select-none">
      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-page font-bold text-textPrimary">All Orders</h1>
          <p className="text-textSecondary text-body-sm">
            Total {count} customer {count === 1 ? 'order' : 'orders'} found.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-textSecondary text-body select-none">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search by order number..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-9 pr-4 py-2 border border-borderCustom rounded-lg text-body-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                const nextParams = new URLSearchParams(searchParams);
                nextParams.delete('search');
                setSearchParams(nextParams);
              }}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-textSecondary hover:text-textPrimary"
            >
              &times;
            </button>
          )}
        </div>
      </div>

      {/* FILTER TABS */}
      <div className="border-b border-borderCustom flex gap-6 overflow-x-auto scrollbar-none pb-0">
        {statusTabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const tabCount = getTabBadgeCount(tab);
          return (
            <button
              key={tab.key}
              onClick={() => handleTabChange(tab.key)}
              className={`pb-3 border-b-2 text-body-sm font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 focus:outline-none ${
                isActive
                  ? 'border-[#1677FF] text-[#1677FF]'
                  : 'border-transparent text-textSecondary hover:text-textPrimary'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-2 py-0.5 text-[10px] rounded-full font-bold ${
                isActive ? 'bg-[#1677FF]/10 text-[#1677FF]' : 'bg-gray-100 text-textSecondary'
              }`}>
                {tabCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* TABLE / CARD VIEW */}
      {loading ? (
        <div className="flex justify-center items-center min-h-[300px]">
          <LoadingSpinner />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-danger p-4 rounded-lg text-body-sm font-semibold">
          {error}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white border border-borderCustom rounded-lg p-12 text-center text-textSecondary text-body-sm">
          No orders matching current criteria were found.
        </div>
      ) : (
        <>
          {/* DESKTOP TABLE */}
          <div className="hidden lg:block bg-white border border-borderCustom rounded-lg shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-borderCustom text-textSecondary text-body-sm bg-gray-50/50 select-none">
                    <th className="py-3 px-4 font-semibold">Order #</th>
                    <th className="py-3 px-4 font-semibold">Customer</th>
                    <th className="py-3 px-4 font-semibold">Items Preview</th>
                    <th className="py-3 px-4 font-semibold">Total Price</th>
                    <th className="py-3 px-4 font-semibold">Payment Method</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold">Date</th>
                    <th className="py-3 px-4 font-semibold text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderCustom text-body-sm text-textPrimary">
                  {orders.map((order) => {
                    const orderId = order._id || order.id;
                    const customerName = order.user?.name || 'Guest User';
                    const customerEmail = order.user?.email || 'N/A';
                    const totalQty = order.items.reduce((acc, i) => acc + i.quantity, 0);

                    return (
                      <tr key={orderId} className="hover:bg-gray-50/30 transition-colors">
                        {/* Order Number */}
                        <td className="py-4 px-4 font-bold text-[#1677FF]">
                          {order.orderNumber}
                        </td>
                        
                        {/* Customer */}
                        <td className="py-4 px-4">
                          <p className="font-semibold">{customerName}</p>
                          <p className="text-[11px] text-textSecondary">{customerEmail}</p>
                        </td>

                        {/* Items Preview */}
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-1.5">
                            {order.items.slice(0, 3).map((item, index) => (
                              <img
                                key={index}
                                src={item.image || 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80'}
                                alt={item.name}
                                loading="lazy"
                                className="w-8 h-8 object-cover border border-borderCustom rounded-[4px] bg-gray-50 opacity-0 transition-opacity duration-300"
                                title={item.name}
                                onLoad={(e) => e.target.classList.remove('opacity-0')}
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                                }}
                              />
                            ))}
                            {order.items.length > 3 && (
                              <span className="text-[10px] font-bold bg-gray-100 border px-1.5 py-1 rounded text-textSecondary">
                                +{order.items.length - 3}
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-textMuted mt-1">{totalQty} {totalQty === 1 ? 'item' : 'items'}</p>
                        </td>

                        {/* Total Price */}
                        <td className="py-4 px-4 font-bold text-textPrimary">
                          ${order.pricing.total.toFixed(2)}
                        </td>

                        {/* Payment Method */}
                        <td className="py-4 px-4 uppercase text-[10px] font-bold tracking-wider text-textSecondary">
                          <span className="bg-gray-100 border border-gray-200 px-2 py-0.5 rounded-full select-none">
                            {order.paymentMethod}
                          </span>
                        </td>

                        {/* Status */}
                        <td className="py-4 px-4">
                          <OrderStatusBadge status={order.orderStatus} />
                        </td>

                        {/* Date */}
                        <td className="py-4 px-4 text-textSecondary text-[12px]">
                          {new Date(order.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-4">
                          <div className="flex items-center justify-center gap-2">
                            {/* View Button */}
                            <button
                              onClick={() => navigate(`/admin/orders/${orderId}`)}
                              className="p-1.5 text-primary hover:bg-blue-50 rounded-md transition-colors"
                              title="View Details"
                            >
                              🔍
                            </button>
                            
                            {/* Update Status Button */}
                            <button
                              onClick={() => navigate(`/admin/orders/${orderId}`)}
                              className="p-1.5 text-[#FA8C16] hover:bg-orange-50 rounded-md transition-colors font-semibold"
                              title="Update Status"
                            >
                              ⚙️
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* MOBILE CARDS */}
          <div className="lg:hidden space-y-4">
            {orders.map((order) => {
              const orderId = order._id || order.id;
              const customerName = order.user?.name || 'Guest User';
              const totalQty = order.items.reduce((acc, i) => acc + i.quantity, 0);

              return (
                <div 
                  key={orderId}
                  onClick={() => navigate(`/admin/orders/${orderId}`)}
                  className="bg-white border border-borderCustom rounded-lg shadow-card p-4 hover:shadow-md transition-shadow cursor-pointer space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-borderCustom pb-2.5">
                    <span className="font-bold text-body-sm text-[#1677FF]">
                      {order.orderNumber}
                    </span>
                    <OrderStatusBadge status={order.orderStatus} />
                  </div>

                  <div className="text-xs text-textSecondary space-y-1">
                    <p>Customer: <strong className="text-textPrimary">{customerName}</strong></p>
                    <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                    <p>Total: <strong className="text-textPrimary font-bold">${order.pricing.total.toFixed(2)}</strong> ({totalQty} {totalQty === 1 ? 'item' : 'items'})</p>
                    <p>Payment: <strong className="text-textPrimary uppercase">{order.paymentMethod}</strong></p>
                  </div>

                  <div className="flex items-center justify-between pt-2 gap-3" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => navigate(`/admin/orders/${orderId}`)}
                      className="flex-1 py-1.5 border border-primary text-primary hover:bg-blue-50 text-[11px] font-bold rounded-lg transition-colors focus:outline-none"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => navigate(`/admin/orders/${orderId}`)}
                      className="flex-1 py-1.5 border border-[#FA8C16] text-[#FA8C16] hover:bg-orange-50 text-[11px] font-bold rounded-lg transition-colors focus:outline-none"
                    >
                      Update Status
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-borderCustom p-4 rounded-lg shadow-sm select-none">
              <span className="text-body-sm font-semibold text-textSecondary">
                Showing {showingFrom}-{showingTo} of {count} orders
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => handlePageChange(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className={`px-4 py-2 border text-[12px] font-bold rounded-lg transition-colors focus:outline-none ${
                    page === 1
                      ? 'border-gray-200 text-gray-300 cursor-not-allowed bg-gray-50'
                      : 'border-borderCustom text-textPrimary hover:bg-gray-50'
                  }`}
                >
                  Previous
                </button>
                <button
                  onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className={`px-4 py-2 border text-[12px] font-bold rounded-lg transition-colors focus:outline-none ${
                    page === totalPages
                      ? 'border-gray-200 text-gray-300 cursor-not-allowed bg-gray-50'
                      : 'border-borderCustom text-textPrimary hover:bg-gray-50'
                  }`}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AdminOrders;

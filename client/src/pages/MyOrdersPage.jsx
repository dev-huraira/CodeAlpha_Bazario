import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getMyOrders, cancelMyOrder } from '../api';
import { useToast } from '../context/ToastContext';
import OrderStatusBadge from '../components/OrderStatusBadge';
import ConfirmModal from '../components/ConfirmModal';
import LoadingSpinner from '../components/LoadingSpinner';

const MyOrdersPage = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [orders, setOrders] = useState([]);
  const [allOrdersForCount, setAllOrdersForCount] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Pagination & Filtering state
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [count, setCount] = useState(0);
  const [activeTab, setActiveTab] = useState('all');

  // Cancel order modal state
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [orderToCancel, setOrderToCancel] = useState(null);
  const [cancelLoading, setCancelLoading] = useState(false);

  const statusTabs = [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'confirmed', label: 'Confirmed' },
    { key: 'processing', label: 'Processing' },
    { key: 'shipped', label: 'Shipped' },
    { key: 'delivered', label: 'Delivered' },
    { key: 'cancelled', label: 'Cancelled' }
  ];

  // Fetch counts from a large retrieval of all orders
  const fetchAllOrdersForCounts = async () => {
    try {
      const data = await getMyOrders({ limit: 1000 });
      if (data.success && data.orders) {
        setAllOrdersForCount(data.orders);
      }
    } catch (err) {
      console.error('Error fetching order counts:', err);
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

      const data = await getMyOrders(params);
      if (data.success) {
        setOrders(data.orders || []);
        setCount(data.count || 0);
        setTotalPages(data.pagination?.totalPages || 1);
      } else {
        setError('Failed to fetch orders.');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Error occurred while loading orders.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllOrdersForCounts();
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [page, activeTab]);

  const handleTabChange = (tabKey) => {
    setActiveTab(tabKey);
    setPage(1);
  };

  const handleCancelClick = (e, order) => {
    e.stopPropagation();
    setOrderToCancel(order);
    setCancelModalOpen(true);
  };

  const handleConfirmCancel = async () => {
    if (!orderToCancel) return;
    setCancelLoading(true);
    try {
      const orderId = orderToCancel._id || orderToCancel.id;
      const res = await cancelMyOrder(orderId);
      if (res.success) {
        showToast('Order cancelled successfully!', 'success');
        setCancelModalOpen(false);
        setOrderToCancel(null);
        // Refresh orders and counts
        fetchOrders();
        fetchAllOrdersForCounts();
      } else {
        showToast(res.message || 'Failed to cancel order.', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Error occurred while cancelling order.', 'error');
    } finally {
      setCancelLoading(false);
    }
  };

  const getTabCount = (statusKey) => {
    if (statusKey === 'all') return allOrdersForCount.length;
    return allOrdersForCount.filter((o) => o.orderStatus === statusKey).length;
  };

  const getPaymentLabel = (method) => {
    const config = {
      cod: 'Cash on Delivery',
      card: 'Credit/Debit Card',
      paypal: 'PayPal'
    };
    return config[method] || method;
  };

  // Pagination boundaries
  const showingFrom = count === 0 ? 0 : (page - 1) * 10 + 1;
  const showingTo = Math.min(page * 10, count);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 font-sans text-textPrimary select-none">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-page font-bold text-textPrimary">My Orders</h1>
        <p className="text-textSecondary text-body-sm mt-1">
          You have <span className="font-bold text-primary">{count}</span> {count === 1 ? 'order' : 'orders'} {activeTab !== 'all' && `marked as ${activeTab}`}
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="border-b border-borderCustom mb-6 overflow-x-auto scrollbar-none flex gap-6">
        {statusTabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const tabCount = getTabCount(tab.key);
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
              <span className={`px-2 py-0.5 text-[10px] rounded-full font-bold select-none ${
                isActive ? 'bg-[#1677FF]/10 text-[#1677FF]' : 'bg-gray-100 text-textSecondary'
              }`}>
                {tabCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main List */}
      {loading ? (
        <div className="flex justify-center items-center min-h-[300px]">
          <LoadingSpinner />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-danger p-4 rounded-lg text-body-sm font-semibold mb-6">
          ⚠️ {error}
        </div>
      ) : orders.length === 0 ? (
        // Empty State
        <div className="flex flex-col items-center justify-center py-16 bg-white border border-borderCustom rounded-xl shadow-card text-center max-w-2xl mx-auto">
          <span className="text-[64px] mb-4 select-none animate-pulse">📦</span>
          <h3 className="text-subtitle font-bold text-textPrimary mb-1">No orders yet</h3>
          <p className="text-textSecondary text-body-sm max-w-sm mb-6">
            Start shopping and your orders will appear here.
          </p>
          <Link
            to="/products"
            className="bg-primary hover:bg-primaryHover text-white px-6 py-2.5 rounded-lg text-body-sm font-semibold transition-colors shadow-sm"
          >
            Shop Now
          </Link>
        </div>
      ) : (
        // Order Cards List
        <div className="space-y-4">
          {orders.map((order) => {
            const orderId = order._id || order.id;
            const canCancel = order.orderStatus === 'pending' || order.orderStatus === 'confirmed';
            
            return (
              <div 
                key={orderId} 
                className="bg-white border border-borderCustom rounded-lg shadow-card p-4 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate(`/my-orders/${orderId}`)}
              >
                {/* Top Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-borderCustom pb-3.5 mb-3.5">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-[14px] text-[#1677FF]">
                      {order.orderNumber}
                    </span>
                    <span className="text-textMuted text-[12px]">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div>
                    <OrderStatusBadge status={order.orderStatus} />
                  </div>
                </div>

                {/* Items Preview Row */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {order.items.slice(0, 3).map((item, index) => (
                    <img
                      key={index}
                      src={item.image || 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80'}
                      alt={item.name}
                      loading="lazy"
                      className="w-12 h-12 object-cover border border-borderCustom rounded bg-gray-50 opacity-0 transition-opacity duration-300"
                      onLoad={(e) => e.target.classList.remove('opacity-0')}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                      }}
                    />
                  ))}
                  {order.items.length > 3 && (
                    <span className="text-xs font-semibold text-textSecondary bg-gray-100 border border-borderCustom px-2.5 py-3 rounded">
                      +{order.items.length - 3} more
                    </span>
                  )}
                </div>

                {/* Middle Row */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-textSecondary border-b border-borderCustom pb-3.5 mb-3.5 font-medium">
                  <span>
                    Items: <strong className="text-textPrimary">{order.items.reduce((acc, i) => acc + i.quantity, 0)}</strong>
                  </span>
                  <span className="hidden sm:inline text-gray-300">|</span>
                  <span>
                    Payment: <strong className="text-textPrimary">{getPaymentLabel(order.paymentMethod)}</strong>
                  </span>
                  <span className="hidden sm:inline text-gray-300">|</span>
                  <span className="text-sm">
                    Total: <strong className="text-primary font-bold text-body">${order.pricing.total.toFixed(2)}</strong>
                  </span>
                </div>

                {/* Bottom Row */}
                <div className="flex items-center justify-between gap-3" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => navigate(`/my-orders/${orderId}`)}
                    className="px-4 py-2 border border-primary text-primary hover:bg-blue-50 text-[12px] font-bold rounded-lg transition-colors focus:outline-none"
                  >
                    View Details
                  </button>
                  
                  {canCancel && (
                    <button
                      onClick={(e) => handleCancelClick(e, order)}
                      className="px-4 py-2 border border-danger text-danger hover:bg-red-50 text-[12px] font-bold rounded-lg transition-colors focus:outline-none"
                    >
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-borderCustom rounded-lg p-4 mt-6 shadow-sm">
              <span className="text-body-sm font-semibold text-textSecondary">
                Showing {showingFrom}-{showingTo} of {count} orders
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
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
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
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
        </div>
      )}

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={cancelModalOpen}
        title="Cancel Order"
        message={`Are you sure you want to cancel order ${orderToCancel?.orderNumber}? This action will restore product stock levels and cannot be undone.`}
        confirmText={cancelLoading ? 'Cancelling...' : 'Cancel Order'}
        confirmColor="bg-[#FF4D4F] hover:bg-red-600"
        onConfirm={handleConfirmCancel}
        onCancel={() => {
          setCancelModalOpen(false);
          setOrderToCancel(null);
        }}
      />
    </div>
  );
};

export default MyOrdersPage;

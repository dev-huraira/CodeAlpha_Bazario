import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getMyOrderById, cancelMyOrder } from '../api';
import { useToast } from '../context/ToastContext';
import OrderStatusBadge from '../components/OrderStatusBadge';
import ConfirmModal from '../components/ConfirmModal';
import LoadingSpinner from '../components/LoadingSpinner';

const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Cancel modal states
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);

  const fetchOrderDetail = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getMyOrderById(id);
      if (data.success && data.order) {
        setOrder(data.order);
      } else {
        setError('Order not found.');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Error occurred while loading order details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderDetail();
  }, [id]);

  const handleCancelOrder = async () => {
    setCancelLoading(true);
    try {
      const orderId = order._id || order.id;
      const res = await cancelMyOrder(orderId);
      if (res.success) {
        showToast('Order cancelled successfully!', 'success');
        setCancelModalOpen(false);
        // Refresh details
        fetchOrderDetail();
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

  const getStatusIcon = (status) => {
    const icons = {
      pending: '⏳',
      confirmed: '✓',
      processing: '⚙️',
      shipped: '🚚',
      delivered: '📦',
      cancelled: '✕'
    };
    return icons[status?.toLowerCase()] || '❓';
  };

  const getPaymentMethodLabel = (method) => {
    const labels = {
      cod: 'Cash on Delivery',
      card: 'Credit/Debit Card',
      paypal: 'PayPal'
    };
    return labels[method] || method;
  };

  const getPaymentStatusBadge = (status) => {
    const styles = {
      pending: 'bg-gray-100 text-textSecondary',
      paid: 'bg-[#F6FFED] text-success border border-green-200',
      failed: 'bg-[#FFF1F0] text-danger border border-red-200',
      refunded: 'bg-orange-50 text-accent border border-orange-200'
    };
    const labels = {
      pending: 'Pending',
      paid: 'Paid',
      failed: 'Failed',
      refunded: 'Refunded'
    };
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${styles[status] || styles.pending}`}>
        {labels[status] || status}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="max-w-4xl mx-auto py-12 select-none font-sans">
        <div className="bg-red-50 border border-red-200 text-danger p-4 rounded-lg text-body-sm font-semibold mb-6">
          ⚠️ {error || 'Order detail not found.'}
        </div>
        <Link to="/my-orders" className="text-primary font-bold hover:underline">
          ← Back to My Orders
        </Link>
      </div>
    );
  }

  const canCancel = order.orderStatus === 'pending' || order.orderStatus === 'confirmed';

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 font-sans text-textPrimary select-none">
      
      {/* PAGE HEADER */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-borderCustom pb-6">
        <div>
          <Link 
            to="/my-orders" 
            className="text-body-sm font-semibold text-primary hover:text-primaryHover hover:underline transition-all flex items-center gap-1 mb-2"
          >
            <span>←</span> Back to My Orders
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-page font-bold text-textPrimary">
              Order #{order.orderNumber}
            </h1>
            <OrderStatusBadge status={order.orderStatus} />
          </div>
          <p className="text-textSecondary text-xs mt-1">
            Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })} at {new Date(order.createdAt).toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
      </div>

      {/* 2-Column Grid */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* LEFT COLUMN: 60% */}
        <div className="w-full lg:w-[60%] space-y-6">
          
          {/* SECTION 1: ITEMS ORDERED */}
          <div className="bg-white border border-borderCustom rounded-lg p-5 shadow-card">
            <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3 mb-4">
              Items Ordered
            </h3>
            
            <div className="divide-y divide-borderCustom">
              {order.items.map((item, idx) => {
                const productUrl = item.product ? `/products/${item.product._id || item.product}` : '#';
                return (
                  <div key={idx} className="py-4 flex gap-4 items-start first:pt-0 last:pb-0">
                    <img
                      src={item.image || 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80'}
                      alt={item.name}
                      loading="lazy"
                      className="w-16 h-16 object-cover border border-borderCustom rounded bg-gray-50 shrink-0 opacity-0 transition-opacity duration-300"
                      onLoad={(e) => e.target.classList.remove('opacity-0')}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80';
                      }}
                    />
                    
                    <div className="flex-1 min-w-0">
                      <Link 
                        to={productUrl}
                        className="text-body-sm font-bold text-textPrimary hover:text-primary hover:underline transition-colors block truncate pr-4"
                      >
                        {item.name}
                      </Link>
                      {item.category && (
                        <span className="inline-block bg-gray-100 text-textSecondary text-[11px] px-2 py-0.5 rounded mt-1">
                          {item.category}
                        </span>
                      )}
                      <p className="text-xs text-textSecondary mt-1">
                        Qty: <strong className="text-textPrimary">{item.quantity}</strong>
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      {item.originalPrice > item.price && (
                        <p className="text-xs text-textMuted line-through">
                          ${(item.originalPrice * item.quantity).toFixed(2)}
                        </p>
                      )}
                      <p className="text-body-sm font-bold text-textPrimary">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-[10px] text-textMuted font-medium mt-0.5">
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 2: TIMELINE */}
          <div className="bg-white border border-borderCustom rounded-lg p-5 shadow-card">
            <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3 mb-6">
              Order Status Timeline
            </h3>

            <div className="space-y-0">
              {order.statusHistory.map((history, idx) => {
                const icon = getStatusIcon(history.status);
                const isLatest = idx === order.statusHistory.length - 1;
                
                return (
                  <div key={idx} className="flex gap-4 items-stretch animate-fadeIn">
                    {/* Left Column: Icon and Line */}
                    <div className="flex flex-col items-center shrink-0">
                      <div className="w-8 h-8 rounded-full bg-[#EBF3FF] border border-[#1677FF] flex items-center justify-center text-sm z-10 select-none">
                        {icon}
                      </div>
                      {idx < order.statusHistory.length - 1 && (
                        <div className="w-[2px] bg-[#1677FF]/20 flex-grow my-1"></div>
                      )}
                    </div>
                    
                    {/* Right Column: Text Content */}
                    <div className="pb-6 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-[13px] font-bold text-textPrimary capitalize">
                          {history.status}
                        </h4>
                        {isLatest && (
                          <span className="bg-[#EBF3FF] text-[#1677FF] text-[10px] font-bold border border-[#1677FF]/30 px-1.5 py-0.5 rounded-full select-none">
                            Current Status
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-textSecondary mt-0.5">
                        {new Date(history.timestamp).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}{' '}
                        at{' '}
                        {new Date(history.timestamp).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                      {history.note && (
                        <div className="mt-1.5 text-xs text-textSecondary bg-gray-50 border border-borderCustom px-3 py-2 rounded italic">
                          "{history.note}"
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 3: SHIPPING ADDRESS */}
          <div className="bg-white border border-borderCustom rounded-lg p-5 shadow-card flex gap-4 items-start">
            <span className="text-2xl mt-0.5 bg-[#EBF3FF] p-2 rounded-full border border-blue-100 shrink-0">
              📍
            </span>
            <div className="flex-1">
              <h3 className="text-body font-bold text-textPrimary mb-3">
                Delivery Address
              </h3>
              <div className="text-xs text-textSecondary space-y-1">
                <p className="font-bold text-textPrimary text-body-sm">
                  {order.shippingAddress.fullName}
                </p>
                <p>📞 {order.shippingAddress.phone}</p>
                <p>{order.shippingAddress.addressLine1}</p>
                {order.shippingAddress.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                </p>
                <p className="font-semibold text-textMuted uppercase mt-1">
                  {order.shippingAddress.country}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: 40% */}
        <div className="w-full lg:w-[40%] space-y-4 lg:sticky lg:top-20">
          
          {/* SECTION 4: SUMMARY CARD */}
          <div className="bg-white border border-borderCustom rounded-lg p-5 shadow-card space-y-4">
            <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3">
              Order Summary
            </h3>

            <div className="space-y-2.5 text-body-sm font-medium text-textSecondary">
              <div className="flex justify-between items-center">
                <span>Subtotal</span>
                <span className="text-textPrimary font-semibold">${order.pricing.subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center">
                <span>Shipping</span>
                <span className="text-textPrimary font-semibold">
                  {order.pricing.shipping === 0 ? 'Free' : `$${order.pricing.shipping.toFixed(2)}`}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span>Tax</span>
                <span className="text-textPrimary font-semibold">${order.pricing.tax.toFixed(2)}</span>
              </div>

              {order.pricing.discount > 0 && (
                <div className="flex justify-between items-center text-danger font-semibold bg-red-50 px-2 py-1 rounded">
                  <span>Discount ({order.pricing.couponCode || 'Coupon'})</span>
                  <span>-${order.pricing.discount.toFixed(2)}</span>
                </div>
              )}
            </div>

            <hr className="border-borderCustom" />

            <div className="flex justify-between items-center text-subtitle font-bold text-textPrimary">
              <span>Total Amount:</span>
              <span className="text-[#1677FF] text-lg font-bold">${order.pricing.total.toFixed(2)}</span>
            </div>

            <hr className="border-borderCustom" />

            {/* Payment Meta */}
            <div className="text-xs space-y-2 font-medium">
              <div className="flex justify-between items-center">
                <span className="text-textSecondary">Payment Method</span>
                <span className="text-textPrimary font-bold flex items-center gap-1">
                  {order.paymentMethod === 'cod' && '🚚 '}
                  {order.paymentMethod === 'card' && '💳 '}
                  {order.paymentMethod === 'paypal' && '🅿️ '}
                  {getPaymentMethodLabel(order.paymentMethod)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-textSecondary">Payment Status</span>
                <span>{getPaymentStatusBadge(order.paymentStatus)}</span>
              </div>
            </div>

            {/* Notes display */}
            {order.notes && (
              <div className="bg-gray-50 border border-borderCustom rounded-lg p-3 mt-2">
                <h4 className="text-[11px] font-bold text-textSecondary uppercase mb-1">
                  Customer Notes
                </h4>
                <p className="text-xs text-textSecondary font-sans leading-normal">
                  "{order.notes}"
                </p>
              </div>
            )}
          </div>

          {/* CANCEL BUTTON */}
          {canCancel && (
            <button
              onClick={() => setCancelModalOpen(true)}
              className="w-full py-3 border border-danger text-danger hover:bg-red-50 text-body-sm font-bold rounded-lg transition-colors focus:outline-none"
            >
              Cancel Order
            </button>
          )}

        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      <ConfirmModal
        isOpen={cancelModalOpen}
        title="Cancel Order Confirmation"
        message="Are you sure you want to cancel this order? This will cancel the order, restore inventory levels, and update your timeline. This action is irreversible."
        confirmText={cancelLoading ? 'Cancelling...' : 'Cancel Order'}
        confirmColor="bg-[#FF4D4F] hover:bg-red-600"
        onConfirm={handleCancelOrder}
        onCancel={() => setCancelModalOpen(false)}
      />
    </div>
  );
};

export default OrderDetailPage;

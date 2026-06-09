import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getOrderById, updateOrderStatus } from '../../api';
import { useToast } from '../../context/ToastContext';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import LoadingSpinner from '../../components/LoadingSpinner';
import LoadingButton from '../../components/LoadingButton';

const AdminOrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Admin update status form state
  const [nextStatus, setNextStatus] = useState('');
  const [adminNote, setAdminNote] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchOrderDetail = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getOrderById(id);
      if (data.success && data.order) {
        setOrder(data.order);
        // Reset inputs
        setNextStatus('');
        setAdminNote('');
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

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    if (!nextStatus) {
      showToast('Please select the next status.', 'error');
      return;
    }

    setUpdating(true);
    try {
      const orderId = order._id || order.id;
      const data = await updateOrderStatus(orderId, {
        status: nextStatus,
        note: adminNote.trim()
      });

      if (data.success) {
        showToast('Order status updated!', 'success');
        fetchOrderDetail();
      } else {
        showToast(data.message || 'Failed to update order status.', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Error updating status.', 'error');
    } finally {
      setUpdating(false);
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

  const getNextStatusOptions = (currentStatus) => {
    const config = {
      pending: [
        { value: 'confirmed', label: 'Confirmed (Verify Order)' },
        { value: 'cancelled', label: 'Cancelled (Reject Order)' }
      ],
      confirmed: [
        { value: 'processing', label: 'Processing (Start Packing)' },
        { value: 'cancelled', label: 'Cancelled (Reject Order)' }
      ],
      processing: [
        { value: 'shipped', label: 'Shipped (Hand to Courier)' }
      ],
      shipped: [
        { value: 'delivered', label: 'Delivered (Package Arrived)' }
      ],
      delivered: [],
      cancelled: []
    };
    return config[currentStatus?.toLowerCase()] || [];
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
          ⚠️ {error || 'Order details not found.'}
        </div>
        <Link to="/admin/orders" className="text-primary font-bold hover:underline">
          ← Back to All Orders
        </Link>
      </div>
    );
  }

  const nextOptions = getNextStatusOptions(order.orderStatus);

  return (
    <div className="space-y-6 font-sans text-textPrimary select-none">
      
      {/* PAGE HEADER */}
      <div className="border-b border-borderCustom pb-4">
        <Link 
          to="/admin/orders" 
          className="text-body-sm font-semibold text-primary hover:text-primaryHover hover:underline transition-colors flex items-center gap-1 mb-2"
        >
          <span>←</span> Back to All Orders
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-page font-bold text-textPrimary">
              Order #{order.orderNumber}
            </h1>
            <OrderStatusBadge status={order.orderStatus} />
          </div>
          <p className="text-xs text-textSecondary">
            Placed: {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>
      </div>

      {/* 2-Column Layout */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* LEFT COLUMN: 60% */}
        <div className="w-full lg:w-[60%] space-y-6">
          
          {/* SECTION 1: ITEMS ORDERED */}
          <div className="bg-white border border-borderCustom rounded-lg p-5 shadow-card">
            <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3 mb-4">
              Items Ordered
            </h3>
            
            <div className="divide-y divide-borderCustom">
              {order.items.map((item, idx) => (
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
                    <p className="text-body-sm font-bold text-textPrimary block truncate pr-4">
                      {item.name}
                    </p>
                    {item.category && (
                      <span className="inline-block bg-gray-100 text-textSecondary text-[11px] px-2 py-0.5 rounded mt-1 font-medium">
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
              ))}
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
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-textSecondary mt-0.5">
                        {new Date(history.timestamp).toLocaleString()}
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

          {/* SECTION 3: DELIVERY ADDRESS */}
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
        <div className="w-full lg:w-[40%] space-y-6 lg:sticky lg:top-20">
          
          {/* ADMIN ACTION CARD: UPDATE STATUS */}
          <div className="bg-white border border-borderCustom rounded-lg p-5 shadow-card space-y-4">
            <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3">
              Update Order Status
            </h3>

            <div className="flex justify-center py-2">
              <OrderStatusBadge status={order.orderStatus} />
            </div>

            {nextOptions.length === 0 ? (
              <div className="bg-gray-50 text-textSecondary p-3 rounded-lg border border-borderCustom text-center text-xs font-semibold">
                No further updates available (Delivered/Cancelled)
              </div>
            ) : (
              <form onSubmit={handleStatusUpdate} className="space-y-4">
                {/* Next Status Selector */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Next Status <span className="text-danger">*</span>
                  </label>
                  <select
                    value={nextStatus}
                    required
                    onChange={(e) => setNextStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-borderCustom rounded-lg text-body-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-medium"
                  >
                    <option value="">-- Choose Status Transition --</option>
                    {nextOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Admin Note */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Admin Note (Optional)
                  </label>
                  <textarea
                    placeholder="Add a note about this status update..."
                    value={adminNote}
                    onChange={(e) => setAdminNote(e.target.value)}
                    maxLength={200}
                    className="w-full border border-borderCustom rounded-lg p-3 text-body-sm placeholder-textMuted bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none h-20"
                  />
                  <p className="text-right text-[10px] text-textMuted mt-1">
                    {adminNote.length}/200 chars
                  </p>
                </div>

                {/* Submit Button */}
                <LoadingButton
                  type="submit"
                  loading={updating}
                  className="w-full bg-[#1677FF] hover:bg-primaryHover text-white py-2.5 px-4 rounded-lg font-bold transition-all text-body-sm"
                >
                  Update Status
                </LoadingButton>
              </form>
            )}
          </div>

          {/* CUSTOMER INFO CARD */}
          <div className="bg-white border border-borderCustom rounded-lg p-5 shadow-card">
            <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3 mb-3">
              Customer Info
            </h3>
            <div className="text-xs space-y-2">
              <p>Name: <strong className="text-textPrimary text-body-sm">{order.user?.name || 'Guest User'}</strong></p>
              <p>
                Email:{' '}
                {order.user?.email ? (
                  <a
                    href={`mailto:${order.user.email}`}
                    className="text-primary hover:underline hover:text-primaryHover font-semibold"
                  >
                    {order.user.email}
                  </a>
                ) : (
                  <span className="text-textSecondary">N/A</span>
                )}
              </p>
              <p>Role: <strong className="text-textSecondary capitalize">{order.user?.role || 'user'}</strong></p>
              <div className="pt-2 border-t border-borderCustom mt-2">
                <span className="text-textMuted hover:text-primary hover:underline cursor-pointer font-semibold block">
                  👤 View Customer Profile (Placeholder)
                </span>
              </div>
            </div>
          </div>

          {/* ORDER TOTALS CARD */}
          <div className="bg-white border border-borderCustom rounded-lg p-5 shadow-card space-y-3.5">
            <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3">
              Pricing Summary
            </h3>

            <div className="space-y-2 text-xs font-semibold text-textSecondary">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-textPrimary">${order.pricing.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-textPrimary">
                  {order.pricing.shipping === 0 ? 'Free' : `$${order.pricing.shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span className="text-textPrimary">${order.pricing.tax.toFixed(2)}</span>
              </div>
              {order.pricing.discount > 0 && (
                <div className="flex justify-between text-danger bg-red-50 p-1.5 rounded">
                  <span>Discount ({order.pricing.couponCode || 'Promo'})</span>
                  <span>-${order.pricing.discount.toFixed(2)}</span>
                </div>
              )}
            </div>

            <hr className="border-borderCustom" />

            <div className="flex justify-between text-body font-bold text-textPrimary">
              <span>Total Cost</span>
              <span className="text-primary">${order.pricing.total.toFixed(2)}</span>
            </div>

            <hr className="border-borderCustom" />

            <div className="text-xs space-y-1.5 font-medium text-textSecondary">
              <p>Payment: <strong className="text-textPrimary">{getPaymentMethodLabel(order.paymentMethod)}</strong></p>
              <p className="flex items-center gap-1.5">
                Payment Status: {getPaymentStatusBadge(order.paymentStatus)}
              </p>
            </div>

            {order.notes && (
              <div className="bg-gray-50 border border-borderCustom rounded-lg p-3 mt-2 text-xs text-textSecondary">
                <h4 className="text-[10px] font-bold uppercase text-textMuted mb-1">Customer Order Note</h4>
                <p>"{order.notes}"</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminOrderDetail;

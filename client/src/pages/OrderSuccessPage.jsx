import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

const OrderSuccessPage = () => {
  const { orderNumber } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (orderNumber) {
      navigator.clipboard.writeText(orderNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-[600px] mx-auto py-12 px-6 text-center select-none font-sans min-h-[80vh] flex flex-col justify-center animate-fadeIn">
      {/* Top celebratory animated checkmark */}
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 bg-[#F6FFED] border-2 border-[#52C41A] rounded-full flex items-center justify-center text-3xl animate-bounce">
          ✅
        </div>
      </div>

      <h1 className="text-[24px] font-bold text-[#1A1A1A] mb-2 leading-tight">
        Order Placed Successfully!
      </h1>
      <p className="text-textSecondary text-[14px] leading-relaxed max-w-md mx-auto mb-8">
        Thank you for your order! We've received your order and will process it shortly.
      </p>

      {/* Order Number Box */}
      <div className="bg-[#EBF3FF] border border-[#1677FF]/40 rounded-lg p-4 mb-8 relative flex flex-col items-center justify-center">
        <span className="text-[12px] text-textSecondary uppercase tracking-wider font-semibold">
          Order Number
        </span>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-[20px] font-bold text-[#1677FF]">
            {orderNumber || 'BAZ-XXXXXXXXXX-XXXX'}
          </span>
          
          {/* Copy Button */}
          <div className="relative">
            <button
              onClick={handleCopy}
              className="p-1.5 hover:bg-white/60 rounded-md transition-all text-primary hover:text-primaryHover focus:outline-none"
              title="Copy to clipboard"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                />
              </svg>
            </button>
            {copied && (
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow-md animate-fadeIn whitespace-nowrap z-10">
                Copied!
              </span>
            )}
          </div>
        </div>
      </div>

      {/* What Happens Next Section */}
      <div className="text-left bg-white border border-borderCustom rounded-xl p-6 mb-8 shadow-card relative">
        <h3 className="text-body font-bold text-textPrimary mb-6">What Happens Next?</h3>
        
        <div className="relative pl-8 space-y-6">
          {/* Vertical dashed line */}
          <div className="absolute left-[15px] top-3 bottom-3 w-[1px] border-l border-dashed border-primary"></div>
          
          {/* Step 1 */}
          <div className="relative flex gap-4">
            <span className="absolute -left-[25px] w-6 h-6 rounded-full bg-[#EBF3FF] border border-[#1677FF] flex items-center justify-center text-xs z-10 select-none">
              📧
            </span>
            <div>
              <h4 className="text-[13px] font-bold text-textPrimary leading-snug">Order Confirmation</h4>
              <p className="text-[12px] text-textSecondary mt-0.5">You'll receive an email confirmation containing your order receipt details shortly.</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative flex gap-4">
            <span className="absolute -left-[25px] w-6 h-6 rounded-full bg-[#EBF3FF] border border-[#1677FF] flex items-center justify-center text-xs z-10 select-none">
              📦
            </span>
            <div>
              <h4 className="text-[13px] font-bold text-textPrimary leading-snug">Processing</h4>
              <p className="text-[12px] text-textSecondary mt-0.5">Our warehouse team will verify product availability and package your items within 1-2 days.</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative flex gap-4">
            <span className="absolute -left-[25px] w-6 h-6 rounded-full bg-[#EBF3FF] border border-[#1677FF] flex items-center justify-center text-xs z-10 select-none">
              🚚
            </span>
            <div>
              <h4 className="text-[13px] font-bold text-textPrimary leading-snug">Delivery</h4>
              <p className="text-[12px] text-textSecondary mt-0.5">Your package will be handed to our shipping partner and reach your address in 3-7 business days.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3">
        <button
          onClick={() => navigate(`/my-orders/${orderNumber}`)}
          className="w-full py-3 bg-[#1677FF] hover:bg-primaryHover text-white text-body font-bold rounded-lg shadow-sm transition-colors focus:outline-none"
        >
          Track My Order
        </button>
        <button
          onClick={() => navigate('/products')}
          className="w-full py-3 border border-[#1677FF] text-[#1677FF] hover:bg-[#EBF3FF] text-body font-bold rounded-lg transition-colors focus:outline-none"
        >
          Continue Shopping
        </button>
        <Link
          to="/"
          className="text-[13px] font-semibold text-textSecondary hover:text-primary transition-colors mt-2"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccessPage;

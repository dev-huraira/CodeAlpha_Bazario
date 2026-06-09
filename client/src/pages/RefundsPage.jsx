import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';

const RefundsPage = () => {
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form states
  const [orderNum, setOrderNum] = useState('');
  const [reason, setReason] = useState('damaged');
  const [details, setDetails] = useState('');
  const [refundAmount, setRefundAmount] = useState('');

  const refundSteps = [
    { step: "1", title: "Open Dispute", desc: "Select the order and submit photos/videos proving item defects or packaging damage." },
    { step: "2", title: "Supplier Review", desc: "Suppliers are given 48 hours to negotiate, accept the claim, or propose partial refunds." },
    { step: "3", title: "Bazario Arbitration", desc: "If no agreement is reached, our support agents arbitrate based on quality inspection reports." },
    { step: "4", title: "Refund Disbursement", desc: "Refund approved funds back to your card, bank account, or escrow account within 5-10 days." }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!orderNum.trim() || !details.trim()) return;
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      showToast('Dispute ticket submitted successfully!', 'success');
    }, 1200);
  };

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#FF7875] to-[#FF4D4F] rounded-xl p-6 md:p-8 text-white shadow-md relative overflow-hidden mb-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-2xl relative z-10">
          <span className="bg-white/20 text-white text-[12px] font-bold uppercase tracking-wider px-3 py-1 rounded-full select-none">
            Buyer Protection Guarantee
          </span>
          <h1 className="text-page font-black text-2xl md:text-3xl leading-tight mt-3">
            Returns, Disputes & Refund Policies
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed font-medium">
            Every transaction is backed by Trade Assurance. Open disputes, request inspection adjustments, and secure refunds for shipping delays or item issues.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Refund Progress Guide (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-subtitle font-bold text-textPrimary px-1">
            How the Dispute & Refund Process Works
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {refundSteps.map((item, idx) => (
              <div 
                key={idx}
                className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm space-y-2 relative"
              >
                {/* Step circle */}
                <div className="w-8 h-8 rounded-full bg-red-50 border border-red-100 text-red-500 flex items-center justify-center font-bold text-sm">
                  {item.step}
                </div>
                <h4 className="text-[14px] font-bold text-textPrimary pt-1">
                  {item.title}
                </h4>
                <p className="text-xs text-textSecondary leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Policy Info Card */}
          <div className="bg-[#FFF8E8] border border-[#FFE58F] text-[#D46B08] rounded-xl p-5 space-y-2">
            <h4 className="font-bold text-[14px]">⚠️ Important Sourcing Guidelines</h4>
            <p className="text-xs leading-relaxed">
              Always request third-party pre-shipment inspections for orders exceeding $2,000. Under Trade Assurance, standard inspections serve as binding evidence in arbitration cases. Payments completed outside of Bazario’s escrow platform cannot be tracked or refunded by our support teams.
            </p>
          </div>
        </div>

        {/* Right Side: Request Dispute Refund Form (5 cols) */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm sticky top-6">
            <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3.5">
              Submit Dispute Ticket
            </h3>

            {submitted ? (
              <div className="bg-[#E6F7FF] border border-[#91D5FF] text-primary p-5 rounded-lg text-center py-10 mt-4 animate-fadeIn">
                <span className="text-3xl block mb-2">📩</span>
                <h4 className="text-body font-bold">Dispute Ticket Logged!</h4>
                <p className="text-body-sm text-textSecondary mt-2 leading-relaxed">
                  Your return/refund dispute has been registered. Our dispute resolutions team will review specifications and contact both parties. Check emails for updates.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setOrderNum('');
                    setDetails('');
                    setRefundAmount('');
                  }}
                  className="mt-6 bg-[#1677FF] hover:bg-primaryHover text-white text-xs font-semibold py-2 px-4 rounded-md transition-colors"
                >
                  Create New Ticket
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                
                {/* Order Reference */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Order / Contract Reference Number
                  </label>
                  <input
                    type="text"
                    required
                    value={orderNum}
                    onChange={(e) => setOrderNum(e.target.value)}
                    placeholder="e.g. BZ-ORD-10024"
                    className="w-full border border-borderCustom rounded-lg px-4 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary font-semibold placeholder-textMuted"
                  />
                </div>

                {/* Dispute Reason dropdown */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Reason for Claim
                  </label>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full border border-borderCustom rounded-lg px-3 py-2 text-body-sm focus:outline-none focus:border-primary bg-white text-textPrimary font-semibold"
                  >
                    <option value="damaged">Items damaged upon cargo arrival</option>
                    <option value="quality">Quality standard mismatch (Specifications issue)</option>
                    <option value="delay">Extreme shipping dispatch delay</option>
                    <option value="missing">Part of shipment missing (LCL cargo short)</option>
                  </select>
                </div>

                {/* Refund amount requested */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Requested Refund Value (USD)
                  </label>
                  <input
                    type="text"
                    value={refundAmount}
                    onChange={(e) => setRefundAmount(e.target.value)}
                    placeholder="e.g. Full amount ($4,500.00)"
                    className="w-full border border-borderCustom rounded-lg px-4 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary placeholder-textMuted"
                  />
                </div>

                {/* Detail Description */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Provide Detailed Explanation
                  </label>
                  <textarea
                    required
                    rows="4"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Provide a thorough explanation. Mention product inspection outcomes or shipping receipt delays clearly."
                    className="w-full border border-borderCustom rounded-lg px-4 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary resize-none placeholder-textMuted"
                  ></textarea>
                </div>

                {/* Submit dispute */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#FF4D4F] hover:bg-[#FF7875] text-white text-body-sm font-semibold py-2.5 rounded-lg transition-colors shadow-md mt-4 flex items-center justify-center gap-2"
                >
                  {loading ? 'Logging Dispute...' : 'File Trade Assurance Claim'}
                </button>
                <p className="text-[10px] text-center text-textMuted mt-1">
                  *Filing a dispute initiates trade review. Hold shipping documents as evidence.
                </p>
              </form>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default RefundsPage;

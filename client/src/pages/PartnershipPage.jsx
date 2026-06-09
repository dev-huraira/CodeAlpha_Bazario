import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';

const PartnershipPage = () => {
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form states
  const [company, setCompany] = useState('');
  const [partnerType, setPartnerType] = useState('manufacturer');
  const [website, setWebsite] = useState('');
  const [proposal, setProposal] = useState('');

  const partnershipTiers = [
    {
      role: "Manufacturing Partners",
      desc: "Become a verified supplier on Bazario. Upload wholesale inventories, bid on buyer RFQ specification briefs, and access global wholesale contracts.",
      badge: "🏭 Certified Factory"
    },
    {
      role: "Logistics Forwarders",
      desc: "Connect your air express or ocean container freight services. Manage customs brokerage clearance pipelines and local cargo deliveries.",
      badge: "🚢 Freight Partner"
    },
    {
      role: "Sourcing & Audit Agencies",
      desc: "Offer third-party quality assurance reviews and warehouse audit inspection checks on behalf of international buyers.",
      badge: "📋 Quality Inspector"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company.trim() || !proposal.trim()) return;
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      showToast('Partnership proposal submitted successfully!', 'success');
    }, 1200);
  };

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#13C2C2] to-[#1890FF] rounded-xl p-6 md:p-8 text-white shadow-md relative overflow-hidden mb-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-2xl relative z-10">
          <span className="bg-white/20 text-white text-[12px] font-bold uppercase tracking-wider px-3 py-1 rounded-full select-none">
            Corporate Alliances
          </span>
          <h1 className="text-page font-black text-2xl md:text-3xl leading-tight mt-3">
            Global Trade & Sourcing Partnerships
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed font-medium">
            Join the Bazario global trade network. Partner with us to supply wholesale goods, coordinate customs, or provide inspect audit services.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Program Options (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <h3 className="text-subtitle font-bold text-textPrimary px-1">
            Our Business Partnership Opportunities
          </h3>

          <div className="space-y-4">
            {partnershipTiers.map((tier, idx) => (
              <div 
                key={idx}
                className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm space-y-2 hover:shadow-md transition-shadow relative"
              >
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <h4 className="text-[14px] font-bold text-textPrimary">{tier.role}</h4>
                  <span className="bg-blue-50 text-primary border border-blue-100 text-[10px] font-bold px-2.5 py-0.5 rounded-full select-none">
                    {tier.badge}
                  </span>
                </div>
                <p className="text-xs text-textSecondary leading-relaxed pt-1 border-t border-borderCustom/60">
                  {tier.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Partnership Proposal Form (5 cols) */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm sticky top-6">
            <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3.5">
              Submit Partnership Proposal
            </h3>

            {submitted ? (
              <div className="bg-[#E6F7FF] border border-[#91D5FF] text-primary p-5 rounded-lg text-center py-10 mt-4 animate-fadeIn">
                <span className="text-3xl block mb-2">🤝</span>
                <h4 className="text-body font-bold">Proposal Dispatched!</h4>
                <p className="text-body-sm text-textSecondary mt-2 leading-relaxed">
                  Thank you for submitting your partnership application. Our corporate development team will review your website and follow up in 2-3 business days.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setCompany('');
                    setWebsite('');
                    setProposal('');
                  }}
                  className="mt-6 bg-[#1677FF] hover:bg-primaryHover text-white text-xs font-semibold py-2 px-4 rounded-md transition-colors"
                >
                  Submit Another Proposal
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                
                {/* Company Name */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Company Name
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Zhejiang Toy Factory Ltd."
                    className="w-full border border-borderCustom rounded-lg px-4 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary"
                  />
                </div>

                {/* Partner Type */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Partnership Category
                  </label>
                  <select
                    value={partnerType}
                    onChange={(e) => setPartnerType(e.target.value)}
                    className="w-full border border-borderCustom rounded-lg px-3 py-2 text-body-sm focus:outline-none focus:border-primary bg-white text-textPrimary font-semibold"
                  >
                    <option value="manufacturer">Manufacturing Facility / Supplier</option>
                    <option value="freight">Ocean/Air Cargo Logistics Freight Forwarder</option>
                    <option value="inspector">Inspection / Sourcing Agency Partner</option>
                  </select>
                </div>

                {/* Website URL */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Corporate Website
                  </label>
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://www.company.com"
                    className="w-full border border-borderCustom rounded-lg px-4 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary"
                  />
                </div>

                {/* Proposal Textarea */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Describe Partnership Proposal
                  </label>
                  <textarea
                    required
                    rows="4"
                    value={proposal}
                    onChange={(e) => setProposal(e.target.value)}
                    placeholder="Provide details about your manufacturing capacity, cargo vessel lanes, audit certifications, or joint venture integration ideas."
                    className="w-full border border-borderCustom rounded-lg px-4 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary resize-none placeholder-textMuted"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#1677FF] hover:bg-primaryHover text-white text-body-sm font-semibold py-2.5 rounded-lg transition-colors shadow-md mt-4 flex items-center justify-center gap-2"
                >
                  {loading ? 'Submitting Proposal...' : 'Apply for Alliance Partnership'}
                </button>
              </form>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default PartnershipPage;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HelpCenterPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const helpTopics = [
    {
      title: "Account & Security",
      icon: "👤",
      desc: "Manage verification settings, register corporate accounts, and configure permissions.",
      items: ["Verifying Corporate Accounts", "Resetting Sourcing Passwords", "Multi-User Corporate Access"]
    },
    {
      title: "Orders & MOQs",
      icon: "🛒",
      desc: "Understand Minimum Order Quantities, contracts negotiation, and invoice tracking.",
      items: ["Negotiating MOQ Limits", "Requesting Factory Pro-Formas", "Dispatched Order Tracking"]
    },
    {
      title: "Payments & Escrow",
      icon: "💳",
      desc: "Learn about bank wire limits, credit card verification, and secure escrow releases.",
      items: ["T/T Bank Wire Instructions", "Escrow Released Timelines", "Payment Security & Protection"]
    },
    {
      title: "Disputes & Quality Audits",
      icon: "🛡️",
      desc: "Open return cases, arrange pre-shipment quality inspection, and claim full disputes.",
      items: ["Filing Trade Assurance Claims", "Booking Factory Inspections", "Arbitration Procedures"]
    },
    {
      title: "Customs & Logistics",
      icon: "🚢",
      desc: "Manage sea container cargo clearance, air cargo airway bills, and shipping estimates.",
      items: ["Customs Brokerage Duties", "Air Waybills vs. Sea Bills", "Freight Tariffs & Insurance"]
    },
    {
      title: "Supplier Guidelines",
      icon: "🏭",
      desc: "Become a verified manufacturer, manage tender requests, and upload inventory files.",
      items: ["Supplier Onboarding Checklist", "Uploading Catalogs to Bazario", "Bidding on Buyer RFQs"]
    }
  ];

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Search Header Banner */}
      <div className="bg-gradient-to-r from-[#13C2C2] to-[#1890FF] rounded-xl p-8 md:p-12 text-white shadow-md text-center relative overflow-hidden mb-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none"></div>
        <div className="max-w-xl mx-auto relative z-10 space-y-4">
          <span className="bg-white/20 text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full select-none">
            Bazario Customer Care
          </span>
          <h1 className="text-page font-black text-2xl md:text-4xl leading-tight">
            How can we help you today?
          </h1>
          
          {/* Help Center Search */}
          <div className="relative pt-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search help articles (e.g. wire transfer, inspect, returns)..."
              className="w-full border-none rounded-xl py-3.5 pl-12 pr-4 text-body-sm focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white text-textPrimary shadow-lg"
            />
            <span className="absolute left-4.5 top-5.5 text-textMuted select-none">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-textMuted">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.608 10.608z" />
              </svg>
            </span>
          </div>
        </div>
      </div>

      {/* Grid of Help Topics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {helpTopics.map((topic, idx) => (
          <div 
            key={idx}
            className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm space-y-4 hover:shadow-md transition-shadow"
          >
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 text-[#1890FF] flex items-center justify-center text-xl select-none font-bold">
                {topic.icon}
              </div>
              <h4 className="text-[14px] font-bold text-textPrimary">{topic.title}</h4>
            </div>

            <p className="text-xs text-textSecondary leading-relaxed border-b border-borderCustom/60 pb-3">
              {topic.desc}
            </p>

            {/* List of articles */}
            <ul className="space-y-2.5">
              {topic.items.map((art, itemIdx) => (
                <li key={itemIdx} className="flex items-center gap-2 text-xs font-semibold text-primary hover:underline cursor-pointer" onClick={() => navigate('/faq')}>
                  <span className="text-[10px] text-textMuted select-none">➔</span>
                  <span>{art}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Need more help banner */}
      <div className="bg-[#FAFAFA] border border-borderCustom rounded-xl p-6 text-center max-w-2xl mx-auto space-y-4 shadow-sm select-none">
        <h4 className="text-[16px] font-bold text-textPrimary">Still need help with your wholesale order?</h4>
        <p className="text-xs text-textSecondary max-w-md mx-auto leading-relaxed">
          If you are facing an active contract dispute or require customized shipping quotes, our support team can assist you directly.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <button 
            onClick={() => navigate('/faq')}
            className="bg-white border border-borderCustom hover:bg-gray-50 text-textPrimary text-xs font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Read FAQs
          </button>
          <button 
            onClick={() => navigate('/contact')}
            className="bg-[#1677FF] hover:bg-primaryHover text-white text-xs font-semibold py-2 px-4 rounded-lg transition-colors shadow-sm"
          >
            Open Support Ticket
          </button>
        </div>
      </div>
    </div>
  );
};

export default HelpCenterPage;

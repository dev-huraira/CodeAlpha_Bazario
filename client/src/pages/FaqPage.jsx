import React, { useState, useMemo } from 'react';

const FaqPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIndexes, setOpenIndexes] = useState([]);

  const faqData = [
    {
      q: "What is Trade Assurance?",
      a: "Trade Assurance is a free buyer protection service provided by Bazario. It is designed to create trust between buyers and suppliers. Trade Assurance covers you in the event of shipping disputes, product specification mismatches, or payment safety escrow issues.",
      cat: "sourcing"
    },
    {
      q: "How can I get custom branded packaging for my products?",
      a: "You can request custom packaging by clicking on 'Gift boxes' in the main menu or ticking 'Customized packaging' under the product custom requirements. Most verified manufacturers require a Minimum Order Quantity (MOQ) of 100-500 pieces for print customization.",
      cat: "sourcing"
    },
    {
      q: "What payment methods are supported on Bazario?",
      a: "We support major credit cards (Visa, Mastercard, American Express), Apple Pay, Google Pay, Bank Wire transfers (T/T), and secure Escrow payments. Payments are held in escrow and only released to suppliers upon successful delivery confirmation.",
      cat: "payments"
    },
    {
      q: "What is the return and refund timeline?",
      a: "Under our Buyer Protection Policy, you can request a return or open a dispute within 30 days of receiving your cargo. Once approved, refunds are processed back to your original payment method within 5-10 business days.",
      cat: "payments"
    },
    {
      q: "How are custom cargo logistics computed?",
      a: "Logistics rates depend on package weight, volumetric dimension, destination country, and transport mode (Sea, Air, or Express cargo). You can check estimated freight tariffs using our calculator tool in the Services tab.",
      cat: "shipping"
    },
    {
      q: "Can I inspect the products before they leave the factory?",
      a: "Yes. Bazario collaborates with top third-party quality control agencies. You can book a pre-shipment inspection during the checkout or sourcing stage. An inspector will check the batch and provide a detailed quality report before dispatch.",
      cat: "sourcing"
    },
    {
      q: "How do I contact a supplier directly?",
      a: "You can click on the 'Message' icon in your navigation bar or click the 'Chat Now' button on any product details page. Our built-in chat system translates messages instantly, allowing seamless communication with global suppliers.",
      cat: "shipping"
    }
  ];

  const handleToggle = (idx) => {
    if (openIndexes.includes(idx)) {
      setOpenIndexes(openIndexes.filter(i => i !== idx));
    } else {
      setOpenIndexes([...openIndexes, idx]);
    }
  };

  const filteredFaqs = useMemo(() => {
    return faqData.filter(item => {
      const matchesSearch = item.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.a.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || item.cat === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#87E8DE] to-[#13C2C2] rounded-xl p-6 md:p-8 text-[#1A1A1A] shadow-md relative overflow-hidden mb-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#1a1a1a_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-2xl relative z-10">
          <span className="bg-[#13C2C2]/15 text-[#08979C] text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full select-none">
            Help Center Support
          </span>
          <h1 className="text-page font-black text-2xl md:text-3xl leading-tight mt-3">
            Frequently Asked Questions
          </h1>
          <p className="text-body-sm text-textSecondary opacity-90 mt-2 leading-relaxed font-medium">
            Find answers to general questions about order processes, secure transaction protection, bulk manufacturing runs, and cargo dispatch protocols.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar categories (3 cols) */}
        <div className="lg:col-span-3 bg-white border border-borderCustom rounded-xl p-3 shadow-sm flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible scrollbar-none gap-1 shrink-0 select-none">
          {[
            { id: 'All', name: '📂 All FAQ' },
            { id: 'sourcing', name: '🏭 Wholesale & Sourcing' },
            { id: 'payments', name: '💳 Payments & Refunds' },
            { id: 'shipping', name: '✈️ Shipping & Cargo' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveCategory(tab.id);
                setOpenIndexes([]); // close all accordions on tab switch
              }}
              className={`w-full text-left px-4 py-2.5 text-body-sm font-semibold rounded-lg transition-colors whitespace-nowrap focus:outline-none ${
                activeCategory === tab.id
                  ? 'bg-blue-50 text-primary'
                  : 'text-textSecondary hover:bg-gray-50 hover:text-textPrimary'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Right FAQs Content (9 cols) */}
        <div className="lg:col-span-9 space-y-4">
          
          {/* Live Search Bar */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keywords (e.g. refund, container, logo)..."
              className="w-full border border-borderCustom rounded-xl py-3 pl-11 pr-4 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary placeholder-textMuted transition-all shadow-sm"
            />
            <span className="absolute left-4 top-3.5 text-textMuted select-none">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.608 10.608z" />
              </svg>
            </span>
          </div>

          {/* Accordion List */}
          {filteredFaqs.length === 0 ? (
            <div className="bg-white border border-borderCustom rounded-xl p-12 text-center shadow-sm">
              <span className="text-3xl block mb-2">🔍</span>
              <p className="text-textSecondary text-body font-medium">No FAQ answers match your search term.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq, index) => {
                const isOpen = openIndexes.includes(index);
                return (
                  <div 
                    key={index}
                    className="bg-white border border-borderCustom rounded-xl overflow-hidden shadow-sm transition-all"
                  >
                    {/* Header / Trigger */}
                    <button
                      onClick={() => handleToggle(index)}
                      className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-bold text-textPrimary hover:text-primary transition-colors focus:outline-none"
                    >
                      <span className="text-[14px] leading-snug">{faq.q}</span>
                      <span className={`text-textMuted text-xs transition-transform duration-200 select-none ${isOpen ? 'rotate-180' : ''}`}>
                        ▼
                      </span>
                    </button>

                    {/* Collapsible Panel */}
                    <div 
                      className={`transition-all duration-300 overflow-hidden ${
                        isOpen ? 'max-h-[250px] border-t border-borderCustom/60' : 'max-h-0'
                      }`}
                    >
                      <p className="p-5 text-body-sm text-textSecondary leading-relaxed bg-[#FAFAFA]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default FaqPage;

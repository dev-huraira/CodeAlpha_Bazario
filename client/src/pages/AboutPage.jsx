import React from 'react';

const AboutPage = () => {
  const stats = [
    { number: "15M+", label: "Wholesale Products" },
    { number: "10K+", label: "Verified Manufacturers" },
    { number: "180+", label: "Active Sourcing Countries" },
    { number: "24h", label: "Average Response Time" }
  ];

  const milestones = [
    { year: "2021", title: "Bazario Founded", desc: "Started as a small regional sourcing connection tool in Nanshan, Shenzhen." },
    { year: "2023", title: "Global Expansion", desc: "Launched international logistics forwarding hubs in Europe and North America." },
    { year: "2024", title: "Trade Assurance System", desc: "Built the secure escrow payment system to fully protect global wholesale buyers." },
    { year: "2026", title: "Smart Sourcing", desc: "Integrated instant B2B supplier messenger translations and direct RFQ tenders." }
  ];

  const values = [
    { title: "Transparency First", desc: "We audit manufacturer licenses and credit histories to guarantee you buy from legitimate factories." },
    { title: "Logistical Excellence", desc: "Whether shipping bulk ocean containers or urgent air samples, we handle custom paperwork seamlessly." },
    { title: "Secure Escrow Safeguards", desc: "Payments are held securely in Trade Assurance escrow until you sign off on product arrival checks." }
  ];

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-[#1677FF] to-[#096DD9] rounded-xl p-8 md:p-12 text-white shadow-md text-center relative overflow-hidden mb-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none"></div>
        <div className="max-w-2xl mx-auto relative z-10 space-y-4">
          <span className="bg-white/20 text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full select-none">
            Corporate Sourcing Profile
          </span>
          <h1 className="text-page font-black text-2xl md:text-4xl leading-tight">
            About Bazario Global Sourcing
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed max-w-lg mx-auto font-medium">
            Connecting global buyers directly with certified manufacturing facilities. Streamlining trade audits, logistics, and bulk cargo distribution.
          </p>
        </div>
      </div>

      {/* Stats Board */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((item, idx) => (
          <div key={idx} className="bg-white border border-borderCustom rounded-xl p-5 text-center shadow-sm select-none">
            <div className="text-[24px] md:text-[28px] font-black text-primary leading-none">{item.number}</div>
            <div className="text-[11px] text-textSecondary font-bold uppercase tracking-wider mt-2">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
        {/* Left Side: Mission & Values (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-borderCustom rounded-xl p-6 shadow-sm space-y-3">
            <h3 className="text-subtitle font-bold text-textPrimary">Our Mission</h3>
            <p className="text-body-sm text-textSecondary leading-relaxed">
              We believe international wholesale trade should be as simple and secure as regular retail. By combining verified manufacturer directories, escrow payment protection, and on-site factory quality audits under one single B2B marketplace, we eliminate the traditional friction of global sourcing.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-subtitle font-bold text-textPrimary px-1">Core Sourcing Standards</h3>
            <div className="grid grid-cols-1 gap-4">
              {values.map((val, idx) => (
                <div key={idx} className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm flex gap-4">
                  <span className="text-2xl select-none">✔️</span>
                  <div className="space-y-1">
                    <h4 className="text-[14px] font-bold text-textPrimary">{val.title}</h4>
                    <p className="text-xs text-textSecondary leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Timeline (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-borderCustom rounded-xl p-5 shadow-sm">
          <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3.5 mb-5">
            Bazario Milestone Journey
          </h3>

          <div className="space-y-6 relative pl-3 select-none">
            {/* Vertical timeline line */}
            <div className="absolute left-6.5 top-2 bottom-2 w-0.5 bg-gray-200"></div>

            {milestones.map((item, idx) => (
              <div key={idx} className="flex gap-4 relative">
                {/* Bullet */}
                <div className="w-7 h-7 rounded-full bg-blue-50 border-2 border-primary flex items-center justify-center font-bold text-[10px] text-primary shrink-0 z-10">
                  {item.year}
                </div>
                <div className="space-y-1 pt-0.5 leading-snug">
                  <h4 className="text-xs font-bold text-textPrimary">{item.title}</h4>
                  <p className="text-[11px] text-textSecondary leading-normal">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;

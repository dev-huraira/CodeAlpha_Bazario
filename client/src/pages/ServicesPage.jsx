import React, { useState, useMemo } from 'react';

const ServicesPage = () => {
  // Calculator state
  const [cargoWeight, setCargoWeight] = useState(100);
  const [method, setMethod] = useState('sea');
  const [destination, setDestination] = useState('US');

  const coreServices = [
    {
      title: "Trade Assurance",
      icon: "🛡️",
      desc: "Guarantees secure payments, reliable refund policies, and escrow services. If the supplier fails to meet quality standards or dispatch times, we initiate full dispute refunds.",
      color: "bg-blue-50 border-blue-100 text-blue-600"
    },
    {
      title: "Custom Logistics & Dispatch",
      icon: "✈️",
      desc: "Ship worldwide via ocean cargo containers, custom air freight channels, or express door-to-door couriers with built-in customs clearing support.",
      color: "bg-cyan-50 border-cyan-100 text-cyan-600"
    },
    {
      title: "On-site Factory Inspections",
      icon: "📋",
      desc: "Hire certified third-party inspectors to review packaging, examine materials, and run function tests at the factory site before loading the containers.",
      color: "bg-orange-50 border-orange-100 text-orange-600"
    },
    {
      title: "Verified Supplier Badges",
      icon: "👑",
      desc: "We run on-site video audits, check manufacturing licenses, and inspect credit history records to ensure you only deal with trustworthy manufacturers.",
      color: "bg-purple-50 border-purple-100 text-purple-600"
    }
  ];

  // Mock freight cost calculations
  const estimates = useMemo(() => {
    let ratePerKg = 0;
    let baseTime = "";
    
    if (method === 'express') {
      ratePerKg = 8.5;
      baseTime = "3 - 5 business days";
    } else if (method === 'air') {
      ratePerKg = 5.2;
      baseTime = "6 - 10 business days";
    } else {
      ratePerKg = 1.8;
      baseTime = "25 - 35 days (Port-to-Door)";
    }

    // Destination multiplier
    const destMult = destination === 'US' ? 1.0 : destination === 'CA' ? 1.15 : 0.85;
    const cost = cargoWeight * ratePerKg * destMult;

    return {
      cost: cost,
      duration: baseTime,
      customsFee: cost * 0.05
    };
  }, [cargoWeight, method, destination]);

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#00A2AE] to-[#006D75] rounded-xl p-6 md:p-8 text-white shadow-md relative overflow-hidden mb-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-2xl relative z-10">
          <span className="bg-white/20 text-white text-[12px] font-bold uppercase tracking-wider px-3 py-1 rounded-full select-none">
            Buyer Protection Hub
          </span>
          <h1 className="text-page font-black text-2xl md:text-3xl leading-tight mt-3">
            Bazario Trade Assurance & Services
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed">
            Protect your transactions from factory floor to your warehouse. Access quality audit inspections, verified credentials, and real-time cargo forwarding.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {coreServices.map((srv, idx) => (
          <div 
            key={idx} 
            className="bg-white border border-borderCustom rounded-xl p-6 shadow-sm flex gap-4"
          >
            {/* Icon Circle */}
            <div className={`w-12 h-12 rounded-full border flex items-center justify-center text-2xl shrink-0 select-none ${srv.color}`}>
              {srv.icon}
            </div>
            
            {/* Description */}
            <div className="space-y-1.5">
              <h4 className="text-[15px] font-bold text-textPrimary">{srv.title}</h4>
              <p className="text-body-sm text-textSecondary leading-relaxed">{srv.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Freight Calculator */}
      <div className="bg-white border border-borderCustom rounded-xl p-6 shadow-sm max-w-3xl mx-auto">
        <h3 className="text-subtitle font-bold text-textPrimary border-b border-borderCustom pb-3.5 mb-5 text-center">
          📊 Cargo Freight & Logistics Calculator
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {/* Inputs */}
          <div className="md:col-span-2 space-y-4">
            
            {/* Cargo Weight input */}
            <div>
              <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                Cargo Weight (Kgs)
              </label>
              <input
                type="number"
                min="10"
                max="5000"
                value={cargoWeight}
                onChange={(e) => setCargoWeight(Math.max(10, parseInt(e.target.value) || 0))}
                className="w-full border border-borderCustom rounded-lg px-4 py-2.5 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary font-semibold"
              />
            </div>

            {/* Freight Method */}
            <div>
              <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                Shipping Mode
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'sea', name: 'Ocean Cargo' },
                  { id: 'air', name: 'Air Freight' },
                  { id: 'express', name: 'Air Express' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMethod(opt.id)}
                    className={`py-2 px-3 border rounded-lg text-xs font-semibold transition-colors focus:outline-none ${
                      method === opt.id
                        ? 'bg-[#E6F7FF] border-primary text-primary'
                        : 'border-borderCustom hover:bg-gray-50 text-textSecondary'
                    }`}
                  >
                    {opt.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Destination */}
            <div>
              <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                Destination Region
              </label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full border border-borderCustom rounded-lg px-3 py-2.5 text-body-sm focus:outline-none focus:border-primary bg-white text-textPrimary font-semibold"
              >
                <option value="US">North America (United States) 🇺🇸</option>
                <option value="CA">Canada 🇨🇦</option>
                <option value="EU">Europe (Germany / France) 🇪🇺</option>
              </select>
            </div>

          </div>

          {/* Estimates Output */}
          <div className="bg-[#F9F9F9] border border-borderCustom rounded-xl p-5 space-y-4 text-body-sm">
            <h4 className="font-bold text-textPrimary border-b border-borderCustom/60 pb-2 text-center uppercase tracking-wider text-xs">
              Sourcing Estimate
            </h4>

            <div className="space-y-2.5">
              <div className="flex justify-between">
                <span className="text-textSecondary">Delivery Time:</span>
                <span className="font-bold text-textPrimary">{estimates.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSecondary">Base Freight:</span>
                <span className="font-semibold text-textPrimary">${estimates.cost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSecondary">Customs & Bonds:</span>
                <span className="font-semibold text-textPrimary">${estimates.customsFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[15px] font-black border-t border-borderCustom pt-3.5 text-[#FF4D4F]">
                <span>Est. Total:</span>
                <span>${(estimates.cost + estimates.customsFee).toFixed(2)}</span>
              </div>
            </div>

            <p className="text-[10px] text-textMuted text-center leading-normal pt-2">
              *Tariff estimations do not represent final customs invoices. Actual rates vary based on HS Codes.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ServicesPage;

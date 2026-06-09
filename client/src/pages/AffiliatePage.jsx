import React, { useState } from 'react';

const AffiliatePage = () => {
  const [volume, setVolume] = useState(50000);
  const [tier, setTier] = useState('Silver');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    region: 'North America',
    strategy: ''
  });

  const tiers = [
    { name: "Bronze Agent", volume: "$10k - $50k", rate: "1.5%", desc: "Entry level tier for independent sourcing agents." },
    { name: "Silver Partner", volume: "$50k - $250k", rate: "2.5%", desc: "Ideal for established trade consultants and brokers." },
    { name: "Gold Ambassador", volume: "$250k+", rate: "4.0%", desc: "Exclusive rates for high-volume supply chain firms." }
  ];

  const calculateEarnings = () => {
    let rate = 0.015;
    if (volume >= 250000) {
      rate = 0.04;
    } else if (volume >= 50000) {
      rate = 0.025;
    }
    return Math.round(volume * rate);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-[#722ED1] to-[#531DAB] rounded-xl p-8 md:p-12 text-white shadow-md text-center relative overflow-hidden mb-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none"></div>
        <div className="max-w-2xl mx-auto relative z-10 space-y-4">
          <span className="bg-white/20 text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full select-none">
            B2B Alliance Center
          </span>
          <h1 className="text-page font-black text-2xl md:text-4xl leading-tight">
            Bazario Affiliate & Sourcing Partner Program
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed max-w-lg mx-auto font-medium">
            Introduce global buyers to Bazario's verified manufacturing marketplace and earn recurring commissions on bulk transactions.
          </p>
        </div>
      </div>

      {/* Program Tiers Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {tiers.map((t, idx) => (
          <div key={idx} className="bg-white border border-borderCustom rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-body font-bold text-textPrimary">{t.name}</h3>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                  idx === 0 ? 'bg-orange-50 text-orange-600 border border-orange-100' :
                  idx === 1 ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                  'bg-purple-50 text-purple-600 border border-purple-100'
                }`}>
                  {t.rate} Rate
                </span>
              </div>
              <p className="text-xs text-textSecondary leading-relaxed">{t.desc}</p>
            </div>
            <div className="border-t border-borderCustom mt-4 pt-3 flex justify-between items-center text-xs">
              <span className="text-textSecondary">Monthly Sourcing:</span>
              <span className="font-bold text-textPrimary">{t.volume}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive Earnings Calculator (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-borderCustom rounded-xl p-6 shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="text-subtitle font-bold text-textPrimary">Earnings Calculator</h3>
            <p className="text-xs text-textSecondary">
              Estimate your monthly commission payouts based on referred transaction volumes.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-wider text-textSecondary">Referred Monthly Volume</label>
              <span className="text-lg font-black text-primary">${volume.toLocaleString()} USD</span>
            </div>
            <input 
              type="range" 
              min="10000" 
              max="500000" 
              step="10000"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-[10px] text-textSecondary px-1">
              <span>$10k</span>
              <span>$100k</span>
              <span>$200k</span>
              <span>$300k</span>
              <span>$400k</span>
              <span>$500k+</span>
            </div>
          </div>

          <div className="bg-[#FAF9FE] border border-[#F1ECFE] rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <div className="text-[10px] text-purple-600 font-bold uppercase tracking-wider">Estimated Monthly payout</div>
              <div className="text-2xl md:text-3xl font-black text-purple-700 mt-1">${calculateEarnings().toLocaleString()} USD</div>
            </div>
            <div className="text-center sm:text-right border-t sm:border-t-0 sm:border-l border-[#F1ECFE] pt-3 sm:pt-0 sm:pl-5">
              <div className="text-[10px] text-textSecondary font-bold uppercase tracking-wider">Equivalent Active Tier</div>
              <div className="text-sm font-bold text-textPrimary mt-1">
                {volume >= 250000 ? "Gold Ambassador (4.0%)" : volume >= 50000 ? "Silver Partner (2.5%)" : "Bronze Agent (1.5%)"}
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-borderCustom pt-5">
            <h4 className="text-xs font-bold text-textPrimary uppercase tracking-wider">Why Partner With Us?</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-textSecondary">
              <div className="flex gap-2 items-center">
                <span className="text-green-500">✓</span>
                <span>Lifetime referral cookie mapping</span>
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-green-500">✓</span>
                <span>Monthly direct wire/crypto payouts</span>
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-green-500">✓</span>
                <span>Real-time deal-tracking dashboard</span>
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-green-500">✓</span>
                <span>Dedicated account manager support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Application Form (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-borderCustom rounded-xl p-6 shadow-sm">
          {formSubmitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center text-3xl mx-auto border border-purple-100 select-none animate-bounce">
                🎉
              </div>
              <div className="space-y-1">
                <h3 className="text-body font-bold text-textPrimary">Application Received!</h3>
                <p className="text-xs text-textSecondary leading-relaxed">
                  Our B2B partnership directors will review your promotion strategy and reach out to you within 2 business days.
                </p>
              </div>
              <button 
                onClick={() => {
                  setFormSubmitted(false);
                  setFormData({ name: '', company: '', email: '', region: 'North America', strategy: '' });
                }}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Submit another application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-body font-bold text-textPrimary">Join the Alliance</h3>
                <p className="text-xs text-textSecondary">
                  Fill out the form below to register your B2B referral agency.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Company Name (Optional)</label>
                  <input 
                    type="text" 
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="e.g. Nexus Sourcing Ltd"
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Work Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Primary Sourcing Region</label>
                  <select 
                    name="region"
                    value={formData.region}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option>North America</option>
                    <option>Europe</option>
                    <option>Asia Pacific</option>
                    <option>Latin America & Middle East</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Promotion Strategy</label>
                  <textarea 
                    name="strategy"
                    required
                    rows="3"
                    value={formData.strategy}
                    onChange={handleInputChange}
                    placeholder="Briefly describe how you plan to refer enterprise wholesale buyers to Bazario..."
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary resize-none"
                  ></textarea>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#722ED1] hover:bg-[#531DAB] text-white text-xs font-bold py-2.5 rounded-lg transition-colors shadow-sm mt-2"
              >
                Submit Partnership Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AffiliatePage;

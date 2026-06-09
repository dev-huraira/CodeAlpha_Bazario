import React, { useState } from 'react';

const SupplierPortalPage = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    contactName: '',
    factoryName: '',
    country: 'China',
    category: 'Consumer Electronics',
    capacity: '10,000 - 50,000 units/mo',
    details: ''
  });

  const onboardingSteps = [
    { title: "1. Business Verification", desc: "Submit factory registrations, export certificates, and quality certifications (ISO, CE, etc.)." },
    { title: "2. Catalog Integration", desc: "Upload product lists, bulk wholesale pricing tiers, container minimums, and shipping ports." },
    { title: "3. Direct RFQ Matching", desc: "Begin bidding on private client RFQ tenders and receive automated escrow secure orders." }
  ];

  const packages = [
    {
      name: "Verified Supplier",
      price: "$199/yr",
      badge: "Verified Badge",
      features: [
        "Product listing up to 500 items",
        "Standard B2B buyer messaging",
        "Escrow payment processing",
        "Basic RFQ tender bidding rights"
      ],
      recommended: false
    },
    {
      name: "Gold Audit Partner",
      price: "$599/yr",
      badge: "In-Person Audited",
      features: [
        "Unlimited product listings",
        "Prioritized top-of-feed search index",
        "Direct RFQ matching notifications",
        "0% escrow fees for 1st $100k transactions",
        "Professional factory video badge upload"
      ],
      recommended: true
    },
    {
      name: "Factory Enterprise",
      price: "Custom Quote",
      badge: "Global Partner",
      features: [
        "Dedicated logistics integrations",
        "Custom ERP/API synchronization",
        "API automated shipping dispatch docs",
        "On-site factory quality inspections",
        "Unlimited worldwide priority placement"
      ],
      recommended: false
    }
  ];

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
      <div className="bg-gradient-to-r from-[#1890FF] to-[#0050B3] rounded-xl p-8 md:p-12 text-white shadow-md text-center relative overflow-hidden mb-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none"></div>
        <div className="max-w-2xl mx-auto relative z-10 space-y-4">
          <span className="bg-white/20 text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full select-none">
            Manufacturer Portal
          </span>
          <h1 className="text-page font-black text-2xl md:text-4xl leading-tight">
            Bazario Manufacturer & Supplier Portal
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed max-w-lg mx-auto font-medium">
            Onboard your manufacturing business, highlight your quality auditing standards, and connect directly with high-volume enterprise buyers.
          </p>
        </div>
      </div>

      {/* Visual Onboarding Walkthrough */}
      <div className="bg-white border border-borderCustom rounded-xl p-6 shadow-sm mb-8">
        <h3 className="text-subtitle font-bold text-textPrimary mb-4">Onboarding Walkthrough</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {onboardingSteps.map((step, idx) => (
            <div 
              key={idx} 
              onClick={() => setActiveStep(idx)}
              className={`p-5 rounded-xl border transition-all cursor-pointer relative ${
                activeStep === idx 
                  ? 'border-primary bg-blue-50/30 shadow-sm' 
                  : 'border-borderCustom hover:border-gray-300 bg-white'
              }`}
            >
              <h4 className="text-xs font-bold text-textPrimary mb-2 flex items-center gap-2">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  activeStep === idx ? 'bg-primary text-white' : 'bg-gray-100 text-textSecondary'
                }`}>
                  {idx + 1}
                </span>
                {step.title.split('. ')[1]}
              </h4>
              <p className="text-xs text-textSecondary leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {packages.map((pkg, idx) => (
          <div 
            key={idx} 
            className={`bg-white border rounded-xl p-6 shadow-sm flex flex-col justify-between relative ${
              pkg.recommended ? 'border-primary ring-2 ring-primary/10' : 'border-borderCustom'
            }`}
          >
            {pkg.recommended && (
              <span className="absolute top-0 right-6 transform -translate-y-1/2 bg-primary text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full select-none">
                RECOMMENDED
              </span>
            )}
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold text-textSecondary uppercase tracking-wide">{pkg.name}</h4>
                <div className="text-2xl font-black text-textPrimary mt-1">{pkg.price}</div>
                <span className="text-[10px] bg-gray-100 text-textSecondary px-2 py-0.5 rounded-md font-semibold inline-block mt-2">
                  {pkg.badge}
                </span>
              </div>
              <ul className="space-y-2.5 text-xs text-textSecondary pt-3 border-t border-borderCustom">
                {pkg.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex gap-2 items-start">
                    <span className="text-primary text-[10px] pt-0.5">✔</span>
                    <span className="leading-snug">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button 
              onClick={() => {
                const formEl = document.getElementById('registration-form');
                if (formEl) {
                  formEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className={`w-full py-2 rounded-lg text-xs font-bold transition-colors mt-6 border ${
                pkg.recommended 
                  ? 'bg-primary hover:bg-primary-dark text-white border-transparent' 
                  : 'bg-white hover:bg-gray-50 text-textPrimary border-borderCustom'
              }`}
            >
              Select Package Plan
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="registration-form">
        {/* Why List With Bazario Info (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-borderCustom rounded-xl p-6 shadow-sm space-y-5">
          <h3 className="text-subtitle font-bold text-textPrimary">Partnering with Bazario</h3>
          <p className="text-xs text-textSecondary leading-relaxed">
            By joining Bazario, you get access to thousands of wholesale procurement managers, trade developers, and retail buyers sourcing products from global manufacturing zones.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex gap-3">
              <span className="text-xl shrink-0">🛡️</span>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-textPrimary">Zero Payment Friction</h4>
                <p className="text-[11px] text-textSecondary leading-relaxed">
                  Our Trade Assurance system protects you. Buyers deposit funds into escrow, and shipping logs prompt fast payout releases.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="text-xl shrink-0">📈</span>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-textPrimary">Direct RFQ Access</h4>
                <p className="text-[11px] text-textSecondary leading-relaxed">
                  Bid directly on verified global sourcing requests instead of cold-calling. Submit factory quotes instantly through our interface.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="text-xl shrink-0">⚡</span>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-textPrimary">AI Translator System</h4>
                <p className="text-[11px] text-textSecondary leading-relaxed">
                  Real-time translation inside the messenger enables easy B2B communications across different languages.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Supplier Application Form (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-borderCustom rounded-xl p-6 shadow-sm">
          {formSubmitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-3xl mx-auto border border-blue-100 select-none animate-bounce">
                🏭
              </div>
              <div className="space-y-1">
                <h3 className="text-body font-bold text-textPrimary">Supplier Inquiry Received!</h3>
                <p className="text-xs text-textSecondary leading-relaxed max-w-sm mx-auto">
                  Thank you for submitting factory details. A partner verification manager will email you instructions to upload licensing files.
                </p>
              </div>
              <button 
                onClick={() => {
                  setFormSubmitted(false);
                  setFormData({ contactName: '', factoryName: '', country: 'China', category: 'Consumer Electronics', capacity: '10,000 - 50,000 units/mo', details: '' });
                }}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-body font-bold text-textPrimary">Onboard Your Manufacturing Facility</h3>
                <p className="text-xs text-textSecondary">
                  Submit factory specifications below to start the verification process.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Contact Representative</label>
                  <input 
                    type="text" 
                    name="contactName"
                    required
                    value={formData.contactName}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Factory / Company Name</label>
                  <input 
                    type="text" 
                    name="factoryName"
                    required
                    value={formData.factoryName}
                    onChange={handleInputChange}
                    placeholder="e.g. Shenzhen Electric Co."
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Factory Location Country</label>
                  <select 
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option>China</option>
                    <option>Vietnam</option>
                    <option>India</option>
                    <option>Mexico</option>
                    <option>Germany</option>
                    <option>United States</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Product Category Focus</label>
                  <select 
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option>Consumer Electronics</option>
                    <option>Apparel & Textiles</option>
                    <option>Home Goods & Decor</option>
                    <option>Machinery & Hardware</option>
                    <option>Medical Supplies</option>
                  </select>
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Monthly Production Capacity</label>
                  <select 
                    name="capacity"
                    value={formData.capacity}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option>Under 10,000 units/mo</option>
                    <option>10,000 - 50,000 units/mo</option>
                    <option>50,000 - 200,000 units/mo</option>
                    <option>200,000+ units/mo</option>
                  </select>
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Facility Details & Audits</label>
                  <textarea 
                    name="details"
                    required
                    rows="3"
                    value={formData.details}
                    onChange={handleInputChange}
                    placeholder="List ISO audits, production lines, machinery, and quality control systems..."
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary resize-none"
                  ></textarea>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#1890FF] hover:bg-[#0050B3] text-white text-xs font-bold py-2.5 rounded-lg transition-colors shadow-sm mt-2"
              >
                Submit Onboarding Application
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default SupplierPortalPage;

import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';

const ProjectsPage = () => {
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Sourcing form state
  const [projName, setProjName] = useState('');
  const [projQty, setProjQty] = useState('');
  const [projSpec, setProjSpec] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [budget, setBudget] = useState('');

  const activeProjects = [
    {
      title: "Eco-Friendly Biodegradable Food Containers",
      category: "Packaging",
      target: "50,000 units",
      bids: 18,
      stage: "Sample Verification",
      progress: 40,
      avatar: "📦"
    },
    {
      title: "Custom Mechanical Keyboards Bulk Production",
      category: "Electronics",
      target: "5,000 units",
      bids: 12,
      stage: "Initial Production Run",
      progress: 70,
      avatar: "⌨️"
    },
    {
      title: "Bamboo Fiber Home Textiles & Pillowcases",
      category: "Home Interiors",
      target: "20,000 meters",
      bids: 22,
      stage: "Cargo Packaging",
      progress: 90,
      avatar: "🛏️"
    },
    {
      title: "Alloy Frame Commuter Electric Bicycles",
      category: "Machinery",
      target: "1,200 units",
      bids: 9,
      stage: "Supplier Matching",
      progress: 15,
      avatar: "🚲"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!projName.trim() || !projQty || !projSpec.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      showToast('Custom Sourcing Project Initiated!', 'success');
    }, 1200);
  };

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#1890FF] to-[#096DD9] rounded-xl p-6 md:p-8 text-white shadow-md relative overflow-hidden mb-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-2xl relative z-10">
          <span className="bg-white/20 text-white text-[12px] font-bold uppercase tracking-wider px-3 py-1 rounded-full select-none">
            Wholesale Sourcing Hub
          </span>
          <h1 className="text-page font-black text-2xl md:text-3xl leading-tight mt-3">
            Global Sourcing & OEM/ODM Projects
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed">
            Create custom manufacturing contracts, request factory audits, and manage heavy-volume production runs with dedicated sourcing coordinators.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Active Sourcing Campaigns (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <h3 className="text-subtitle font-bold text-textPrimary px-1">
            Active Factory Sourcing Campaigns
          </h3>

          <div className="space-y-4">
            {activeProjects.map((p, idx) => (
              <div 
                key={idx}
                className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow relative flex flex-col sm:flex-row gap-4"
              >
                {/* Logo box */}
                <div className="w-12 h-12 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-2xl shrink-0 select-none">
                  {p.avatar}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-start gap-2 flex-wrap">
                    <div>
                      <span className="bg-gray-100 text-textSecondary text-[10px] font-bold px-2 py-0.5 rounded uppercase select-none">
                        {p.category}
                      </span>
                      <h4 className="text-[14px] font-bold text-textPrimary mt-1">
                        {p.title}
                      </h4>
                    </div>
                    <span className="text-xs text-textMuted font-medium">
                      Target: <strong className="text-textPrimary">{p.target}</strong>
                    </span>
                  </div>

                  {/* Progress bar info */}
                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-[11px] font-semibold">
                      <span className="text-textSecondary">Stage: {p.stage}</span>
                      <span className="text-primary">{p.progress}% Complete</span>
                    </div>
                    {/* Visual bar */}
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-primary h-full rounded-full transition-all duration-500" 
                        style={{ width: `${p.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Footer stats */}
                  <div className="flex justify-between items-center text-[11px] text-textMuted pt-1 border-t border-borderCustom/60">
                    <span>Active supplier bids: <strong className="text-success">{p.bids} factories</strong></span>
                    <span>Quotes review in progress</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Sourcing Request Form (5 cols) */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm sticky top-6">
            <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3.5">
              Initiate New Custom Project
            </h3>

            {submitted ? (
              <div className="bg-[#E6F7FF] border border-[#91D5FF] text-primary p-5 rounded-lg text-center py-10 mt-4 animate-fadeIn">
                <span className="text-3xl block mb-2">🏭</span>
                <h4 className="text-body font-bold">Project Initialized!</h4>
                <p className="text-body-sm text-textSecondary mt-2 leading-relaxed">
                  Your custom manufacturing inquiry has been dispatched to our B2B trade specialists. We will match you with certified factories and follow up in 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setProjName('');
                    setProjQty('');
                    setProjSpec('');
                    setBudget('');
                  }}
                  className="mt-6 bg-[#1677FF] hover:bg-primaryHover text-white text-xs font-semibold py-2 px-4 rounded-md transition-colors"
                >
                  Initiate Another Project
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                
                {/* Project Name */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Product / Project Name
                  </label>
                  <input
                    type="text"
                    required
                    value={projName}
                    onChange={(e) => setProjName(e.target.value)}
                    placeholder="e.g. Bamboo Fiber Drinking Straws"
                    className="w-full border border-borderCustom rounded-lg px-4 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary"
                  />
                </div>

                {/* Category & Qty */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full border border-borderCustom rounded-lg px-3 py-2 text-body-sm focus:outline-none focus:border-primary bg-white text-textPrimary"
                    >
                      <option value="Electronics">Electronics</option>
                      <option value="Packaging">Packaging</option>
                      <option value="Machinery">Machinery</option>
                      <option value="Home Interiors">Home Interiors</option>
                      <option value="Textiles">Textiles</option>
                      <option value="Others">Others</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                      Target Qty
                    </label>
                    <input
                      type="number"
                      required
                      min="50"
                      value={projQty}
                      onChange={(e) => setProjQty(e.target.value)}
                      placeholder="e.g. 5000"
                      className="w-full border border-borderCustom rounded-lg px-4 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary"
                    />
                  </div>
                </div>

                {/* Specs Textarea */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Production Specifications
                  </label>
                  <textarea
                    required
                    rows="4"
                    value={projSpec}
                    onChange={(e) => setProjSpec(e.target.value)}
                    placeholder="Include material specifications, branding requirements, packaging needs, certification standards, or design blueprints link."
                    className="w-full border border-borderCustom rounded-lg px-4 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary resize-none"
                  ></textarea>
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Target Unit Budget (USD)
                  </label>
                  <input
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="e.g. $1.50 per unit"
                    className="w-full border border-borderCustom rounded-lg px-4 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#1677FF] hover:bg-primaryHover text-white text-body-sm font-semibold py-2.5 rounded-lg transition-colors shadow-md mt-4 flex items-center justify-center gap-2"
                >
                  {loading ? 'Submitting Specifications...' : 'Launch Sourcing Project'}
                </button>
                <p className="text-[10px] text-center text-textMuted mt-1">
                  *Our B2B managers will verify specifications and dispatch NDA forms where necessary.
                </p>
              </form>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default ProjectsPage;

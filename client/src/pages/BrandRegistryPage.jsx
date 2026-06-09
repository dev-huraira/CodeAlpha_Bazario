import React, { useState } from 'react';

const BrandRegistryPage = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    brandName: '',
    trademarkNumber: '',
    ownerName: '',
    email: '',
    infringementUrl: '',
    evidence: ''
  });

  const mockTickets = [
    { id: "BR-289", brand: "AeroGrip Gear", status: "Approved", date: "2026-05-14", type: "Brand Protection Registration" },
    { id: "IP-402", brand: "HydraFlask (Copycat seller)", status: "Under Review", date: "2026-06-02", type: "Trademark Infringement Report" }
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
      <div className="bg-gradient-to-r from-[#FF4D4F] to-[#CF1322] rounded-xl p-8 md:p-12 text-white shadow-md text-center relative overflow-hidden mb-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none"></div>
        <div className="max-w-2xl mx-auto relative z-10 space-y-4">
          <span className="bg-white/20 text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full select-none">
            IP Protection Center
          </span>
          <h1 className="text-page font-black text-2xl md:text-4xl leading-tight">
            Bazario Brand Registry & IP Protection
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed max-w-lg mx-auto font-medium">
            Register your trademarks and copyrights to secure your listings and protect your brand value from counterfeiting.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
        {/* IP Protection Center Details (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-borderCustom rounded-xl p-6 shadow-sm space-y-3">
            <h3 className="text-subtitle font-bold text-textPrimary">Our Anti-Counterfeiting Commitment</h3>
            <p className="text-xs text-textSecondary leading-relaxed">
              Bazario takes intellectual property protection seriously. We cooperate with brand owners to proactively audit manufacturer catalogues and quickly remove infringing product descriptions. Brand Registry provides you with dedicated tools to search, track, and request takedowns of unauthorized copies.
            </p>
          </div>

          <div className="bg-white border border-borderCustom rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-body font-bold text-textPrimary">Registration Benefits</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex gap-2.5 items-start">
                <span className="text-red-500 text-lg">🛡️</span>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-textPrimary">Listing Lockdown</h4>
                  <p className="text-[11px] text-textSecondary leading-relaxed">Prevent unauthorized factories from bidding on projects using your trademarked brand terms.</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <span className="text-red-500 text-lg">⚖️</span>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-textPrimary">Rapid Takedowns</h4>
                  <p className="text-[11px] text-textSecondary leading-relaxed">Registered brands bypass standard ticket queues; verified infringement flags trigger instant listings pauses.</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <span className="text-red-500 text-lg">🔍</span>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-textPrimary">Catalog Scans</h4>
                  <p className="text-[11px] text-textSecondary leading-relaxed">AI scanning automatically checks wholesale listings for trademark anomalies and reports duplicates.</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <span className="text-red-500 text-lg">💬</span>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-textPrimary">Direct Dispute Portal</h4>
                  <p className="text-[11px] text-textSecondary leading-relaxed">Direct legal communication interface to discuss credentials directly with disputed sellers.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Ticket History */}
          <div className="bg-white border border-borderCustom rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-body font-bold text-textPrimary">Your Protection History</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-borderCustom text-textSecondary font-bold bg-gray-50/50">
                    <th className="py-2.5 px-3">Ticket ID</th>
                    <th className="py-2.5 px-3">Brand Target</th>
                    <th className="py-2.5 px-3">Type</th>
                    <th className="py-2.5 px-3">Date</th>
                    <th className="py-2.5 px-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderCustom">
                  {mockTickets.map((t, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-3 font-semibold text-primary">{t.id}</td>
                      <td className="py-3 px-3 font-medium text-textPrimary">{t.brand}</td>
                      <td className="py-3 px-3 text-textSecondary">{t.type}</td>
                      <td className="py-3 px-3 text-textSecondary">{t.date}</td>
                      <td className="py-3 px-3 text-right">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          t.status === 'Approved' 
                            ? 'bg-green-50 text-green-600 border border-green-100' 
                            : 'bg-orange-50 text-orange-600 border border-orange-100'
                        }`}>
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Protection Forms (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-borderCustom rounded-xl p-6 shadow-sm">
          {formSubmitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center text-3xl mx-auto border border-red-100 select-none animate-bounce">
                ⚖️
              </div>
              <div className="space-y-1">
                <h3 className="text-body font-bold text-textPrimary">Protection Filing Created!</h3>
                <p className="text-xs text-textSecondary leading-relaxed">
                  Your trademark registry validation ticket or infringement report has been generated. Legal department staff will review documents shortly.
                </p>
              </div>
              <button 
                onClick={() => {
                  setFormSubmitted(false);
                  setFormData({ brandName: '', trademarkNumber: '', ownerName: '', email: '', infringementUrl: '', evidence: '' });
                }}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-body font-bold text-textPrimary">Trademark / IP Submission Form</h3>
                <p className="text-xs text-textSecondary">
                  Submit brand trademark numbers or file infringement reports below.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Brand / Trademark Name</label>
                  <input 
                    type="text" 
                    name="brandName"
                    required
                    value={formData.brandName}
                    onChange={handleInputChange}
                    placeholder="e.g. AeroGrip Gear"
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Trademark Registration Number</label>
                  <input 
                    type="text" 
                    name="trademarkNumber"
                    required
                    value={formData.trademarkNumber}
                    onChange={handleInputChange}
                    placeholder="e.g. US Reg No. 7,492,810"
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">IP Owner Name</label>
                  <input 
                    type="text" 
                    name="ownerName"
                    required
                    value={formData.ownerName}
                    onChange={handleInputChange}
                    placeholder="Name of entity holding rights"
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Contact Email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="legal@brandowner.com"
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Infringing Seller / Product URL (Optional)</label>
                  <input 
                    type="url" 
                    name="infringementUrl"
                    value={formData.infringementUrl}
                    onChange={handleInputChange}
                    placeholder="http://localhost:5173/products/..."
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Supporting Evidence / Claims</label>
                  <textarea 
                    name="evidence"
                    required
                    rows="3"
                    value={formData.evidence}
                    onChange={handleInputChange}
                    placeholder="List registration classes, patent numbers, or details regarding the copied listing product details..."
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary resize-none"
                  ></textarea>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#FF4D4F] hover:bg-[#CF1322] text-white text-xs font-bold py-2.5 rounded-lg transition-colors shadow-sm mt-2"
              >
                Submit IP Protection Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default BrandRegistryPage;

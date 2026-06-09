import React, { useState } from 'react';

const BlogsPage = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const articles = [
    {
      title: "How to Negotiate Lower MOQs with Certified Factories",
      excerpt: "Minimum Order Quantities (MOQs) can be a hurdle for small brands. Learn 5 proven strategies to negotiate MOQs with global manufacturers.",
      content: "Minimum Order Quantities (MOQs) are standard requirements set by manufacturers to ensure production runs are cost-effective. However, for small businesses, high MOQs can tie up too much capital in inventory.\n\nHere are 5 strategies to negotiate lower MOQ limits successfully:\n\n1. Propose Sample Orders: Ask the factory to run a small batch first as an evaluation check. Suppliers are highly likely to agree if they believe there is potential for high-volume orders later.\n\n2. Order standard colors/shapes: Custom colors require manufacturers to purge and wash dye machinery. Ordering standard colors/casing styles lets factories combine your order with another production run.\n\n3. Offer to pay a surcharge: Suggest paying a 10-20% higher unit price for a smaller order volume. This offsets their startup and machine calibration costs.\n\n4. Purchase pre-made inventory: Ask if the factory holds surplus stock or overrun items in their warehouse. You can buy these direct without satisfying setup MOQs.\n\n5. Partner with consolidation agents: Use cargo LCL consolidation tools to share shipping container space, reducing logistics barriers.",
      date: "June 05, 2026",
      author: "Lin Wei, Sourcing Director",
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&q=80",
      readTime: "5 min read"
    },
    {
      title: "Air vs. Ocean Cargo: Sourcing Shipping Tariffs Compared",
      excerpt: "Choosing between air freight and sea containers impacts margins. Read our comparative analysis of logistics freight costs and timelines.",
      content: "When importing goods from manufacturing hubs, choosing between Air Cargo and Ocean Freight is one of your most critical decisions. It determines both your landed product costs and product turnover speeds.\n\nOcean Freight (LCL/FCL):\n- Best for: Heavy, large-volume cargo (furniture, bulk machinery, heavy packaging).\n- Cost: Extremely cost-effective ($1.50 - $2.50 per kg).\n- Timeline: Slow (25 to 40 days).\n\nAir Freight:\n- Best for: High-value electronics, cosmetics, or hot seasonal fashion.\n- Cost: Higher tariff ($4.50 - $6.50 per kg).\n- Timeline: Fast (6 to 10 business days).\n\nKey Decision Metric:\nRule of thumb is if your shipping weight exceeds 200 kgs and the delivery timeline allows, Ocean cargo is significantly more profitable. For samples or small cargo runs, Air Express courier is the preferred path.",
      date: "June 03, 2026",
      author: "Elena Petrova, Logistics Lead",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80",
      readTime: "7 min read"
    },
    {
      title: "A Complete Guide to Pre-Shipment Quality Inspections",
      excerpt: "Defending your sourcing contract starts at the factory floor. Learn standard quality audit tests and inspection guidelines.",
      content: "A pre-shipment inspection (PSI) is a systematic check performed on a random sample of finished units from your production run before they leave the factory floor.\n\nWhy PSIs are essential:\n1. Verify specifications: Confirm item dimensions, materials, colors, and branding details match the approved pre-production sample.\n2. Functionality tests: Ensure electronics charge correctly, joints move smoothly, and packaging survives drop tests.\n3. Escrow leverage: Inspection reports are binding documents under Trade Assurance. If a PSI fails, you can legally halt escrow payments to the supplier until corrected.\n\nStandard Inspection Criteria:\nInspectors use the AQL (Acceptable Quality Limit) standard to classify minor, major, and critical defects, providing you with a statistical pass/fail rating.",
      date: "May 28, 2026",
      author: "Marcus Vance, Quality Auditor",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
      readTime: "6 min read"
    }
  ];

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#FA8C16] to-[#FA541C] rounded-xl p-6 md:p-8 text-white shadow-md relative overflow-hidden mb-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-2xl relative z-10">
          <span className="bg-white/20 text-white text-[12px] font-bold uppercase tracking-wider px-3 py-1 rounded-full select-none">
            B2B Trade Insights
          </span>
          <h1 className="text-page font-black text-2xl md:text-3xl leading-tight mt-3">
            Bazario Sourcing & Logistics Blog
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed font-medium">
            Read expert trade guides, factory negotiation checklists, cargo customs regulations, and quality inspection updates from our team.
          </p>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((art, idx) => (
          <div 
            key={idx}
            className="bg-white border border-borderCustom rounded-xl overflow-hidden shadow-card hover:shadow-md transition-shadow cursor-pointer flex flex-col group"
            onClick={() => setSelectedArticle(art)}
          >
            {/* Cover image */}
            <div className="h-44 bg-gray-100 overflow-hidden relative select-none">
              <img 
                src={art.image} 
                alt={art.title} 
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" 
              />
              <span className="absolute top-3 right-3 bg-black/60 text-white text-[10px] font-bold px-2 py-0.5 rounded select-none">
                {art.readTime}
              </span>
            </div>

            {/* Details */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] text-textMuted font-bold uppercase tracking-wider block">
                  {art.date} • By {art.author.split(',')[0]}
                </span>
                <h4 className="text-[14px] font-bold text-textPrimary leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {art.title}
                </h4>
                <p className="text-xs text-textSecondary leading-relaxed line-clamp-3 pt-1">
                  {art.excerpt}
                </p>
              </div>

              <div className="border-t border-borderCustom mt-4 pt-3 text-xs font-semibold text-primary group-hover:underline select-none">
                Read Sourcing Guide →
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col border border-borderCustom overflow-hidden animate-slideUp">
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-borderCustom bg-[#FAFAFA] flex justify-between items-center select-none">
              <div className="leading-tight">
                <span className="text-[10px] text-textMuted uppercase font-bold tracking-wider">{selectedArticle.date}</span>
                <h3 className="text-xs font-bold text-textPrimary mt-0.5">Article Sourcing Details</h3>
              </div>
              <button 
                onClick={() => setSelectedArticle(null)}
                className="p-1 hover:bg-gray-200 rounded-full"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-textSecondary">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <h2 className="text-subtitle font-bold text-textPrimary leading-snug">
                {selectedArticle.title}
              </h2>
              
              <div className="flex items-center gap-2 text-xs text-textMuted border-b border-borderCustom/60 pb-3">
                <span>By <strong className="text-textSecondary">{selectedArticle.author}</strong></span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              {/* Cover Image in modal */}
              <div className="w-full h-56 rounded-lg bg-gray-100 overflow-hidden select-none">
                <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-full object-cover" />
              </div>

              <div className="text-body-sm text-textSecondary leading-relaxed whitespace-pre-wrap font-medium">
                {selectedArticle.content}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-borderCustom bg-[#FAFAFA] flex justify-end">
              <button 
                onClick={() => setSelectedArticle(null)}
                className="bg-primary hover:bg-primaryHover text-white text-xs font-semibold py-2 px-5 rounded-lg transition-colors shadow-sm"
              >
                Close Article
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default BlogsPage;

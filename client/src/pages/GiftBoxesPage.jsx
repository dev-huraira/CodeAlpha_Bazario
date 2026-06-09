import React, { useState, useMemo } from 'react';
import { useToast } from '../context/ToastContext';

const GiftBoxesPage = () => {
  const { showToast } = useToast();
  
  // Custom states
  const [selectedTheme, setSelectedTheme] = useState('corporate');
  const [packaging, setPackaging] = useState('premium_wood');
  const [brandingText, setBrandingText] = useState('');
  const [quantity, setQuantity] = useState(100);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const boxThemes = [
    {
      id: 'corporate',
      name: 'Corporate Tech Bundle',
      price: 45,
      image: 'https://images.unsplash.com/photo-1588682885994-0cfb2bd86b46?w=600&q=80',
      items: ['Wireless Mouse', 'Smart Watch S9', 'Leather Notebook', 'Insulated Coffee Mug']
    },
    {
      id: 'beauty',
      name: 'Ultimate Beauty Hamper',
      price: 38,
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
      items: ['Make-Up Brush Set', 'Moisturizing Cream 340g', 'Dior Rouge Lipstick', 'Scented Rose Candle']
    },
    {
      id: 'kitchen',
      name: 'Gourmet Kitchen Box',
      price: 65,
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
      items: ['Vitamix Blender', 'Stand Mixer attachments', 'Ceramic Dishes Set', 'Organic Chef Apron']
    },
    {
      id: 'books',
      name: 'Bookworms Delights Box',
      price: 25,
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80',
      items: ['Atomic Habits Book', 'Premium Moleskine Journal', 'Warm Knit Socks', 'Loose Leaf Chamomile Tea']
    }
  ];

  const activeBox = useMemo(() => {
    return boxThemes.find(b => b.id === selectedTheme) || boxThemes[0];
  }, [selectedTheme, boxThemes]);

  const packagingOptions = [
    { id: 'craft_card', name: 'Standard Craft Box (Eco)', extraPrice: 0 },
    { id: 'premium_wood', name: 'Premium Engraved Wooden Chest', extraPrice: 7.5 },
    { id: 'silk_luxe', name: 'Luxury Silk Lining Cardboard Box', extraPrice: 4.5 }
  ];

  const activePackaging = useMemo(() => {
    return packagingOptions.find(p => p.id === packaging) || packagingOptions[0];
  }, [packaging]);

  const unitPrice = activeBox.price + activePackaging.extraPrice;
  const totalPrice = unitPrice * quantity;

  // Wholesale tiered pricing discount logic
  const discountRate = useMemo(() => {
    if (quantity >= 500) return 0.2; // 20% off
    if (quantity >= 200) return 0.15; // 15% off
    if (quantity >= 100) return 0.1; // 10% off
    return 0;
  }, [quantity]);

  const finalPrice = totalPrice * (1 - discountRate);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      showToast('Wholesale Gift Box request submitted!', 'success');
    }, 1200);
  };

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#13C2C2] to-[#08979C] rounded-xl p-6 md:p-8 text-white shadow-md relative overflow-hidden mb-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-2xl relative z-10">
          <span className="bg-white/20 text-white text-[12px] font-bold uppercase tracking-wider px-3 py-1 rounded-full select-none">
            B2B Custom Packaging
          </span>
          <h1 className="text-page font-black text-2xl md:text-3xl leading-tight mt-3">
            Custom Gift Boxes & Sourcing Bundles
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed">
            Select standard themes, add your branding, choose premium packaging materials, and purchase wholesale boxes directly from top manufactures.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Theme Selection & Builder (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Theme Selector */}
          <div className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm">
            <h3 className="text-body font-bold text-textPrimary mb-4">1. Choose Gift Box Theme</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {boxThemes.map((box) => (
                <div
                  key={box.id}
                  onClick={() => setSelectedTheme(box.id)}
                  className={`border rounded-xl overflow-hidden cursor-pointer hover:shadow-sm transition-all flex flex-col ${
                    selectedTheme === box.id ? 'border-primary ring-2 ring-primary/10' : 'border-borderCustom'
                  }`}
                >
                  <div className="h-32 bg-gray-100 overflow-hidden relative select-none">
                    <img 
                      src={box.image} 
                      alt={box.name} 
                      className="w-full h-full object-cover" 
                    />
                    <span className="absolute bottom-2.5 right-2.5 bg-black/60 text-white text-[11px] font-bold px-2 py-0.5 rounded">
                      From ${box.price}/unit
                    </span>
                  </div>
                  <div className="p-3">
                    <h4 className="text-[13px] font-bold text-textPrimary">{box.name}</h4>
                    <p className="text-[11px] text-textSecondary truncate mt-1">
                      Includes: {box.items.join(', ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Packaging & Customization */}
          <div className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-body font-bold text-textPrimary">2. Customize Packaging & Logo</h3>
            
            {/* Box Style */}
            <div>
              <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                Packaging Material
              </label>
              <div className="flex flex-col gap-2">
                {packagingOptions.map((opt) => (
                  <label 
                    key={opt.id} 
                    className={`flex items-center justify-between border rounded-lg px-4 py-2.5 cursor-pointer text-body-sm transition-colors ${
                      packaging === opt.id ? 'bg-[#E6F7FF] border-primary font-medium text-primary' : 'border-borderCustom hover:bg-gray-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <input 
                        type="radio" 
                        name="packaging" 
                        checked={packaging === opt.id}
                        onChange={() => setPackaging(opt.id)}
                        className="text-primary focus:ring-primary"
                      />
                      <span>{opt.name}</span>
                    </span>
                    <span className="text-xs text-textSecondary font-normal">
                      {opt.extraPrice === 0 ? 'Free' : `+$${opt.extraPrice.toFixed(2)}/unit`}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Custom Logo Text */}
            <div>
              <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                Branding Text / Corporate Logo
              </label>
              <input
                type="text"
                value={brandingText}
                onChange={(e) => setBrandingText(e.target.value)}
                placeholder="Enter company name or branding text to engrave/print"
                className="w-full border border-borderCustom rounded-lg px-4 py-2.5 text-body focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary"
              />
              <p className="text-[11px] text-textMuted mt-1.5">
                Printed in monochrome on standard craft boxes or laser-engraved on premium wood chests.
              </p>
            </div>
          </div>

        </div>

        {/* Right Side: Sourcing Calculator & Invoice (5 cols) */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm sticky top-6">
            <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3.5">
              Wholesale Order Estimator
            </h3>

            {submitted ? (
              <div className="bg-[#E6F7FF] border border-[#91D5FF] text-primary p-5 rounded-lg text-center py-10 mt-4 animate-fadeIn">
                <span className="text-3xl block mb-2">📬</span>
                <h4 className="text-body font-bold">Inquiry Sent Successfully!</h4>
                <p className="text-body-sm text-textSecondary mt-2 leading-relaxed">
                  Our sourcing agent and custom packaging expert will verify your logo, prepare a layout proof, and send you a formal quotation via email in 2-4 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 bg-[#1677FF] hover:bg-primaryHover text-white text-xs font-semibold py-2 px-4 rounded-md transition-colors"
                >
                  Configure Another Box
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                
                {/* Selected Bundle Detail */}
                <div className="bg-[#F5F5F5] rounded-lg p-3.5 space-y-2 text-body-sm">
                  <div className="flex justify-between font-semibold">
                    <span>Selected Box:</span>
                    <span>{activeBox.name}</span>
                  </div>
                  <div className="flex justify-between text-xs text-textSecondary">
                    <span>Base Box Price:</span>
                    <span>${activeBox.price}.00</span>
                  </div>
                  <div className="flex justify-between text-xs text-textSecondary border-b border-borderCustom/60 pb-2">
                    <span>Packaging Upgrade:</span>
                    <span>+${activePackaging.extraPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-[13px] pt-1">
                    <span>Unit Sourcing Price:</span>
                    <span>${unitPrice.toFixed(2)}</span>
                  </div>
                </div>

                {/* Sourcing Quantity Slider */}
                <div>
                  <div className="flex justify-between text-body-sm font-semibold mb-1">
                    <span>Order Quantity:</span>
                    <span className="text-primary font-bold">{quantity} Boxes</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="1000"
                    step="50"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[10px] text-textMuted mt-1">
                    <span>Min: 50 pcs</span>
                    <span>Max: 1000 pcs</span>
                  </div>
                </div>

                {/* Sourcing Discount Tiers Info */}
                <div className="border border-borderCustom rounded-lg p-3 text-[11px] space-y-1 bg-[#F9F9F9]">
                  <div className="font-bold text-textPrimary text-xs mb-1">Wholesale Discount Tiers:</div>
                  <div className={`flex justify-between ${quantity >= 100 && quantity < 200 ? 'text-primary font-bold' : 'text-textSecondary'}`}>
                    <span>100+ Boxes (10% Discount)</span>
                    <span>Save 10%</span>
                  </div>
                  <div className={`flex justify-between ${quantity >= 200 && quantity < 500 ? 'text-primary font-bold' : 'text-textSecondary'}`}>
                    <span>200+ Boxes (15% Discount)</span>
                    <span>Save 15%</span>
                  </div>
                  <div className={`flex justify-between ${quantity >= 500 ? 'text-primary font-bold' : 'text-textSecondary'}`}>
                    <span>500+ Boxes (20% Discount)</span>
                    <span>Save 20%</span>
                  </div>
                </div>

                {/* Bill Breakdown */}
                <div className="border-t border-borderCustom pt-4 space-y-2 text-body-sm">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-medium">${totalPrice.toFixed(2)}</span>
                  </div>
                  {discountRate > 0 && (
                    <div className="flex justify-between text-success">
                      <span>Volume Discount ({discountRate * 100}%):</span>
                      <span>-${(totalPrice * discountRate).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-subtitle font-black border-t border-borderCustom pt-2 text-textPrimary">
                    <span>Total Sourcing:</span>
                    <span>${finalPrice.toFixed(2)}</span>
                  </div>
                </div>

                {/* Submit RFQ */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#1677FF] hover:bg-primaryHover text-white text-body-sm font-semibold py-2.5 rounded-lg transition-colors shadow-md mt-4 flex items-center justify-center gap-2"
                >
                  {loading ? 'Processing Sourcing Inquiry...' : 'Submit Sourcing Inquiry'}
                </button>
                <p className="text-[10px] text-center text-textMuted mt-1">
                  *Submitting a request binds no payment. Our sales team will follow up via email first.
                </p>
              </form>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default GiftBoxesPage;

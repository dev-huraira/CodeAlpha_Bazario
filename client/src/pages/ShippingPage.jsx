import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';

const ShippingPage = () => {
  const { showToast } = useToast();
  const [trackingId, setTrackingId] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const mockTrackingData = {
    'BZ-77890-US': {
      id: 'BZ-77890-US',
      dest: 'Los Angeles, USA 🇺🇸',
      carrier: 'COSCO Shipping Lines',
      vessel: 'COSCO STAR V.124',
      status: 'In Transit (Ocean)',
      steps: [
        { title: 'Cargo Sourcing Approved', desc: 'Manufacturer dispatch verification complete.', date: 'June 01, 2026', done: true },
        { title: 'Warehouse Packing & Export Inspection', desc: 'Loaded into 20ft container at Shenzhen warehouse.', date: 'June 03, 2026', done: true },
        { title: 'Customs cleared at origin port', desc: 'Sailing approval confirmed.', date: 'June 05, 2026', done: true },
        { title: 'Departed Port of Shenzhen', desc: 'Vessel in transit across the Pacific.', date: 'June 06, 2026', done: true, current: true },
        { title: 'Arrival at Port of Los Angeles', desc: 'Pending customs inspection.', date: 'Expected: June 22, 2026', done: false },
        { title: 'Final delivery via local courier', desc: 'FedEx freight drop-off.', date: 'Expected: June 25, 2026', done: false }
      ]
    },
    'BZ-45210-EU': {
      id: 'BZ-45210-EU',
      dest: 'Hamburg, Germany 🇩🇪',
      carrier: 'Lufthansa Cargo',
      vessel: 'LH-8402 Flight',
      status: 'Customs Clearing',
      steps: [
        { title: 'Cargo Sourcing Approved', desc: 'Manufacturer dispatch verification complete.', date: 'June 04, 2026', done: true },
        { title: 'Warehouse Packing & Export Inspection', desc: 'Sorted at Shanghai Air Cargo hub.', date: 'June 05, 2026', done: true },
        { title: 'Departed Shanghai Pudong Airport', desc: 'Flight completed transit.', date: 'June 07, 2026', done: true },
        { title: 'Arrived at Hamburg Airport Hub', desc: 'Local customs agents clearing documents.', date: 'June 08, 2026', done: true, current: true },
        { title: 'Out for Final Delivery', desc: 'DHL Express freight delivery.', date: 'Expected: June 10, 2026', done: false }
      ]
    }
  };

  const handleTrack = (e) => {
    e.preventDefault();
    if (!trackingId.trim()) return;
    setLoading(true);
    setTrackingResult(null);

    setTimeout(() => {
      setLoading(false);
      const cleanedId = trackingId.trim().toUpperCase();
      if (mockTrackingData[cleanedId]) {
        setTrackingResult(mockTrackingData[cleanedId]);
        showToast('Shipment located!', 'success');
      } else {
        showToast('Tracking ID not found.', 'error');
      }
    }, 800);
  };

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#FA8C16] to-[#D46B08] rounded-xl p-6 md:p-8 text-white shadow-md relative overflow-hidden mb-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-2xl relative z-10">
          <span className="bg-white/20 text-white text-[12px] font-bold uppercase tracking-wider px-3 py-1 rounded-full select-none">
            Global Cargo Logistics
          </span>
          <h1 className="text-page font-black text-2xl md:text-3xl leading-tight mt-3">
            Shipping Guidelines & Real-Time Tracking
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed">
            Track your sourcing cargo, inspect sea bill of lading details, air waybills, and view estimated delivery timelines directly.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Cargo Tracking Mock Tool (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-borderCustom rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3">
            🔍 Track Sourcing Shipments
          </h3>
          <p className="text-xs text-textSecondary leading-normal">
            Enter your Bazario cargo tracking number to check customs clearance status, vessel name, and delivery timeline progress.
          </p>

          <form onSubmit={handleTrack} className="flex gap-2">
            <input
              type="text"
              required
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="Try BZ-77890-US or BZ-45210-EU"
              className="flex-1 border border-borderCustom rounded-lg px-3.5 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary font-semibold placeholder-textMuted uppercase"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-primary hover:bg-primaryHover text-white px-5 rounded-lg text-xs font-semibold tracking-wide transition-colors focus:outline-none"
            >
              {loading ? 'Searching...' : 'Track'}
            </button>
          </form>

          {/* Tracking Result Details */}
          {trackingResult && (
            <div className="border border-borderCustom rounded-xl p-4 bg-[#F9F9F9] animate-fadeIn space-y-3.5 text-body-sm">
              <div className="border-b border-borderCustom/60 pb-2.5 flex justify-between items-center flex-wrap gap-1">
                <div>
                  <div className="text-[10px] text-textMuted uppercase font-bold">Tracking ID</div>
                  <div className="font-bold text-textPrimary">{trackingResult.id}</div>
                </div>
                <span className="bg-success/10 text-success border border-success/20 text-[10px] font-bold px-2.5 py-0.5 rounded-full select-none">
                  {trackingResult.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5 text-xs text-textSecondary">
                <div>
                  <span className="block text-[10px] text-textMuted">Destination</span>
                  <span className="font-semibold text-textPrimary">{trackingResult.dest}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-textMuted">Carrier Line</span>
                  <span className="font-semibold text-textPrimary">{trackingResult.carrier}</span>
                </div>
                <div className="col-span-2">
                  <span className="block text-[10px] text-textMuted">Vessel / Cargo Flight</span>
                  <span className="font-semibold text-textPrimary">{trackingResult.vessel}</span>
                </div>
              </div>

              {/* Timeline list */}
              <div className="border-t border-borderCustom/60 pt-3.5 space-y-4">
                <div className="text-[10px] text-textMuted uppercase font-bold tracking-wider mb-2">Transit Timeline</div>
                
                {trackingResult.steps.map((step, idx) => (
                  <div key={idx} className="flex gap-3 relative">
                    {/* Connecting line between steps */}
                    {idx < trackingResult.steps.length - 1 && (
                      <div className={`absolute left-2.5 top-5 w-0.5 h-10 -ml-[1px] ${step.done ? 'bg-success' : 'bg-gray-200'}`}></div>
                    )}

                    {/* Timeline bullet circle */}
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border z-10 ${
                      step.current
                        ? 'bg-primary border-primary text-white text-[9px] font-bold shadow-sm animate-pulse'
                        : step.done
                        ? 'bg-[#E8FFE8] border-success text-success text-[10px] font-bold'
                        : 'bg-white border-gray-300 text-gray-400 text-[9px]'
                    }`}>
                      {step.current ? '●' : step.done ? '✓' : ''}
                    </div>

                    {/* Text info */}
                    <div className="leading-snug">
                      <h5 className={`text-xs font-bold ${step.current ? 'text-primary' : 'text-textPrimary'}`}>
                        {step.title}
                      </h5>
                      <p className="text-[10px] text-textSecondary mt-0.5 leading-normal">{step.desc}</p>
                      <span className="block text-[9px] text-textMuted mt-1 font-semibold">{step.date}</span>
                    </div>
                  </div>
                ))}

              </div>
            </div>
          )}

        </div>

        {/* Right Side: Cargo Shipping Methods Guide (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-borderCustom rounded-xl p-5 shadow-sm space-y-6">
          <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3">
            🌍 Global Freight Transport Guide
          </h3>

          <div className="space-y-4">
            {/* Sea Freight */}
            <div className="flex gap-4">
              <span className="text-3xl select-none shrink-0">🚢</span>
              <div className="space-y-1">
                <h4 className="text-[14px] font-bold text-textPrimary">Ocean Freight (FCL / LCL Container Cargo)</h4>
                <p className="text-xs text-textSecondary leading-relaxed">
                  Best for high-volume items and heavy cargo runs. Standard Full Container Load (FCL 20ft/40ft) or Less than Container Load (LCL shared space). Delivery takes 25 to 40 days depending on maritime shipping routes.
                </p>
              </div>
            </div>

            {/* Air Freight */}
            <div className="flex gap-4 border-t border-borderCustom/60 pt-4">
              <span className="text-3xl select-none shrink-0">✈️</span>
              <div className="space-y-1">
                <h4 className="text-[14px] font-bold text-textPrimary">Standard Air Cargo (Airport-to-Airport)</h4>
                <p className="text-xs text-textSecondary leading-relaxed">
                  Ideal for high-value tech, cosmetics, or premium goods. Delivery takes 6 to 12 business days. Requires customs documentation clearance at destination airports.
                </p>
              </div>
            </div>

            {/* Express Couriers */}
            <div className="flex gap-4 border-t border-borderCustom/60 pt-4">
              <span className="text-3xl select-none shrink-0">🚚</span>
              <div className="space-y-1">
                <h4 className="text-[14px] font-bold text-textPrimary">Air Express Delivery (Door-to-Door Courier)</h4>
                <p className="text-xs text-textSecondary leading-relaxed">
                  Fastest option for samples, small inventory batches, or urgent shipments. Handled by global delivery partners (FedEx, DHL, UPS). Takes 3 to 6 days with automated custom clearing.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ShippingPage;

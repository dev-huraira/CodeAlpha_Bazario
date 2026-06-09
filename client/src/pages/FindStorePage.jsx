import React, { useState, useMemo } from 'react';

const FindStorePage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const warehouses = [
    {
      name: "Shenzhen Port Export Center",
      city: "Shenzhen, China",
      role: "Container Loading (FCL/LCL)",
      addr: "No. 42 Sourcing Blvd, Yantian Port Area, Shenzhen, GD",
      capacity: "150,000 sqm",
      hours: "24/7 Operations",
      status: "Active & Receiving",
      emoji: "🇨🇳"
    },
    {
      name: "Hamburg Port Logistics Terminal",
      city: "Hamburg, Germany",
      role: "Customs Clearing & Cross-Docking",
      addr: "Terminal Gate 4, Speicher Quarter, Hamburg",
      capacity: "85,000 sqm",
      hours: "06:00 - 22:00 (Mon-Sat)",
      status: "Active & Clearing",
      emoji: "🇩🇪"
    },
    {
      name: "Los Angeles Cargo Hub",
      city: "California, USA",
      role: "Deconsolidation & FedEx Dispatch",
      addr: "Terminal 9, Harbor Blvd, Port of Los Angeles, CA",
      capacity: "110,000 sqm",
      hours: "24/7 Operations",
      status: "Active & Receiving",
      emoji: "🇺🇸"
    },
    {
      name: "Toronto Gateway Depot",
      city: "Ontario, Canada",
      role: "Inland Delivery Logistics",
      addr: "Unit B, Logistics Parkway, Mississauga, ON",
      capacity: "60,000 sqm",
      hours: "08:00 - 18:00 (Mon-Fri)",
      status: "Operating normally",
      emoji: "🇨🇦"
    }
  ];

  const filteredWarehouses = useMemo(() => {
    return warehouses.filter(w => 
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.role.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#13C2C2] to-[#00A2AE] rounded-xl p-6 md:p-8 text-white shadow-md relative overflow-hidden mb-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-2xl relative z-10">
          <span className="bg-white/20 text-white text-[12px] font-bold uppercase tracking-wider px-3 py-1 rounded-full select-none">
            Global Trade Locations
          </span>
          <h1 className="text-page font-black text-2xl md:text-3xl leading-tight mt-3">
            Distribution Warehouses & Logistics Hubs
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed font-medium">
            Find addresses, warehousing capacities, and operational statuses for our global freight shipping, cargo consolidation, and local customs hubs.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Directory & Search (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by city or hub name (e.g. Hamburg, cargo, Canada)..."
              className="w-full border border-borderCustom rounded-xl py-3 pl-11 pr-4 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary placeholder-textMuted transition-all shadow-sm"
            />
            <span className="absolute left-4 top-3.5 text-textMuted select-none">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.608 10.608z" />
              </svg>
            </span>
          </div>

          {/* Directory Cards */}
          {filteredWarehouses.length === 0 ? (
            <div className="bg-white border border-borderCustom rounded-xl p-12 text-center shadow-sm">
              <span className="text-3xl block mb-2">🔍</span>
              <p className="text-textSecondary text-body font-medium">No logistics warehouses match your search query.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredWarehouses.map((w, idx) => (
                <div 
                  key={idx}
                  className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm flex gap-4 hover:shadow-md transition-shadow relative"
                >
                  {/* Country emoji flag icon */}
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-3xl shrink-0 select-none">
                    {w.emoji}
                  </div>

                  <div className="flex-1 space-y-2 text-body-sm">
                    <div className="flex justify-between items-start gap-2 flex-wrap">
                      <div>
                        <h4 className="text-[14px] font-bold text-textPrimary leading-snug">{w.name}</h4>
                        <span className="text-[10px] text-textMuted font-bold uppercase tracking-wider block mt-0.5">{w.role}</span>
                      </div>
                      <span className="bg-success/10 text-success border border-success/20 text-[10px] font-bold px-2 py-0.5 rounded-full select-none">
                        {w.status}
                      </span>
                    </div>

                    <p className="text-xs text-textSecondary leading-normal border-t border-borderCustom/60 pt-2">
                      {w.addr}
                    </p>

                    <div className="flex justify-between items-center text-[11px] text-textMuted pt-1 font-medium">
                      <span>Capacity: <strong className="text-textSecondary">{w.capacity}</strong></span>
                      <span>Hours: <strong className="text-textSecondary">{w.hours}</strong></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Map Mock Visual (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-borderCustom rounded-xl p-5 shadow-sm text-center space-y-4 select-none">
          <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3.5 text-left">
            🗺️ Global Shipping Lanes Connection
          </h3>
          
          {/* Creative visual CSS representation of global cargo map */}
          <div className="w-full aspect-[4/3] rounded-lg bg-slate-900 flex flex-col justify-between p-4 text-white font-mono text-[9px] relative overflow-hidden shadow-inner">
            {/* Grid pattern background */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]"></div>
            
            {/* Shipping Line curves representation */}
            <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 200 150">
              <path d="M20 75 Q100 20 180 75" fill="none" stroke="#1677FF" strokeWidth="1.5" strokeDasharray="3,3" />
              <path d="M20 75 Q100 130 180 75" fill="none" stroke="#1677FF" strokeWidth="1.5" strokeDasharray="3,3" />
            </svg>

            {/* Map node locations */}
            <div className="flex justify-between select-none relative z-10">
              <span className="bg-[#1A1A1A]/80 border border-gray-700 px-1.5 py-0.5 rounded">EU Hub (Hamburg) 🇩🇪</span>
              <span className="bg-[#1A1A1A]/80 border border-gray-700 px-1.5 py-0.5 rounded">US Hub (LA) 🇺🇸</span>
            </div>
            
            <div className="text-center font-bold text-xs py-8 text-primary relative z-10">
              Global Cargo Consolidation Routes
            </div>

            <div className="flex justify-center select-none relative z-10">
              <span className="bg-[#1A1A1A]/80 border border-gray-700 px-1.5 py-0.5 rounded">CN Hub (Shenzhen) 🇨🇳</span>
            </div>
          </div>

          <p className="text-[10px] text-textMuted leading-normal text-left">
            *LCL cargo shipped to our Shenzhen consolidation warehouse undergoes digital barcode sorting and loading into corresponding regional containers weekly.
          </p>
        </div>

      </div>
    </div>
  );
};

export default FindStorePage;

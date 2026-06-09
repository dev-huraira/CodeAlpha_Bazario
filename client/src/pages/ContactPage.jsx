import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';

const ContactPage = () => {
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dept, setDept] = useState('General Sourcing');
  const [message, setMessage] = useState('');

  const officeLocations = [
    {
      city: "Shenzhen Hub",
      role: "Sourcing & Factory Audits",
      addr: "High-Tech Industrial Park, Nanshan District, Shenzhen, China",
      tel: "+86 755 8892 4210",
      email: "sz-sourcing@bazario.com",
      flag: "🇨🇳"
    },
    {
      city: "Hamburg Office",
      role: "Logistics & Customs Clearing",
      addr: "Speicherstadt Logistics Quarter, Hamburg, Germany",
      tel: "+49 40 4452 7789",
      email: "eu-logistics@bazario.com",
      flag: "🇩🇪"
    },
    {
      city: "New York HQ",
      role: "Global Trade & Trade Assurance",
      addr: "Financial District, Lower Manhattan, New York, USA",
      tel: "+1 212 552 1004",
      email: "trade-support@bazario.com",
      flag: "🇺🇸"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      showToast('Contact request sent successfully!', 'success');
    }, 1200);
  };

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#1890FF] to-[#13C2C2] rounded-xl p-6 md:p-8 text-white shadow-md relative overflow-hidden mb-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-2xl relative z-10">
          <span className="bg-white/20 text-white text-[12px] font-bold uppercase tracking-wider px-3 py-1 rounded-full select-none">
            Get in Touch
          </span>
          <h1 className="text-page font-black text-2xl md:text-3xl leading-tight mt-3">
            Contact Trade Specialists & Sourcing Directors
          </h1>
          <p className="text-body-sm opacity-90 mt-2 leading-relaxed font-medium">
            Have questions about custom cargo, large-scale supply audits, or Trade Assurance coverage? Reach out directly to our regional offices.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Regional Office Cards (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <h3 className="text-subtitle font-bold text-textPrimary px-1">
            Our Regional Sourcing & Customs Offices
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {officeLocations.map((loc, idx) => (
              <div 
                key={idx}
                className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm space-y-3 relative hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl select-none leading-none">{loc.flag}</span>
                  <div>
                    <h4 className="text-[14px] font-bold text-textPrimary">{loc.city}</h4>
                    <span className="text-[10px] text-textMuted font-bold uppercase tracking-wider block">{loc.role}</span>
                  </div>
                </div>

                <p className="text-xs text-textSecondary leading-normal pt-1 border-t border-borderCustom/60">
                  {loc.addr}
                </p>

                <div className="text-[11px] space-y-1">
                  <div>
                    <span className="text-textMuted">Tel:</span> <strong className="text-textSecondary">{loc.tel}</strong>
                  </div>
                  <div>
                    <span className="text-textMuted">Email:</span> <a href={`mailto:${loc.email}`} className="text-primary hover:underline">{loc.email}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Contact/Inquiry Form (5 cols) */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-borderCustom rounded-xl p-5 shadow-sm sticky top-6">
            <h3 className="text-body font-bold text-textPrimary border-b border-borderCustom pb-3.5">
              Submit Sourcing Inquiry
            </h3>

            {submitted ? (
              <div className="bg-[#E6F7FF] border border-[#91D5FF] text-primary p-5 rounded-lg text-center py-10 mt-4 animate-fadeIn">
                <span className="text-3xl block mb-2">📬</span>
                <h4 className="text-body font-bold">Message Submitted!</h4>
                <p className="text-body-sm text-textSecondary mt-2 leading-relaxed">
                  Thank you for reaching out. We have logged your sourcing query. A designated trade specialist will respond to you via email in 2-4 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-6 bg-[#1677FF] hover:bg-primaryHover text-white text-xs font-semibold py-2 px-4 rounded-md transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                
                {/* Full Name */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full border border-borderCustom rounded-lg px-4 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary"
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full border border-borderCustom rounded-lg px-4 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary"
                  />
                </div>

                {/* Department dropdown */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Sourcing Department
                  </label>
                  <select
                    value={dept}
                    onChange={(e) => setDept(e.target.value)}
                    className="w-full border border-borderCustom rounded-lg px-3 py-2 text-body-sm focus:outline-none focus:border-primary bg-white text-textPrimary font-semibold"
                  >
                    <option value="General Sourcing">General Sourcing Inquiry</option>
                    <option value="OEM/ODM Customization">Custom Manufacturing / Branding</option>
                    <option value="Logistics & Shipping">Logistics Freight & Customs</option>
                    <option value="Billing & Trade Assurance">Billing & Buyer Protection</option>
                  </select>
                </div>

                {/* Sourcing Message */}
                <div>
                  <label className="block text-body-sm font-semibold text-textPrimary mb-1.5">
                    Detailed Sourcing Requirements
                  </label>
                  <textarea
                    required
                    rows="4"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your inquiry or wholesale sourcing requirements thoroughly (including target quantities if applicable)."
                    className="w-full border border-borderCustom rounded-lg px-4 py-2 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary resize-none placeholder-textMuted"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#1677FF] hover:bg-primaryHover text-white text-body-sm font-semibold py-2.5 rounded-lg transition-colors shadow-md mt-4 flex items-center justify-center gap-2"
                >
                  {loading ? 'Submitting Inquiry...' : 'Submit Sourcing Inquiry'}
                </button>
              </form>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;

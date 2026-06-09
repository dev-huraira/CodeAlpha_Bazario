import React, { useState } from 'react';

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Huraian S.',
    company: 'Alpha Global Sourcing Inc.',
    email: 'huraian@alphaglobal.com',
    phone: '+1 (555) 019-2834',
    language: 'English',
    currency: 'USD'
  });

  const [addresses, setAddresses] = useState([
    { id: 1, label: "Primary Depot", street: "2045 Gateway Blvd, Suite 120", city: "San Jose", state: "CA", zip: "95110", country: "United States", isDefault: true },
    { id: 2, label: "East Coast Hub", street: "100 Port Street, Dock 4", city: "Newark", state: "NJ", zip: "07105", country: "United States", isDefault: false }
  ]);

  const [notifications, setNotifications] = useState({
    orderStatus: true,
    rfqTenders: true,
    recommendations: false,
    marketReports: true,
    smsAlerts: false
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const triggerSaveSuccess = () => {
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    triggerSaveSuccess();
  };

  const deleteAddress = (id) => {
    setAddresses(prev => prev.filter(addr => addr.id !== id));
  };

  const makeDefaultAddress = (id) => {
    setAddresses(prev => prev.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
  };

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-12 font-sans">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-borderCustom pb-5 mb-6">
        <div>
          <h1 className="text-[22px] font-black text-textPrimary tracking-tight">Sourcing Dashboard Settings</h1>
          <p className="text-xs text-textSecondary mt-1">Configure company profiles, distribution warehouse hubs, and procurement alerts.</p>
        </div>
        {saveSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-3.5 py-1.5 rounded-lg text-xs font-semibold animate-pulse flex items-center gap-1.5">
            <span>✓</span> Changes saved successfully!
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Settings Navigation Sidebar (3 cols) */}
        <div className="lg:col-span-3 bg-white border border-borderCustom rounded-xl p-4 shadow-sm space-y-1">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2.5 ${
              activeTab === 'profile' 
                ? 'bg-primary text-white shadow-sm' 
                : 'text-textSecondary hover:bg-gray-50 hover:text-textPrimary'
            }`}
          >
            <span>🏢</span> Company Profile
          </button>
          <button 
            onClick={() => setActiveTab('addresses')}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2.5 ${
              activeTab === 'addresses' 
                ? 'bg-primary text-white shadow-sm' 
                : 'text-textSecondary hover:bg-gray-50 hover:text-textPrimary'
            }`}
          >
            <span>📍</span> Sourcing Addresses
          </button>
          <button 
            onClick={() => setActiveTab('notifications')}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2.5 ${
              activeTab === 'notifications' 
                ? 'bg-primary text-white shadow-sm' 
                : 'text-textSecondary hover:bg-gray-50 hover:text-textPrimary'
            }`}
          >
            <span>🔔</span> Alert Notifications
          </button>
        </div>

        {/* Settings Content Area (9 cols) */}
        <div className="lg:col-span-9 bg-white border border-borderCustom rounded-xl p-6 shadow-sm min-h-[400px]">
          
          {/* Tab 1: Profile */}
          {activeTab === 'profile' && (
            <form onSubmit={handleProfileSubmit} className="space-y-6">
              <div>
                <h3 className="text-body font-bold text-textPrimary">Company Profile details</h3>
                <p className="text-xs text-textSecondary mt-0.5">Manage your organization's business details used in contract invoices.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Account Representative</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={profile.name} 
                    onChange={handleProfileChange}
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Registered Company Name</label>
                  <input 
                    type="text" 
                    name="company" 
                    value={profile.company} 
                    onChange={handleProfileChange}
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Procurement Email</label>
                  <input 
                    type="email" 
                    name="email" 
                    value={profile.email} 
                    onChange={handleProfileChange}
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Telephone Contact</label>
                  <input 
                    type="text" 
                    name="phone" 
                    value={profile.phone} 
                    onChange={handleProfileChange}
                    className="w-full px-3.5 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Preferred System Language</label>
                  <select 
                    name="language" 
                    value={profile.language} 
                    onChange={handleProfileChange}
                    className="w-full px-3 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option>English</option>
                    <option>Chinese (简体中文)</option>
                    <option>Spanish (Español)</option>
                    <option>German (Deutsch)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-textSecondary">Default Invoice Currency</label>
                  <select 
                    name="currency" 
                    value={profile.currency} 
                    onChange={handleProfileChange}
                    className="w-full px-3 py-2 border border-borderCustom rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>CNY (¥)</option>
                    <option>GBP (£)</option>
                  </select>
                </div>
              </div>

              <div className="border-t border-borderCustom pt-5 flex justify-end">
                <button 
                  type="submit" 
                  className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-lg text-xs font-bold transition-colors shadow-sm"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          )}

          {/* Tab 2: Addresses */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-body font-bold text-textPrimary">Warehouse & Sourcing Depots</h3>
                  <p className="text-xs text-textSecondary mt-0.5">Configure target delivery points for bulk cargo and cargo forwarding.</p>
                </div>
                <button 
                  onClick={() => {
                    const newAddr = {
                      id: Date.now(),
                      label: `Depot #${addresses.length + 1}`,
                      street: "New Sourcing Warehouse Blvd",
                      city: "Seattle",
                      state: "WA",
                      zip: "98101",
                      country: "United States",
                      isDefault: false
                    };
                    setAddresses(prev => [...prev, newAddr]);
                    triggerSaveSuccess();
                  }}
                  className="border border-borderCustom hover:bg-gray-50 text-textPrimary px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
                >
                  <span>+</span> Add Depot
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.length === 0 ? (
                  <div className="col-span-2 text-center py-10 text-xs text-textSecondary border-2 border-dashed border-borderCustom rounded-xl">
                    No sourcing addresses registered yet.
                  </div>
                ) : (
                  addresses.map((addr) => (
                    <div key={addr.id} className={`p-4 rounded-xl border flex flex-col justify-between gap-4 ${
                      addr.isDefault ? 'border-primary bg-blue-50/10' : 'border-borderCustom'
                    }`}>
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-textPrimary">{addr.label}</span>
                          {addr.isDefault && (
                            <span className="bg-primary/10 text-primary border border-primary/20 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full select-none">
                              DEFAULT
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-textSecondary leading-normal">
                          {addr.street}<br />
                          {addr.city}, {addr.state} {addr.zip}<br />
                          {addr.country}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 border-t border-borderCustom pt-3 mt-1 text-[11px]">
                        {!addr.isDefault && (
                          <button 
                            onClick={() => makeDefaultAddress(addr.id)}
                            className="text-primary hover:underline font-bold"
                          >
                            Set Default
                          </button>
                        )}
                        <button 
                          onClick={() => {
                            deleteAddress(addr.id);
                            triggerSaveSuccess();
                          }}
                          className="text-red-500 hover:underline font-bold ml-auto"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Tab 3: Notifications */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-body font-bold text-textPrimary">Notification Preferences</h3>
                <p className="text-xs text-textSecondary mt-0.5">Control which procurement notices and weekly catalog digests are sent to you.</p>
              </div>

              <div className="divide-y divide-borderCustom">
                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-textPrimary">Order Status Alerts</h4>
                    <p className="text-[11px] text-textSecondary">Receive transaction statements, cargo tracking logs, and payment escrow updates.</p>
                  </div>
                  <button 
                    onClick={() => handleToggle('orderStatus')}
                    className={`w-10 h-6 rounded-full transition-colors relative flex items-center px-1.5 focus:outline-none shrink-0 ${
                      notifications.orderStatus ? 'bg-primary' : 'bg-gray-200'
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${
                      notifications.orderStatus ? 'translate-x-3.5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-textPrimary">RFQ Tender Matches</h4>
                    <p className="text-[11px] text-textSecondary">Get real-time notification alerts when verified manufacturers reply to your RFQ requests.</p>
                  </div>
                  <button 
                    onClick={() => handleToggle('rfqTenders')}
                    className={`w-10 h-6 rounded-full transition-colors relative flex items-center px-1.5 focus:outline-none shrink-0 ${
                      notifications.rfqTenders ? 'bg-primary' : 'bg-gray-200'
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${
                      notifications.rfqTenders ? 'translate-x-3.5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-textPrimary">Sourcing Recommendations</h4>
                    <p className="text-[11px] text-textSecondary">Receive automated product suggestions and newly onboarded factories matching your categories.</p>
                  </div>
                  <button 
                    onClick={() => handleToggle('recommendations')}
                    className={`w-10 h-6 rounded-full transition-colors relative flex items-center px-1.5 focus:outline-none shrink-0 ${
                      notifications.recommendations ? 'bg-primary' : 'bg-gray-200'
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${
                      notifications.recommendations ? 'translate-x-3.5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-textPrimary">Trade Market Reports</h4>
                    <p className="text-[11px] text-textSecondary">Subscribe to weekly B2B logistics guides, price indexing indices, and tariff updates.</p>
                  </div>
                  <button 
                    onClick={() => handleToggle('marketReports')}
                    className={`w-10 h-6 rounded-full transition-colors relative flex items-center px-1.5 focus:outline-none shrink-0 ${
                      notifications.marketReports ? 'bg-primary' : 'bg-gray-200'
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${
                      notifications.marketReports ? 'translate-x-3.5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-textPrimary">SMS Direct Alerts</h4>
                    <p className="text-[11px] text-textSecondary">Receive container delivery notifications and urgent buyer-seller message texts via phone.</p>
                  </div>
                  <button 
                    onClick={() => handleToggle('smsAlerts')}
                    className={`w-10 h-6 rounded-full transition-colors relative flex items-center px-1.5 focus:outline-none shrink-0 ${
                      notifications.smsAlerts ? 'bg-primary' : 'bg-gray-200'
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${
                      notifications.smsAlerts ? 'translate-x-3.5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              </div>

              <div className="border-t border-borderCustom pt-5 flex justify-end">
                <button 
                  onClick={triggerSaveSuccess}
                  className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-lg text-xs font-bold transition-colors shadow-sm"
                >
                  Save Alert Preferences
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default SettingsPage;

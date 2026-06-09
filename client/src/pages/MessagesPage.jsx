import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';

const MessagesPage = () => {
  const { user } = useAuth();
  
  // Chat thread list
  const [threads, setThreads] = useState([
    {
      id: 'shenzhen_tech',
      name: 'Shenzhen Tech Manufacturing Co.',
      role: 'Electronics Supplier',
      avatar: '🏭',
      online: true,
      unread: true,
      lastMsg: 'Hello! We reviewed your mechanical keyboard requirements. Samples can be shipped tomorrow.',
      history: [
        { sender: 'supplier', text: 'Welcome to Shenzhen Tech. How can we help you customize your order?', time: '10:30 AM' },
        { sender: 'buyer', text: 'Hi! I am looking to customize a batch of mechanical keyboards. Do you offer custom branding?', time: '10:45 AM' },
        { sender: 'supplier', text: 'Yes, we can screen-print your logo on the casing and dye-sub keycaps. Standard MOQ is 500 units.', time: '10:48 AM' },
        { sender: 'buyer', text: 'Great. Can we start with 10 units for internal sample evaluation?', time: '11:02 AM' },
        { sender: 'supplier', text: 'Hello! We reviewed your mechanical keyboard requirements. Samples can be shipped tomorrow.', time: '11:05 AM' }
      ]
    },
    {
      id: 'zhejiang_pack',
      name: 'Zhejiang Eco-Packaging Ltd.',
      role: 'Custom Boxes & Hampers',
      avatar: '📦',
      online: false,
      unread: false,
      lastMsg: 'Standard MOQ for printed craft boxes is 500 boxes.',
      history: [
        { sender: 'supplier', text: 'Hello, we are packaging manufacturers in Zhejiang. We specialize in eco-friendly gift boxes.', time: 'Yesterday' },
        { sender: 'buyer', text: 'Do you offer wooden boxes with laser engraving?', time: 'Yesterday' },
        { sender: 'supplier', text: 'Yes, premium engraved wooden chests are available. Standard MOQ for printed craft boxes is 500 boxes.', time: 'Yesterday' }
      ]
    },
    {
      id: 'berlin_log',
      name: 'Berlin Logistics Forwarders',
      role: 'Logistics Customs Clearance',
      avatar: '🚢',
      online: true,
      unread: false,
      lastMsg: 'Your ocean container cleared customs in Hamburg.',
      history: [
        { sender: 'supplier', text: 'Customs paperwork received for tracking ID BZ-77890-US.', time: '2 Days ago' },
        { sender: 'buyer', text: 'Is the container clearing customs smoothly?', time: '2 Days ago' },
        { sender: 'supplier', text: 'Your ocean container cleared customs in Hamburg.', time: 'Yesterday' }
      ]
    }
  ]);

  const [activeThreadId, setActiveThreadId] = useState('shenzhen_tech');
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const feedEndRef = useRef(null);

  const activeThread = threads.find(t => t.id === activeThreadId) || threads[0];

  // Auto-scroll to bottom of chat
  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread.history, isTyping]);

  // Handle Send message
  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const currentMsgText = inputText.trim();
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 1. Add message to active thread history
    const updatedThreads = threads.map(t => {
      if (t.id === activeThreadId) {
        return {
          ...t,
          lastMsg: currentMsgText,
          unread: false,
          history: [...t.history, { sender: 'buyer', text: currentMsgText, time: timeNow }]
        };
      }
      return t;
    });

    setThreads(updatedThreads);
    setInputText('');

    // 2. Simulate supplier auto-reply typing indicator after 800ms
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      
      // Compute automatic reply based on keywords in user message
      let replyText = "Thank you for details. Let me discuss your requirements with our production director and get back to you shortly.";
      const query = currentMsgText.toLowerCase();

      if (query.includes('price') || query.includes('discount') || query.includes('cost')) {
        replyText = "For bulk volume quantities exceeding 1,000 units, we can apply an additional 12% wholesale discount. I will draft a revised trade assurance invoice.";
      } else if (query.includes('sample') || query.includes('inspect') || query.includes('quality')) {
        replyText = "Understood. We will prepare pre-shipment sample models and schedule the 3rd-party inspection audit at our factory warehouse.";
      } else if (query.includes('hello') || query.includes('hi') || query.includes('hey')) {
        replyText = "Hi! Let me know your exact specifications (MOQ, target delivery port, branding options) so I can prepare a quotation sheet.";
      }

      // Add supplier reply to thread
      setThreads(prevThreads => prevThreads.map(t => {
        if (t.id === activeThreadId) {
          return {
            ...t,
            lastMsg: replyText,
            history: [...t.history, { sender: 'supplier', text: replyText, time: timeNow }]
          };
        }
        return t;
      }));

    }, 2000);
  };

  const handleThreadSelect = (id) => {
    setActiveThreadId(id);
    // Mark read
    setThreads(threads.map(t => {
      if (t.id === id) {
        return { ...t, unread: false };
      }
      return t;
    }));
  };

  return (
    <div className="w-full text-textPrimary animate-fadeIn pb-6 font-sans">
      <div className="bg-white border border-borderCustom rounded-xl shadow-card overflow-hidden flex h-[70vh] min-h-[500px]">
        
        {/* Left Side: Threads List (4 cols md, full w mobile) */}
        <div className="w-[80px] sm:w-[280px] shrink-0 border-r border-borderCustom flex flex-col bg-[#FAFAFA] select-none">
          <div className="p-4 border-b border-borderCustom font-bold text-[15px] hidden sm:block">
            📬 Supplier Messenger
          </div>
          <div className="flex-1 overflow-y-auto py-2.5 space-y-1">
            {threads.map((t) => (
              <div
                key={t.id}
                onClick={() => handleThreadSelect(t.id)}
                className={`flex items-center gap-3 px-3 py-3.5 cursor-pointer transition-colors ${
                  activeThreadId === t.id 
                    ? 'bg-blue-50/70 border-l-4 border-primary text-primary' 
                    : 'hover:bg-gray-100 border-l-4 border-transparent text-textPrimary'
                }`}
              >
                {/* Avatar */}
                <div className="w-10 h-10 rounded-lg bg-white border border-borderCustom flex items-center justify-center text-xl shrink-0 shadow-sm relative">
                  {t.avatar}
                  {t.online && (
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success border-2 border-white rounded-full"></span>
                  )}
                </div>

                {/* Details (Hidden on tiny screens) */}
                <div className="flex-1 min-w-0 hidden sm:block">
                  <div className="flex justify-between items-baseline">
                    <h4 className={`text-xs truncate font-bold ${t.unread ? 'text-textPrimary font-black' : 'text-textPrimary'}`}>
                      {t.name.split(' ')[0]} {t.name.split(' ')[1] || ''}
                    </h4>
                    {t.unread && (
                      <span className="w-2 h-2 bg-primary rounded-full shrink-0"></span>
                    )}
                  </div>
                  <p className="text-[10px] text-textSecondary truncate mt-0.5">{t.role}</p>
                  <p className="text-[11px] text-textMuted truncate mt-1">{t.lastMsg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Conversation Area (8 cols md) */}
        <div className="flex-1 flex flex-col bg-white">
          {/* Header */}
          <div className="px-5 py-4 border-b border-borderCustom flex items-center justify-between bg-[#FAFAFA] select-none">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white border border-borderCustom flex items-center justify-center text-lg shadow-sm">
                {activeThread.avatar}
              </div>
              <div>
                <h3 className="text-xs font-bold text-textPrimary leading-tight flex items-center gap-2">
                  <span>{activeThread.name}</span>
                  <span className="bg-primary/10 text-primary text-[9px] font-bold px-1.5 py-0.5 rounded-full select-none uppercase">
                    Verified
                  </span>
                </h3>
                <span className="text-[10px] text-textSecondary flex items-center gap-1 mt-0.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${activeThread.online ? 'bg-success' : 'bg-gray-300'}`}></span>
                  <span>{activeThread.online ? 'Online' : 'Offline'}</span>
                </span>
              </div>
            </div>

            <div className="text-[11px] text-textSecondary font-semibold hidden md:block">
              Response Rate: <strong className="text-success">&lt;2h</strong>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50/50">
            {activeThread.history.map((msg, idx) => {
              const isBuyer = msg.sender === 'buyer';
              return (
                <div
                  key={idx}
                  className={`flex ${isBuyer ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                >
                  <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-body-sm shadow-xs ${
                    isBuyer
                      ? 'bg-primary text-white rounded-br-none'
                      : 'bg-white border border-borderCustom text-textPrimary rounded-bl-none'
                  }`}>
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    <span className={`block text-[9px] text-right mt-1.5 font-medium select-none ${
                      isBuyer ? 'text-blue-100' : 'text-textMuted'
                    }`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start animate-pulse">
                <div className="bg-white border border-borderCustom rounded-2xl rounded-bl-none px-4 py-2.5 text-body-sm shadow-xs flex items-center gap-1.5">
                  <span className="text-textSecondary text-xs">Supplier is typing</span>
                  <span className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </span>
                </div>
              </div>
            )}

            <div ref={feedEndRef}></div>
          </div>

          {/* Footer Input Bar */}
          <div className="p-4 border-t border-borderCustom bg-[#FAFAFA]">
            {user ? (
              <form onSubmit={handleSend} className="flex gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type a message to supplier (e.g. ask about 'price' or 'samples')..."
                  className="flex-1 border border-borderCustom rounded-lg px-4 py-2.5 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none bg-white text-textPrimary placeholder-textMuted"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="bg-[#1677FF] hover:bg-primaryHover disabled:opacity-50 text-white font-semibold text-xs px-6 rounded-lg transition-colors focus:outline-none flex items-center justify-center shrink-0"
                >
                  Send
                </button>
              </form>
            ) : (
              <div className="text-center py-2.5 text-body-sm text-textSecondary font-semibold select-none">
                🔒 You must be <a href="/login" className="text-primary hover:underline">logged in</a> to message suppliers.
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

export default MessagesPage;

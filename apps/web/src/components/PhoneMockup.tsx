import React, { useState, useEffect, useRef } from 'react';

// ============================================
// MockRocket Phone Mockup Component
// Full replication with floating animation
// matching the uploaded video (mockrocket.mp4)
// ============================================

const PhoneMockup = () => {
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      setMousePos({ x: x * 12, y: y * -12 });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const messages = [
    { id: 1, text: 'Hey guys! 👋', sender: 'me', time: 'Monday 12:02 AM' },
    { id: 2, text: 'Everyone ready for a meet?', sender: 'me', time: 'Monday 12:02 AM' },
    { id: 3, text: "Yes I'm ready, you can start product meeting 😊", sender: 'other', time: 'Monday 12:05 AM', avatar: 'https://i.pravatar.cc/150?img=11' },
    { id: 4, type: 'link', title: 'MockRocket.io', url: 'https://dribbble.com/shots/20165755...', sender: 'other', time: 'Monday 12:08 AM', avatar: 'https://i.pravatar.cc/150?img=12' },
    { id: 5, text: 'That thing is Perfect! 🔥', sender: 'other', time: 'Monday 12:12 AM', avatar: 'https://i.pravatar.cc/150?img=5' },
    { id: 6, text: 'Great guys!', sender: 'me', time: 'Monday 12:13 AM' },
    { id: 7, text: 'Hey', sender: 'other', time: 'Monday 12:14 AM', avatar: 'https://i.pravatar.cc/150?img=3' },
    { id: 8, text: "how it's going", sender: 'other', time: 'Monday 12:14 AM', avatar: 'https://i.pravatar.cc/150?img=3' },
  ];

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full bg-black flex items-center justify-center overflow-hidden relative"
      style={{ perspective: '1200px' }}
    >
      {/* CSS Keyframes for animations */}
      <style>{`
        @keyframes floatLeft {
          0%, 100% { transform: rotateY(18deg) rotateX(-4deg) translateZ(30px) translateY(0px); }
          50% { transform: rotateY(18deg) rotateX(-4deg) translateZ(30px) translateY(-12px); }
        }
        @keyframes floatRight {
          0%, 100% { transform: rotateY(-18deg) rotateX(-4deg) translateZ(30px) translateY(0px); }
          50% { transform: rotateY(-18deg) rotateX(-4deg) translateZ(30px) translateY(-12px); }
        }
        @keyframes enterLeft {
          0% { opacity: 0; transform: rotateY(-70deg) rotateX(5deg) translateX(-300px) translateZ(-100px); }
          60% { opacity: 1; transform: rotateY(22deg) rotateX(-6deg) translateX(10px) translateZ(40px); }
          100% { opacity: 1; transform: rotateY(18deg) rotateX(-4deg) translateX(0) translateZ(30px); }
        }
        @keyframes enterRight {
          0% { opacity: 0; transform: rotateY(70deg) rotateX(5deg) translateX(300px) translateZ(-100px); }
          60% { opacity: 1; transform: rotateY(-22deg) rotateX(-6deg) translateX(-10px) translateZ(40px); }
          100% { opacity: 1; transform: rotateY(-18deg) rotateX(-4deg) translateX(0) translateZ(30px); }
        }
        @keyframes gentlePulse {
          0%, 100% { opacity: 0.02; }
          50% { opacity: 0.05; }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .phone-left-enter {
          animation: enterLeft 1.8s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }
        .phone-right-enter {
          animation: enterRight 1.8s cubic-bezier(0.23, 1, 0.32, 1) 0.15s forwards;
          opacity: 0;
        }
        .phone-left-float {
          animation: floatLeft 4s ease-in-out infinite;
          animation-delay: 1.8s;
        }
        .phone-right-float {
          animation: floatRight 4s ease-in-out infinite;
          animation-delay: 1.95s;
        }
        .ambient-glow {
          animation: gentlePulse 6s ease-in-out infinite;
        }
        .bezel-shimmer {
          background: linear-gradient(
            105deg,
            transparent 40%,
            rgba(255,255,255,0.08) 45%,
            rgba(255,255,255,0.15) 50%,
            rgba(255,255,255,0.08) 55%,
            transparent 60%
          );
          background-size: 200% 100%;
          animation: shimmer 8s ease-in-out infinite;
        }
      `}</style>

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-white ambient-glow blur-3xl" />
      </div>

      <div
        className="relative flex items-center justify-center gap-6 md:gap-20"
        style={{
          transform: `rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.15s ease-out',
        }}
      >
        {/* ===== LEFT PHONE: Chat Screen ===== */}
        <div
          className="relative"
          style={{
            transformStyle: 'preserve-3d',
            animation: mounted
              ? 'enterLeft 1.8s cubic-bezier(0.23, 1, 0.32, 1) forwards, floatLeft 4s ease-in-out 1.8s infinite'
              : 'none',
            opacity: mounted ? 1 : 0,
          }}
        >
          <PhoneFrame>
            {/* Header */}
            <div className="flex items-center justify-between px-4 pt-3 pb-2 bg-white/90 backdrop-blur-sm">
              <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <span className="text-sm font-semibold text-gray-800">Meeting Details</span>
              <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Tabs */}
            <div className="flex px-4 pb-2 bg-white/90 backdrop-blur-sm gap-1">
              <button className="flex-1 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-full transition-colors">
                Chat
              </button>
              <button className="flex-1 py-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-full flex items-center justify-center gap-1 transition-colors">
                Participants
                <span className="text-[10px] bg-gray-200 text-gray-600 rounded-full px-1.5 py-0.5">6</span>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 bg-gray-50/50">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'other' && msg.avatar && (
                    <img src={msg.avatar} alt="" className="w-6 h-6 rounded-full mr-2 mt-1 flex-shrink-0" />
                  )}
                  <div className={`max-w-[78%] ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                    {msg.type === 'link' ? (
                      <div className="bg-white rounded-2xl rounded-tl-md shadow-sm border border-gray-100 overflow-hidden">
                        <div className="bg-gray-900 px-3 py-2.5 flex items-center gap-2">
                          <div className="w-5 h-5 bg-white rounded flex items-center justify-center flex-shrink-0">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-gray-900">
                              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor" />
                            </svg>
                          </div>
                          <span className="text-white text-xs font-semibold">MockRocket.io</span>
                        </div>
                        <div className="px-3 py-2">
                          <p className="text-[10px] text-blue-500 truncate">{msg.url}</p>
                        </div>
                      </div>
                    ) : (
                      <div
                        className={`px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                          msg.sender === 'me'
                            ? 'bg-blue-600 text-white rounded-tr-md'
                            : 'bg-white text-gray-800 rounded-tl-md shadow-sm border border-gray-100'
                        }`}
                      >
                        {msg.text}
                      </div>
                    )}
                    <span className="text-[9px] text-gray-400 mt-0.5 block">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="px-3 py-2.5 bg-white border-t border-gray-100 flex items-center gap-2">
              <button className="text-gray-400 hover:text-gray-600 p-1 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 12h8M12 8v8" />
                </svg>
              </button>
              <input
                type="text"
                placeholder="Type message here..."
                className="flex-1 text-xs text-gray-600 placeholder-gray-400 bg-transparent outline-none"
              />
              <button className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors shadow-md shadow-blue-600/20">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
                </svg>
              </button>
            </div>
          </PhoneFrame>
        </div>

        {/* ===== RIGHT PHONE: Video Call Screen ===== */}
        <div
          className="relative"
          style={{
            transformStyle: 'preserve-3d',
            animation: mounted
              ? 'enterRight 1.8s cubic-bezier(0.23, 1, 0.32, 1) 0.15s forwards, floatRight 4s ease-in-out 1.95s infinite'
              : 'none',
            opacity: 0,
          }}
        >
          <PhoneFrame>
            {/* Video Background */}
            <div className="absolute inset-0 bg-gray-800">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=800&fit=crop&crop=face"
                alt="Main video"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
            </div>

            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between px-4 pt-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-white text-xs font-medium tracking-wide">REC</span>
              </div>
              <button className="text-white/70 hover:text-white transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M9 21V9" />
                </svg>
              </button>
            </div>

            {/* PiP (Picture-in-Picture) */}
            <div className="absolute top-14 right-4 z-10">
              <div className="w-[72px] h-[96px] rounded-xl overflow-hidden border-2 border-white/25 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=280&fit=crop&crop=face"
                  alt="Self view"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
              <div className="bg-black/60 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2" style={{ transform: 'rotate(-8deg)' }}>
                <div className="w-5 h-5 bg-white rounded flex items-center justify-center flex-shrink-0">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-gray-900">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor" />
                  </svg>
                </div>
                <span className="text-white text-sm font-semibold tracking-wide">MockRocket.io</span>
              </div>
            </div>

            {/* Call Controls */}
            <div className="absolute bottom-8 left-0 right-0 z-10 flex items-center justify-center gap-3">
              <button className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/25 transition-all hover:scale-105">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                </svg>
              </button>
              <button className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/25 transition-all hover:scale-105">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
                  <path d="M19 10v2a7 7 0 01-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="23" />
                  <line x1="8" y1="23" x2="16" y2="23" />
                </svg>
              </button>
              <button className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/25 transition-all hover:scale-105">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="23 7 16 12 23 17 23 7" />
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </svg>
              </button>
              <button className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white hover:bg-red-600 transition-all hover:scale-105 shadow-lg shadow-red-500/30">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
              </button>
            </div>
          </PhoneFrame>
        </div>
      </div>
    </div>
  );
};

// ============================================
// Phone Frame Component (iPhone-style bezel)
// ============================================
const PhoneFrame = ({ children }) => {
  return (
    <div
      className="relative"
      style={{
        width: '270px',
        height: '550px',
      }}
    >
      {/* Outer bezel */}
      <div className="absolute inset-0 rounded-[44px] bg-gradient-to-b from-gray-600 via-gray-800 to-gray-900 shadow-2xl shadow-black/60">
        {/* Metallic edge highlight */}
        <div className="absolute inset-0 rounded-[44px] bg-gradient-to-br from-white/25 via-transparent to-transparent pointer-events-none" />

        {/* Bezel shimmer animation */}
        <div className="absolute inset-0 rounded-[44px] bezel-shimmer pointer-events-none" />

        {/* Side buttons - left */}
        <div className="absolute -left-[2.5px] top-[90px] w-[2.5px] h-7 bg-gray-500 rounded-l-sm" />
        <div className="absolute -left-[2.5px] top-[130px] w-[2.5px] h-12 bg-gray-500 rounded-l-sm" />
        <div className="absolute -left-[2.5px] top-[180px] w-[2.5px] h-12 bg-gray-500 rounded-l-sm" />
        {/* Side button - right */}
        <div className="absolute -right-[2.5px] top-[140px] w-[2.5px] h-14 bg-gray-500 rounded-r-sm" />

        {/* Inner screen area */}
        <div className="absolute inset-[9px] rounded-[36px] bg-black overflow-hidden flex flex-col">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[110px] h-[28px] bg-black rounded-b-[18px] z-50 flex items-center justify-center gap-2.5">
            <div className="w-14 h-3 bg-gray-900 rounded-full" />
            <div className="w-1.5 h-1.5 bg-gray-800 rounded-full" />
          </div>

          {/* Screen content */}
          <div className="flex-1 flex flex-col overflow-hidden bg-white relative">
            {children}
          </div>

          {/* Home indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-[4px] bg-white/25 rounded-full z-50" />
        </div>
      </div>
    </div>
  );
};

export default PhoneMockup;
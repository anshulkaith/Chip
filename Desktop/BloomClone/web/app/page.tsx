'use client';

import React, { useEffect, useState } from 'react';
import ChipSVG from './components/ChipSVG';
import PreOrderForm from './components/PreOrderForm';

export default function Home() {
  useEffect(() => {
    const sections = document.querySelectorAll('.fade-in-section');
    const observer = new window.IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const howItWorksSteps = [
    {
      icon: '🧠',
      title: 'Choose Your Distractions',
      desc: 'Select the apps and websites that steal your time, like Instagram, TikTok, YouTube, and more.'
    },
    {
      icon: '💡',
      title: 'Tap Your Chip',
      desc: 'Start a focus session and block those apps by tapping your Chip to your phone.'
    },
    {
      icon: '🚀',
      title: 'Stay Focused',
      desc: 'Stay focused and productive until you tap your Chip again.'
    }
  ];
  const [activeDot, setActiveDot] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#1A1A1A]">
      {/* Full-viewport CSS radial gradient background */}
      <div className="fixed inset-0 -z-20 pointer-events-none bg-radial-gradient">
        <div className="left-blur"></div>
        <div className="right-blur"></div>
      </div>
      {/* Animated floating SVG shapes overlay */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <svg width="100vw" height="100vh" viewBox="-400 -400 2800 1880" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <radialGradient id="goldGlow" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="#FFD700" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="grayGlow" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="#D3D3D3" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#D3D3D3" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Floating gold circle, larger and more diffuse */}
          <circle cx="400" cy="200" r="320" fill="url(#goldGlow)" style={{ filter: 'blur(80px)' }}>
            <animate attributeName="cy" values="200;250;200" dur="14s" repeatCount="indefinite" />
            <animate attributeName="cx" values="400;420;400" dur="18s" repeatCount="indefinite" />
          </circle>
          {/* Floating gray circle, larger and more diffuse */}
          <circle cx="600" cy="900" r="650" fill="url(#grayGlow)" style={{ filter: 'blur(120px)' }}>
            <animate attributeName="cx" values="600;650;600" dur="12s" repeatCount="indefinite" />
          </circle>
          {/* Floating green polygon, larger and more diffuse */}
          <polygon points="1600,900 1800,1050 1700,1350 1500,1200" fill="#253D2C" fillOpacity="0.09" style={{ filter: 'blur(60px)' }}>
            <animateTransform attributeName="transform" type="translate" from="0 0" to="-60 -40" dur="20s" repeatCount="indefinite" />
          </polygon>
          {/* Floating gold polygon, larger and more diffuse */}
          <polygon points="300,800 450,950 320,1200 150,970" fill="#FFD700" fillOpacity="0.06" style={{ filter: 'blur(48px)' }}>
            <animateTransform attributeName="transform" type="translate" from="0 0" to="80 60" dur="22s" repeatCount="indefinite" />
          </polygon>
        </svg>
      </div>
      {/* Neon side lines */}
      <div className="fixed top-0 left-0 h-full w-2 pointer-events-none z-40 neon-side-line" />
      <div className="fixed top-0 right-0 h-full w-2 pointer-events-none z-40 neon-side-line" />
      <div className="w-full text-center py-4 text-2xl font-extrabold tracking-widest text-[#D3D3D3] drop-shadow-lg" style={{letterSpacing: '0.15em', textShadow: '0 0 16px #D3D3D3aa'}}>
        Tap. Focus. Achieve.
      </div>
      {/* Section Navigation */}
      <nav className="sticky top-8 z-30 flex justify-center w-full">
        <ul className="flex gap-4 md:gap-8 overflow-x-auto max-w-3xl mx-auto px-2 md:px-0 nav-blur-bg">
          <li><a href="#hero" className="section-link-minimal">Home</a></li>
          <li><a href="#how-it-works" className="section-link-minimal">How It Works</a></li>
          <li><a href="#features" className="section-link-minimal">Features</a></li>
          <li><a href="#faq" className="section-link-minimal">FAQ</a></li>
          <li><a href="#pre-order" className="section-link-minimal">Pre-order</a></li>
          <li><a href="/blog" className="section-link-minimal">Blog</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-24 md:py-32 text-center mx-auto w-full max-w-5xl">
        <h1
          className="text-6xl md:text-7xl font-extrabold mb-6 tracking-tight mx-auto"
          style={{
            background: 'linear-gradient(90deg, #253D2C, #3A5C45, #D3D3D3)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            color: 'transparent',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}
        >
          Reclaim Your Focus.
        </h1>
        <p className="text-sm md:text-base mb-4 max-w-xl mx-auto font-medium text-center" style={{ letterSpacing: '-0.01em', color: '#D3D3D3' }}>
          Chip is a premium NFC device that transforms focus into a physical, deliberate choice.
        </p>
        {/* Interactive FAQ Tab */}
        <div className="mt-10 md:mt-16">
          <FuturisticFAQTab />
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto px-4 py-8 md:py-12 text-center">
        <h2
          className="text-4xl font-extrabold tracking-tight mb-2 mx-auto"
          style={{
            background: 'linear-gradient(90deg, #253D2C, #3A5C45, #D3D3D3)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            color: 'transparent',
            letterSpacing: '-0.02em',
          }}
        >
          How Chip Works
        </h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-24 w-full mt-20 md:mt-32">
          {/* Interactive 3D Chip Placeholder */}
          <div className="flex-shrink-0 flex items-center justify-center w-full md:w-1/2 min-h-[320px]">
            {/* TODO: Insert interactive 3D chip here */}
            <div className="w-64 h-64 bg-[#232323] rounded-full flex items-center justify-center border-4 border-[#253D2C] shadow-2xl">
              <span className="text-[#253D2C] text-2xl font-bold">3D CHIP</span>
            </div>
          </div>
          {/* Dots and tooltips horizontal layout */}
          <div className="flex flex-row md:w-1/2 gap-28 items-center justify-center w-full">
            {howItWorksSteps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center z-10">
                {/* Animated dot */}
                <div
                  className={`howit-dot ${activeDot === i ? 'active' : ''}`}
                  onMouseEnter={() => setActiveDot(i)}
                  onMouseLeave={() => setActiveDot(null)}
                  onTouchStart={() => setActiveDot(i)}
                  onTouchEnd={() => setActiveDot(null)}
                  tabIndex={0}
                  aria-label={step.title}
                ></div>
                {/* Tooltip */}
                <div className={`howit-tooltip ${activeDot === i ? 'visible' : ''}`} style={{ left: '50%', top: '48px', transform: 'translateX(-50%)', minWidth: 260, maxWidth: 340, padding: '0.75rem 2.25rem', textAlign: 'center' }}>
                  <div className="text-3xl mb-2">{step.icon}</div>
                  <div className="text-lg font-bold chip-text mb-1">Step {i+1}</div>
                  <div className="text-base font-semibold text-[#D3D3D3] mb-1">{step.title}</div>
                  <div className="text-[#D3D3D3] text-sm opacity-80">{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="flex flex-col items-center justify-center w-full max-w-7xl mx-auto px-4 py-24 md:py-32 text-center">
        <h2
          className="text-4xl font-extrabold tracking-tight mb-16 mx-auto"
          style={{
            background: 'linear-gradient(90deg, #253D2C, #3A5C45, #D3D3D3)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            color: 'transparent',
            letterSpacing: '-0.02em',
          }}
        >
          Why Choose Chip?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 w-full">
          <div className="glass p-8 rounded-lg hover:shadow-2xl transition-shadow duration-200">
            <h3 className="text-xl font-semibold chip-text mb-4">Physical Barrier</h3>
            <p className="text-[#D3D3D3] leading-relaxed">Unlike software apps, Chip creates a physical barrier. Leave it behind and you can't access distractions.</p>
          </div>
          <div className="glass p-8 rounded-lg hover:shadow-2xl transition-shadow duration-200">
            <h3 className="text-xl font-semibold chip-text mb-4">NFC Technology</h3>
            <p className="text-[#D3D3D3] leading-relaxed">Advanced NFC technology ensures secure, instant connection with your phone.</p>
          </div>
          <div className="glass p-8 rounded-lg hover:shadow-2xl transition-shadow duration-200">
            <h3 className="text-xl font-semibold chip-text mb-4">Build Habits</h3>
            <p className="text-[#D3D3D3] leading-relaxed">Track streaks, complete challenges, and build lasting focus habits with our companion app.</p>
          </div>
          <div className="glass p-8 rounded-lg hover:shadow-2xl transition-shadow duration-200">
            <h3 className="text-xl font-semibold chip-text mb-4">Instant Focus</h3>
            <p className="text-[#D3D3D3] leading-relaxed">One tap starts your focus session. No complex setup or configuration required.</p>
          </div>
          <div className="glass p-8 rounded-lg hover:shadow-2xl transition-shadow duration-200">
            <h3 className="text-xl font-semibold chip-text mb-4">No Bypass</h3>
            <p className="text-[#D3D3D3] leading-relaxed">Unlike screen time apps, there's no "ignore" or "extend" option to cheat your focus.</p>
          </div>
          <div className="glass p-8 rounded-lg hover:shadow-2xl transition-shadow duration-200">
            <h3 className="text-xl font-semibold chip-text mb-4">Premium Design</h3>
            <p className="text-[#D3D3D3] leading-relaxed">Beautiful, premium poker chip design that feels great in your hand and looks professional.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto px-4 py-24 md:py-32 text-center">
        <h2
          className="text-4xl font-extrabold tracking-tight mb-16 mx-auto"
          style={{
            background: 'linear-gradient(90deg, #253D2C, #3A5C45, #D3D3D3)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            color: 'transparent',
            letterSpacing: '-0.02em',
          }}
        >
          Frequently Asked Questions
        </h2>
        <div className="space-y-8 w-full">
          <div className="glass p-8 rounded-lg hover:shadow-2xl transition-shadow duration-200">
            <h3 className="text-xl font-semibold chip-text mb-4">How does Chip work?</h3>
            <p className="text-[#D3D3D3] leading-relaxed">Chip uses NFC (Near Field Communication) technology. When you tap it to your phone, it triggers the Chip app to start a focus session and block your selected distracting apps.</p>
          </div>
          <div className="glass p-8 rounded-lg hover:shadow-2xl transition-shadow duration-200">
            <h3 className="text-xl font-semibold chip-text mb-4">Which phones are compatible?</h3>
            <p className="text-[#D3D3D3] leading-relaxed">Chip works with most modern smartphones that support NFC (iPhone 7 and newer, most Android phones from the last 5 years).</p>
          </div>
          <div className="glass p-8 rounded-lg hover:shadow-2xl transition-shadow duration-200">
            <h3 className="text-xl font-semibold chip-text mb-4">Can I block any app?</h3>
            <p className="text-[#D3D3D3] leading-relaxed">Yes! You can select any apps or websites that distract you - social media, games, news sites, etc. The Chip app will block access to these during focus sessions.</p>
          </div>
          <div className="glass p-8 rounded-lg hover:shadow-2xl transition-shadow duration-200">
            <h3 className="text-xl font-semibold chip-text mb-4">What if I lose my Chip?</h3>
            <p className="text-[#D3D3D3] leading-relaxed">The Chip app includes emergency exits for situations like this. You get a limited number of emergency unlocks per month.</p>
          </div>
          <div className="glass p-8 rounded-lg hover:shadow-2xl transition-shadow duration-200">
            <h3 className="text-xl font-semibold chip-text mb-4">When will I receive my Chip?</h3>
            <p className="text-[#D3D3D3] leading-relaxed">We're currently taking pre-orders. Expected delivery is Q1 2026. You'll be notified as soon as your Chip is ready to ship.</p>
          </div>
          <div className="glass p-8 rounded-lg hover:shadow-2xl transition-shadow duration-200">
            <h3 className="text-xl font-semibold chip-text mb-4">Is the app free?</h3>
            <p className="text-[#D3D3D3] leading-relaxed">Yes! The Chip app is completely free with no hidden fees or subscriptions. Your one-time purchase of the Chip includes lifetime access to all app features.</p>
          </div>
        </div>
      </section>

      {/* Pre-order Section */}
      <section id="pre-order" className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto px-4 py-24 md:py-32 text-center glass">
        <button className="chip-button glass text-xl px-10 py-6 mb-12 shadow-xl hover:bg-[#34543a] transition-colors duration-200 mx-auto">
          Join Waitlist
        </button>
        <h2
          className="text-4xl font-extrabold tracking-tight mb-8 mx-auto"
          style={{
            background: 'linear-gradient(90deg, #253D2C, #3A5C45, #D3D3D3)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            color: 'transparent',
            letterSpacing: '-0.02em',
          }}
        >
          Pre-order Your Chip
        </h2>
        <p className="text-xl mb-16 leading-relaxed mx-auto" style={{ color: '#D3D3D3' }}>
          Be among the first to experience the power of physical focus. Limited quantities available.
        </p>
        <PreOrderForm />
      </section>

      {/* Footer */}
      <footer className="px-8 py-12 text-[#D3D3D3] text-center mt-12 w-full" style={{background: 'none'}}>
        <p>&copy; 2024 Chip. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FuturisticFAQTab() {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`relative mb-10 max-w-2xl mx-auto w-full transition-all duration-400 ${open ? 'scale-105 shadow-2xl' : 'scale-100 shadow-lg'}`}
      style={{
        background: 'rgba(30, 30, 30, 0.82)',
        borderRadius: '1.5rem',
        boxShadow: open
          ? '0 0 48px 8px #253D2Ccc, 0 2px 32px 0 #253D2C88'
          : '0 0 32px 0 #253D2C44, 0 2px 24px 0 #253D2C88',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        overflow: 'hidden',
      }}
    >
      {/* Subtle scanline effect */}
      <div style={{
        pointerEvents: 'none',
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        background: 'repeating-linear-gradient(180deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.01) 2px, transparent 4px, transparent 8px)',
        opacity: 0.7,
      }} />
      {/* Removed ChipSVG icon */}
      <button
        className="w-full flex items-center gap-4 px-20 py-6 text-left focus:outline-none select-none"
        style={{ background: 'none', border: 'none', color: '#D3D3D3', fontWeight: 700, fontSize: '1.18rem', letterSpacing: '0.04em', zIndex: 2 }}
        aria-expanded={open}
        onClick={() => setOpen(v => !v)}
      >
        <span style={{
          textShadow: open ? '0 0 16px #253D2C, 0 0 32px #253D2C' : '0 0 8px #253D2C',
          fontFamily: 'Inter, monospace',
          fontSize: '1.18rem',
          transition: 'text-shadow 0.3s',
        }}>
          How does NFC help focus?
        </span>
        <span className={`ml-auto transition-transform duration-300 ${open ? 'rotate-90' : ''}`} style={{ color: '#253D2C', fontSize: 28 }}>
          ▶
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-400 ${open ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
        style={{
          padding: open ? '0 2.5rem 1.5rem 2.5rem' : '0 2.5rem 0 2.5rem',
          color: '#D3D3D3',
          fontSize: '1.08rem',
          fontWeight: 500,
          lineHeight: 1.6,
          zIndex: 2,
        }}
        aria-hidden={!open}
      >
        <div style={{
          borderLeft: '3px solid #253D2C',
          paddingLeft: 16,
          marginTop: 4,
          fontFamily: 'Inter, monospace',
        }}>
          Chip leverages near-field communication to establish digital boundaries and systematically retrain your attention habits.
        </div>
        {/* Futuristic circuit accent */}
        <svg width="80" height="32" viewBox="0 0 80 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', right: 24, bottom: 12, opacity: 0.18, zIndex: 0 }}>
          <polyline points="0,16 20,16 30,8 50,8 60,24 80,24" stroke="#253D2C" strokeWidth="2" fill="none" strokeDasharray="4,2" />
          <circle cx="30" cy="8" r="2.5" fill="#232323" stroke="#253D2C" strokeWidth="1.2" />
          <circle cx="60" cy="24" r="2.5" fill="#232323" stroke="#253D2C" strokeWidth="1.2" />
        </svg>
      </div>
      {/* Neon glow border effect */}
      <div style={{
        pointerEvents: 'none',
        position: 'absolute',
        inset: 0,
        borderRadius: '1.5rem',
        boxShadow: open ? '0 0 48px 8px #253D2Ccc, 0 2px 32px 0 #253D2C88' : '0 0 32px 0 #253D2C44',
        zIndex: 3,
        transition: 'box-shadow 0.3s',
      }} />
    </div>
  );
} 
import React from 'react';

const sections = [
  {
    id: 'why-physical-barriers-work',
    title: 'Why Physical Barriers Work',
    content: 'Content coming soon...'
  },
  {
    id: 'physical-vs-digital',
    title: 'Physical vs. Digital: The Science of Focus',
    content: 'Content coming soon...'
  },
  {
    id: 'why-chip-is-different',
    title: 'Why Chip is Different from App-Only Blockers',
    content: 'Content coming soon...'
  }
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-[#1A1A1A] px-8 py-16">
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <svg width="100vw" height="100vh" viewBox="0 0 1920 1080" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <radialGradient id="parallax1" cx="50%" cy="50%" r="60%" fx="60%" fy="40%">
              <stop offset="0%" stopColor="#253D2C" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#181F1B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="1200" cy="400" r="500" fill="url(#parallax1)" style={{ filter: 'blur(60px)' }}>
            <animate attributeName="cy" values="400;420;400" dur="8s" repeatCount="indefinite" />
          </circle>
          <circle cx="600" cy="900" r="350" fill="#D3D3D3" fillOpacity="0.08" style={{ filter: 'blur(80px)' }}>
            <animate attributeName="cx" values="600;650;600" dur="12s" repeatCount="indefinite" />
          </circle>
          <circle cx="300" cy="200" r="180" fill="#253D2C" fillOpacity="0.18" style={{ filter: 'blur(40px)' }}>
            <animate attributeName="cy" values="200;230;200" dur="10s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
      <nav className="glass mb-12 p-6 rounded-2xl flex justify-center">
        <ul className="flex flex-col sm:flex-row gap-6">
          {sections.map(section => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="chip-text text-lg font-semibold hover:underline">
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {sections.map(section => (
        <section key={section.id} id={section.id} className="glass mb-16 p-8 rounded-2xl">
          <h2 className="text-3xl font-bold chip-text mb-4 drop-shadow-lg">{section.title}</h2>
          <p className="text-[#D3D3D3] text-lg">{section.content}</p>
        </section>
      ))}
    </div>
  );
} 
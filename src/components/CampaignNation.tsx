import React from 'react';

// --- 1. INTERFACE DAN DATA ---
interface FeatureItem {
  title: string;
  description: string;
  icon: 'map' | 'race' | 'knowledge' | 'partisan';
}

const features: FeatureItem[] = [
  {
    title: "All 50 States",
    description: "Compliant solutions for campaigns anywhere in America",
    icon: "map",
  },
  {
    title: "Every Race Level",
    description: "From city council to congressional campaigns",
    icon: "race",
  },
  {
    title: "Specialized Knowledge",
    description: "Expertise in school board, judicial, and other specialized races",
    icon: "knowledge",
  },
  {
    title: "Partisan & Non-Partisan",
    description: "Solutions for every type of campaign",
    icon: "partisan",
  },
];

// --- 2. KOMPONEN SVG UNTUK REPLIKASI IKON ---
const RedOutlineIcon: React.FC<{ name: FeatureItem['icon'] }> = ({ name }) => {
  const strokeColor = '#E3342F';
  const defaultClasses = "w-16 h-16 mb-4";

  switch (name) {
    case 'map':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
          fill="none" stroke={strokeColor} strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round"
          className={defaultClasses}>
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
          <line x1="4" y1="22" x2="4" y2="15" />
        </svg>
      );

    case 'race':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
          fill="none" stroke={strokeColor} strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round"
          className={defaultClasses}>
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 17v-7A4 4 0 0 1 6 6h10a4 4 0 0 1 4 4v7" />
          <line x1="12" y1="20" x2="12" y2="17" />
          <line x1="8" y1="20" x2="8" y2="17" />
          <line x1="16" y1="20" x2="16" y2="17" />
        </svg>
      );

    case 'knowledge':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
          fill="none" stroke={strokeColor} strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round"
          className={defaultClasses}>
          <polygon points="12 2 15.09 8.26 22 9.27 
            17 14.14 18.18 21.02 12 17.77 
            5.82 21.02 7 14.14 2 9.27 
            8.91 8.26 12 2" />
        </svg>
      );

    case 'partisan':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
          fill="none" stroke={strokeColor} strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round"
          className={defaultClasses}>
          <path d="M10 15v4a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2v-4" />
          <path d="M17 15h2a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2" />
          <path d="M7 15h2a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H7" />
          <path d="M7 15v4a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-4" />
        </svg>
      );

    default:
      return <div className={defaultClasses}></div>;
  }
};

// --- 3. KOMPONEN UTAMA ---
export default function CampaignNationwide() {
  const mapBackgroundStyle: React.CSSProperties = {
    background: 'radial-gradient(ellipse at center, rgba(240,248,255,0.5) 0%, rgba(255,255,255,1) 70%)',
    position: 'relative',
  };

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 overflow-hidden relative" style={mapBackgroundStyle}>
      {/* Placeholder Peta di Background */}
      <svg
        viewBox="0 0 1000 600"
        className="absolute inset-0 w-full h-full opacity-10 text-red-500 z-0"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%) scale(1.5)',
        }}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="50" y="50" width="900" height="500" rx="10" stroke="#E3342F" strokeWidth="2" opacity="0.1" />
        <path d="M100 200 C300 100, 700 100, 900 200" stroke="#E3342F" strokeWidth="1" opacity="0.15" />
        <path d="M100 400 C300 500, 700 500, 900 400" stroke="#E3342F" strokeWidth="1" opacity="0.15" />
      </svg>

      <div className="max-w-7xl mx-auto relative z-10">
        <h1 className="text-3xl md:text-5xl font-extrabold text-center text-gray-900 mb-16">
          Serving Campaigns Nationwide
        </h1>

        {/* Grid 4 kolom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 xl:gap-12">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-4">
              <RedOutlineIcon name={feature.icon} />
              <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-700 text-sm leading-relaxed max-w-[200px]">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

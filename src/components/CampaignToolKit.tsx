import React, { useState } from 'react';

// --- 1. INTERFACE DAN DATA ---

interface ToolkitItem {
  id: number;
  title: string;
  description: string;
}

const toolkitItems: ToolkitItem[] = [
  {
    id: 1,
    title: 'Official .Vote Domain',
    description: 'Secure instant credibility with a trusted .vote domain that voters recognize and trust',
  },
  {
    id: 2,
    title: 'Professional Campaign Website',
    description: 'Launch a mobile-friendly, conversion-focused site that tells your story and drives action',
  },
  {
    id: 3,
    title: 'Official .Vote Email',
    description: "Create a professional, branded email address that enhances your campaign's legitimacy",
  },
];

// --- 2. KOMPONEN ArrowButton ---

interface ArrowButtonProps {
  direction: 'left' | 'right';
  isRed: boolean;
  onClick?: () => void;
}

const ArrowButton: React.FC<ArrowButtonProps> = ({ direction, isRed, onClick }) => {
  const bgColor = isRed ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-700 hover:bg-gray-800';
  const icon = direction === 'left' ? (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );

  return (
    <button
      onClick={onClick}
      className={`p-2 rounded-md transition duration-150 ease-in-out ${bgColor}`}
      aria-label={direction === 'left' ? 'Previous slide' : 'Next slide'}
    >
      <div className="text-white">{icon}</div>
    </button>
  );
};


// --- 3. KOMPONEN DigitalPresenceItem ---

interface DigitalPresenceItemProps {
  item: ToolkitItem;
}

const DigitalPresenceItem: React.FC<DigitalPresenceItemProps> = ({ item }) => {
  return (
    <div className="flex items-start mb-4">
      {/* Icon Panah Kecil */}
      <span className="text-red-600 text-xl leading-none mr-2 mt-0.5">▶</span>
      
      {/* Konten */}
      <p className="text-gray-700 leading-relaxed">
        <strong className="text-gray-900 font-semibold">{item.title}</strong> — {item.description}
      </p>
    </div>
  );
};


// --- 4. KOMPONEN UTAMA CampaignToolkit ---

const CampaignToolkit: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="min-h-screen bg-white p-8 md:p-16 lg:p-20 font-sans">
      
      {/* Bagian Header dan Navigasi */}
      <div className="flex justify-between items-start mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          Your Complete <br /> Campaign Toolkit
        </h1>
        
        {/* Tombol Panah */}
        <div className="flex space-x-2">
          <ArrowButton direction="left" isRed={false} onClick={() => console.log('Prev')} />
          <ArrowButton direction="right" isRed={true} onClick={() => console.log('Next')} />
        </div>
      </div>

      {/* Konten Utama (Teks dan Gambar) */}
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
        
        {/* Konten Teks Kiri */}
        <div className="flex-1 max-w-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Digital Presence</h2>
          
          {/* Daftar Item */}
          {toolkitItems.map((item) => (
            <DigitalPresenceItem key={item.id} item={item} />
          ))}

          {/* Indikator Dot */}
          <div className="flex space-x-2 mt-8">
            {[0, 1, 2, 3].map((index) => (
              <button
                key={index}
                className={`h-2 w-2 rounded-full transition-colors ${
                  index === activeIndex ? 'bg-gray-800' : 'bg-gray-300 hover:bg-gray-400'
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Konten Gambar Kanan */}
        <div className="flex-1 lg:max-w-xl">
          {/* Anda harus mengganti div ini dengan komponen <img> yang sebenarnya. */}
          <div className="relative">
            <div className="bg-gray-100 rounded-lg shadow-2xl p-4 flex justify-center items-center overflow-hidden">
                <div className="w-full h-80 lg:h-96 bg-gray-200 flex justify-center items-center rounded-lg border border-gray-300">
                    <p className="text-gray-500 font-medium">
                        Placeholder: Tampilan Antarmuka Desktop & Mobile
                    </p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignToolkit;
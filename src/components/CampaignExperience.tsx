import React from 'react';

// --- 1. KOMPONEN UTAMA CampaignExperience ---

const CampaignExperience: React.FC = () => {
  // Styling untuk meniru latar belakang gelap bertekstur
  const backgroundStyle: React.CSSProperties = {
    // Meniru warna gelap dan pola melingkar di gambar
    backgroundImage: 'radial-gradient(ellipse at center, rgba(30,30,40,1) 0%, rgba(0,0,0,1) 100%)',
    position: 'relative',
    overflow: 'hidden',
  };

  // Placeholder untuk ilustrasi garis luar (outline illustration)
  const IllustrationPlaceholder: React.FC = () => (
    <div className="absolute top-1/2 right-10 transform -translate-y-1/2 w-80 h-80 lg:w-[400px] lg:h-[400px] pointer-events-none">
      {/* Pola Cincin Melingkar */}
      <div className="absolute inset-0 border border-red-900 rounded-full opacity-30 animate-spin-slow"></div>
      
      {/* Pola Dot/Particle Effect (menggunakan overlay) */}
      <div className="absolute inset-0 opacity-40">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <pattern id="dot-pattern" width="2" height="2" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.2" fill="#E3342F" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#dot-pattern)" />
        </svg>
      </div>

      {/* Placeholder Ikon Garis Luar (Meniru ikon di gambar) */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white/70 w-full h-full flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
          {/* Ikon User */}
          <circle cx="60" cy="30" r="5" className="stroke-red-500" />
          <path d="M55 40 L65 40 L65 55 L55 55 Z" /> 
          {/* Ikon Checklist */}
          <rect x="70" y="20" width="20" height="20" rx="3" className="stroke-red-500" />
          <path d="M75 30 L80 35 L85 25" />
          {/* Jempol (Thumbs Up) */}
          <path d="M50 70 L40 70 L40 60 L50 60 Z M50 70 L60 70 C65 70 65 65 60 65 L50 65" />
          {/* Diagram */}
          <path d="M30 75 L70 75 L70 55 M70 55 C75 50 75 45 70 45" />
        </svg>
      </div>
    </div>
  );

  return (
    <div 
      className="py-20 px-8 md:px-16 lg:px-24 text-white font-sans relative"
      style={backgroundStyle}
    >
      {/* Placeholder Ilustrasi Latar Belakang */}
      <IllustrationPlaceholder />

      {/* Konten Teks */}
      <div className="relative z-10 max-w-3xl">
        
        {/* Judul Utama */}
        <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
          30+ Years of Campaign <br /> Victory Experience
        </h2>

        {/* Paragraf Deskripsi */}
        <p className="text-lg text-gray-200 leading-relaxed max-w-2xl">
          <strong className="text-red-500 font-semibold">Campaign Butler</strong> combines decades of political expertise with cutting-edge
          marketing technology. We've helped candidates at every level—from school board to 
          statewide office—connect with voters and win elections. Our team understands that 
          exposure wins elections, but only when it's strategic, consistent, and targeted. That's 
          why we've built the only truly integrated campaign marketing platform that unites 
          traditional outreach with digital essentials.
        </p>
      </div>

    </div>
  );
};

export default CampaignExperience;
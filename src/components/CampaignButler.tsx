// CampaignButlerSection.tsx

import React from 'react';
import { ChevronRight } from 'lucide-react'; // Menggunakan ikon untuk bullet points, Anda perlu menginstal 'lucide-react'

// Asumsi: Gambar latar belakang dan gambar bidak catur/overlay harus disediakan secara terpisah
// Untuk kesederhanaan, kita akan menggunakan warna dan representasi visual sederhana.

const CampaignButlerSection: React.FC = () => {
  return (
    // Bagian Utama: Menggunakan latar belakang gelap dan pola titik-titik
    <section className="bg-black text-white py-20 overflow-hidden relative min-h-screen">
      
      {/* Pola Titik-Titik (Meniru Estetika Gambar) */}
      <div 
        className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20"
        style={{
          // Ini adalah cara sederhana untuk membuat pola titik-titik radial di React/Tailwind
          backgroundImage: 'radial-gradient(#ffffff20 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      >
        {/* Lingkaran Gradien Gelap di Kiri Atas (untuk meniru kurva) */}
        <div 
          className="absolute top-0 left-0 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle at 10% 10%, #1a1a1a 0%, transparent 70%)',
          }}
        ></div>
      </div>

      {/* Konten Utama */}
      <div className="container mx-auto px-4 relative z-10">
        
        {/* Judul */}
        <div className="max-w-4xl mx-auto text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-12">
            Why Winning Campaigns Choose <span className="block sm:inline">Campaign Butler</span>
          </h1>
        </div>

        {/* Layout Konten: Gambar Kiri, Teks Kanan */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 mt-16">
          
          {/* Sisi Kiri: Gambar Bidak Catur dan Overlay Teknologi */}
          <div className="lg:w-1/2 w-full flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg aspect-[3/2] rounded-lg overflow-hidden shadow-2xl">
              {/* Tempat untuk Gambar. Karena tidak bisa langsung menggunakan gambar, 
                  kita akan membuat placeholder yang menyerupai estetikanya (bidak catur/teknologi) */}
              <div className="bg-gray-900 absolute inset-0 flex items-center justify-center p-8">
                {/* Visual Placeholder: Bidak Catur & Circuitry */}
                <div className="absolute inset-0 bg-cover bg-center opacity-70" style={{ backgroundImage: 'url(https://via.placeholder.com/600x400/0a0a0a/ffffff?text=Tech+Overlay)' }}></div>
                <div className="z-10 text-white p-4 rounded-full border-4 border-cyan-400 bg-black bg-opacity-50">
                    {/* Representasi Bidak Catur Raja */}
                    <div className="w-16 h-20 bg-white rounded-t-full shadow-lg relative mx-auto">
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gray-200 border-2 border-black"></div>
                        <div className="absolute bottom-0 w-full h-4 bg-white"></div>
                    </div>
                </div>
                {/* Overlay garis dan titik untuk meniru UI futuristik */}
                <div className="absolute inset-0 p-4">
                    <svg className="w-full h-full opacity-60" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M 5 5 L 95 5 L 95 95 L 5 95 Z" fill="none" stroke="#00ffff" strokeWidth="0.3" />
                        <circle cx="50" cy="50" r="30" fill="none" stroke="#00ffff" strokeWidth="0.5" />
                        <line x1="20" y1="30" x2="80" y2="70" stroke="#00ffff" strokeWidth="0.2" />
                        <circle cx="20" cy="30" r="1" fill="#00ffff" />
                        <circle cx="80" cy="70" r="1" fill="#00ffff" />
                    </svg>
                </div>
              </div>
            </div>
          </div>
          
          {/* Sisi Kanan: Poin-poin Keunggulan */}
          <div className="lg:w-1/2 w-full">
            
            {/* Poin 1: Unified Strategy, Maximum Impact */}
            <div className="mb-8">
              <h2 className="flex items-start text-xl font-semibold mb-2 text-red-500">
                <ChevronRight className="w-6 h-6 mr-2 flex-shrink-0 mt-0.5 text-red-500" />
                Unified Strategy, Maximum Impact
              </h2>
              <p className="text-gray-300 ml-8">
                Stop juggling multiple vendors. Our **integrated platform** ensures your message stays consistent across every voter touchpoint—saving you time, money, and headaches.
              </p>
            </div>

            {/* Poin 2: Built for Political Success */}
            <div className="mb-8">
              <h2 className="flex items-start text-xl font-semibold mb-2">
                <ChevronRight className="w-6 h-6 mr-2 flex-shrink-0 mt-0.5 text-red-500" />
                Built for Political Success
              </h2>
              {/* Poin ini tidak memiliki deskripsi di gambar, tetapi kita bisa menambahkannya untuk kelengkapan */}
              <p className="text-gray-300 ml-8 hidden">
                (Deskripsi tambahan opsional: Didesain oleh veteran kampanye, dengan fitur yang fokus pada kemenangan pemilu.)
              </p>
            </div>

            {/* Poin 3: Scale to Your Race */}
            <div className="mb-8">
              <h2 className="flex items-start text-xl font-semibold mb-2">
                <ChevronRight className="w-6 h-6 mr-2 flex-shrink-0 mt-0.5 text-red-500" />
                Scale to Your Race
              </h2>
              {/* Poin ini tidak memiliki deskripsi di gambar */}
              <p className="text-gray-300 ml-8 hidden">
                (Deskripsi tambahan opsional: Solusi kami dapat melayani kampanye lokal kecil hingga pemilihan tingkat nasional.)
              </p>
            </div>
            
          </div>
          
        </div>
        
      </div>
    </section>
  );
};

export default CampaignButlerSection;
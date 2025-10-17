import React, { useState } from "react";

// --- 1. INTERFACE & DATA ---
interface Service {
  id: number;
  title: string;
  description: string;
  price?: string;
  buttonText: string;
  iconName: "mobile-checklist" | "monitor-check" | "person-briefcase";
}

const services: Service[] = [
  {
    id: 1,
    title: "À La Carte Services",
    description: "Build your custom campaign toolkit",
    price: "Starting at $99/month",
    buttonText: "See Options ↗",
    iconName: "mobile-checklist",
  },
  {
    id: 2,
    title: "Full Suite Package",
    description: "Everything you need to launch and run a professional campaign",
    price: "$500/month",
    buttonText: "Get Started ↗",
    iconName: "monitor-check",
  },
  {
    id: 3,
    title: "Custom Solutions",
    description: "For larger campaigns with specialized needs",
    buttonText: "Request Quote ↗",
    iconName: "person-briefcase",
  },
];

// --- 2. KOMPONEN SVG IKON ---
const ServiceIcon: React.FC<{ name: Service["iconName"]; isActive: boolean }> = ({
  name,
  isActive,
}) => {
  const strokeColor = isActive ? "#FFFFFF" : "#000000";
  const cls = "w-14 h-14 mx-auto mb-6 transition-colors duration-300";

  switch (name) {
    case "mobile-checklist":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
        >
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
          <line x1="12" y1="18" x2="12" y2="18" />
          <path d="M9 10l2 2 4-4" />
          <path d="M12 2v2" />
        </svg>
      );

    case "monitor-check":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
        >
          <rect x="2" y="3" width="20" height="15" rx="2" ry="2" />
          <line x1="1" y1="18" x2="23" y2="18" />
          <line x1="10" y1="22" x2="14" y2="22" />
          <path d="M9 9l2 2 4-4" />
        </svg>
      );

    case "person-briefcase":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cls}
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <circle cx="9" cy="14" r="2" />
          <path d="M15 14h-2l-1 4h4z" />
          <line x1="16" y1="8" x2="19" y2="8" />
        </svg>
      );

    default:
      return <div className={cls}></div>;
  }
};

// --- 3. KOMPONEN UTAMA ---
export default function Services() {
  const [activeCard, setActiveCard] = useState<number>(2);

  const handleCardClick = (id: number) => {
    setActiveCard(id);
  };

  const handleButtonClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    buttonText: string
  ) => {
    e.stopPropagation();
    console.log(`Clicked: ${buttonText}`);
  };

  return (
    <section className="min-h-screen bg-white py-20 px-6 sm:px-10 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* --- Judul --- */}
        <h1 className="text-3xl md:text-5xl font-extrabold text-center text-gray-900 mb-16">
          Campaign Solutions for Every Budget
        </h1>

        {/* --- Kartu Layanan --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => {
            const isActive = activeCard === service.id;

            return (
              <div
                key={service.id}
                onClick={() => handleCardClick(service.id)}
                className={`
                  flex flex-col justify-between rounded-2xl p-8 cursor-pointer transition-all duration-300 ease-in-out
                  ${
                    isActive
                      ? "bg-[#15171e] text-white shadow-2xl scale-105"
                      : "bg-gray-100 text-gray-900 shadow-lg hover:shadow-xl hover:scale-[1.02]"
                  }
                `}
              >
                <div>
                  <ServiceIcon name={service.iconName} isActive={isActive} />
                  <h2 className="text-xl md:text-2xl font-bold mb-3">
                    {service.title}
                  </h2>

                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      isActive ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    {service.description}
                    {service.price && (
                      <span
                        className={`block mt-1 font-semibold ${
                          isActive ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {service.price}
                      </span>
                    )}
                  </p>
                </div>

                <button
                  onClick={(e) => handleButtonClick(e, service.buttonText)}
                  className={`w-full px-8 py-3 rounded text-sm font-medium transition duration-200
                    ${
                      isActive
                        ? "bg-[#E3342F] text-white hover:bg-[#D94749]"
                        : service.id === 2
                        ? "bg-[#E3342F] text-white hover:bg-[#D94749]"
                        : "border border-gray-400 text-gray-900 hover:border-[#E3342F] hover:text-[#E3342F]"
                    }`}
                >
                  {service.buttonText}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

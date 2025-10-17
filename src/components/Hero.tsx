export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#0b0e17] via-[#0b0e17] to-[#101728] text-white px-6 md:px-16 py-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            Win Your Next Election <br />
            with{" "}
            <span className="text-pink-500">Campaign Butler's</span> <br />
            All-in-One Solution
          </h1>

          <p className="text-gray-400 mb-8 text-sm md:text-base leading-relaxed">
            From digital presence to boots on the ground, we deliver the tools,
            technology, and expertise that modern campaigns need to connect
            with voters and secure victory.
          </p>

          {/* Domain Search */}
          <div className="flex flex-col gap-3 mb-10">
            <label className="text-sm font-semibold text-gray-300">
              Find Your Domain
            </label>
            <div className="flex items-center w-full max-w-md">
              <input
                type="text"
                placeholder="Type here..."
                className="flex-1 bg-[#121826] border border-gray-700 rounded-l-md px-3 py-2 outline-none text-sm text-white placeholder-gray-500"
              />
              <span className="bg-[#121826] border-t border-b border-gray-700 px-2 py-2 text-sm text-gray-400">
                .vote
              </span>
              <button className="bg-[#1e2230] border border-gray-700 hover:bg-pink-600 hover:border-pink-600 transition-all px-4 py-2 rounded-r-md text-sm font-semibold">
                Search ↗
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <a
              href="#"
              className="bg-pink-600 hover:bg-pink-700 text-white font-semibold text-sm px-5 py-3 rounded transition-all inline-block"
            >
              Launch Your Campaign Today ↗
            </a>

            <div className="flex items-center gap-4 text-sm text-gray-400">
              <a href="#" className="hover:text-pink-500 transition">
                See Our Pricing ↗
              </a>
              <span>|</span>
              <a href="#" className="hover:text-pink-500 transition">
                Schedule a Demo ↗
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT GRAPHIC */}
        <div className="relative hidden md:flex justify-center">
          <div className="relative w-[400px] h-[400px]">
            {/* Blue gradient glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,153,255,0.2),transparent_70%)] rounded-full blur-2xl"></div>

            {/* Simulated network diagram */}
            <svg
              viewBox="0 0 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full opacity-50"
            >
              <circle cx="200" cy="200" r="80" stroke="#2e4c82" strokeWidth="1" />
              <circle cx="200" cy="80" r="12" fill="#1d335a" />
              <circle cx="320" cy="200" r="12" fill="#1d335a" />
              <circle cx="200" cy="320" r="12" fill="#1d335a" />
              <circle cx="80" cy="200" r="12" fill="#1d335a" />
              <circle cx="120" cy="120" r="10" fill="#1d335a" />
              <circle cx="280" cy="120" r="10" fill="#1d335a" />
              <circle cx="280" cy="280" r="10" fill="#1d335a" />
              <circle cx="120" cy="280" r="10" fill="#1d335a" />

              {/* connecting lines */}
              <line x1="200" y1="200" x2="200" y2="80" stroke="#2e4c82" strokeWidth="1" />
              <line x1="200" y1="200" x2="320" y2="200" stroke="#2e4c82" strokeWidth="1" />
              <line x1="200" y1="200" x2="200" y2="320" stroke="#2e4c82" strokeWidth="1" />
              <line x1="200" y1="200" x2="80" y2="200" stroke="#2e4c82" strokeWidth="1" />
              <line x1="200" y1="200" x2="120" y2="120" stroke="#2e4c82" strokeWidth="1" />
              <line x1="200" y1="200" x2="280" y2="120" stroke="#2e4c82" strokeWidth="1" />
              <line x1="200" y1="200" x2="280" y2="280" stroke="#2e4c82" strokeWidth="1" />
              <line x1="200" y1="200" x2="120" y2="280" stroke="#2e4c82" strokeWidth="1" />
            </svg>
          </div>
        </div>
      </div>

      {/* Decorative bottom-right rounded effect */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[250px] bg-[#0b0e17] rounded-tl-[500px]"></div>
    </section>
  );
}

export default function Footer(){
    return (
    <footer className="bg-[#0b0e17] text-gray-400 text-sm px-6 md:px-16 py-10 border-t border-gray-700">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left */}
        <div>
          <h2 className="text-white font-bold text-lg">Campaign<span className="text-[#e83f5b]">Butler</span></h2>
          <p className="mt-2">© 2025 Campaign Butler. All rights reserved.</p>
        </div>

        {/* Right Links */}
        <div className="flex gap-6">
          <a href="#" className="hover:text-[#e83f5b]">Privacy Policy</a>
          <a href="#" className="hover:text-[#e83f5b]">Terms of Service</a>
          <a href="#" className="hover:text-[#e83f5b]">Campaign Resources</a>
        </div>
      </div>
    </footer>
  );
}
export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-700">
      <div className="text-2xl font-bold">
        <span className="text-white">Campaign</span>
        <span className="text-pink-500">Butler</span>
      </div>

      <ul className="hidden md:flex gap-8 text-sm text-gray-300">
        <li><a href="#">Services</a></li>
        <li><a href="#">Pricing</a></li>
        <li><a href="#">Quick Start</a></li>
        <li><a href="#">Support</a></li>
        <li><a href="#">Blog</a></li>
      </ul>

      <a
        href="#"
        className="bg-pink-600 hover:bg-pink-700 px-4 py-2 rounded text-white text-sm transition"
      >
        Contact ↗
      </a>
    </nav>
  );
}

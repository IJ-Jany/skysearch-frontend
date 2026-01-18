export default function Navbar() {
  // Smooth scroll handler
  const handleScroll = (e, target) => {
    e.preventDefault();
    if (target === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to top
    } else {
      const el = document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleScroll(e, "home")}
          className="flex items-center gap-2 text-xl font-bold text-blue-600 hover:text-blue-500 transition"
        >
          ✈️ SkySearch
        </a>

        {/* Menu */}
        <div className="flex items-center gap-6 text-sm font-medium text-gray-700">
          <a
            href="#home"
            onClick={(e) => handleScroll(e, "home")}
            className="hover:text-blue-600 transition"
          >
            Home
          </a>

          <a
            href="#about"
            onClick={(e) => handleScroll(e, "about")}
            className="hover:text-blue-600 transition"
          >
            About
          </a>
        </div>
      </div>
    </nav>
  );
}

export default function About() {
  return (
    <section id="about" className="relative bg-gray-50 !py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto !px-3 flex flex-col items-start gap-12">
        
        {/* Title */}
        <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
          About <span className="text-[#667eea]">SkySearch</span>
        </h2>

        {/* Divider */}
        <div className="w-20 h-1 rounded-full mb-6 bg-gradient-to-r from-[#667eea] to-[#764ba2]" />

        {/* Description */}
        <p className="text-gray-700 text-lg leading-relaxed mb-2">
          SkySearch helps travelers discover flights quickly and efficiently. Compare prices, check airlines, and plan your journey stress-free.
        </p>

        <p className="text-gray-700 text-base leading-relaxed mb-3">
          Our platform is fast, intuitive, and fully responsive—making flight search simple and efficient on any device.
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          <div className="bg-white rounded-xl shadow-md !p-6">
            <h3 className="font-semibold text-gray-900">⚡ Fast Search</h3>
            <p className="mt-2 text-gray-600 text-sm">
              Instantly find flights using optimized search and filtering.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md !p-6">
            <h3 className="font-semibold text-gray-900">📊 Price Insights</h3>
            <p className="mt-2 text-gray-600 text-sm">
              Visualize pricing trends with interactive charts.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md !p-6">
            <h3 className="font-semibold text-gray-900">📱 Responsive UI</h3>
            <p className="mt-2 text-gray-600 text-sm">
              Enjoy a seamless experience across all devices.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md !p-6">
            <h3 className="font-semibold text-gray-900">💡 Intuitive Design</h3>
            <p className="mt-2 text-gray-600 text-sm">
              Designed for clarity, simplicity, and fast decision making.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

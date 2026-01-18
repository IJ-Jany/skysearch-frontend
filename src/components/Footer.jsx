export default function Footer() {
  return (
    <footer
      className="bg-[#667eea] text-white"
      style={{ paddingTop: "2rem", paddingBottom: "2rem" }} // enforce padding
    >
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left */}
        <p className="text-sm md:text-base">
          © {new Date().getFullYear()} SkySearch. All rights reserved.
        </p>

        {/* Right */}
        <p className="text-sm md:text-base mt-2 md:mt-0 italic">
          Your journey, our mission ✈️
        </p>

      </div>
    </footer>
  );
}

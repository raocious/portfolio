import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="text-white">
      <nav className="py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-[5vw] sm:text-[2vw] font-bold">
            Rao Ayyan Akhtar
          </div>

          <div className="hidden md:flex items-center gap-2 sm:gap-6 lg:gap-8">
            <a href="#home" className="w-10 h-10 bg-white rounded-full flex items-center justify-center transition-colors text-black content-center">
              <i className="ri-home-4-line text-2xl text-black"></i>
            </a>

            <a
              href="#about"
              className="px-6 py-2 rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-colors"
            >
              ABOUT
            </a>

            <a
              href="#projects"
              className="px-6 py-2 rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-colors"
            >
              PROJECTS
            </a>

            <a
              href="#contact"
              className="px-6 py-2 rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-colors"
            >
              CONTACT
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-[5vw] h-[5vw] bg-white rounded-full flex items-center justify-center text-black content-center"
            >
              <i className={`text-[2vw] text-black ${menuOpen ? "ri-close-line" : "ri-menu-line"}`}></i>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden mt-4 flex flex-col items-center gap-4 bg-black/80 p-4 rounded-2xl backdrop-blur-md absolute w-3/4 z-10 right-13">

            <a
              href="#about"
              className="px-4 py-2 w-full text-center rounded-full font-semibold hover:bg-white hover:text-black transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              ABOUT
            </a>

            <a
              href="#apps"
              className="px-4 py-2 w-full text-center rounded-full font-semibold hover:bg-white hover:text-black transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              PROJECTS
            </a>

            <a
              href="#contact"
              className="px-4 py-2 w-full text-center rounded-full font-semibold hover:bg-white hover:text-black transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              CONTACT
            </a>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;

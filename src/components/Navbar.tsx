import { useState } from "react";
import resume from "../assets/SanchitaGupta.pdf";

interface NavbarProps {
  darkMode: boolean;
  toggleTheme: () => void;
}

function Navbar({ darkMode, toggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="w-full border-b border-b-(--nav-border) card z-50 rounded-b-md fixed top-0 bg-(--nav) text-(--nav-text)">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="/"><h1 className="text-3xl font-bold">Sanchita Gupta</h1></a>
        <div className="hidden items-center gap-6 md:flex">
          <a href="#home" className="hover:text-(--nav-hover)">Home</a>
          <a href="#about" className="hover:text-(--nav-hover)">About</a>
          <a href="#projects" className="hover:text-(--nav-hover)">Projects</a>
          <a href="#contact" className="hover:text-(--nav-hover)">Contact</a>
          <a href={resume} download="SanchitaGupta.pdf">
          <div className="hover:text-(--nav-hover) flex gap-1 cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>Resume
          </div>
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            className={`relative hover:cursor-pointer h-6 w-11 rounded-full transition-colors duration-300 ${
              darkMode ? "bg-blue-500" : "bg-gray-400"
            }`}
            aria-label="Toggle dark mode"
            aria-pressed={darkMode}
          >
            <span
              className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-300 ${darkMode ? "translate-x-5" : "translate-x-0"}`}
            >
              {darkMode?
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="absolute top-0.75 left-0.75 h-3.5 w-3.5 text-gray-600 transition-all duration-300"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" /></svg>
              :
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="absolute top-0.75 left-0.75 h-3.5 w-3.5 text-gray-600 transition-all duration-300"><path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" /></svg>
              }
            </span>
          </button>
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border-2 p-2 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className={`block h-1 w-7 bg-current transition-transform ${menuOpen ?"translate-y-2 rotate-45" : ""}`}></span>
          <span className={`my-1 block h-1 w-7 bg-current transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          ></span>
          <span className={`block h-1 w-7 bg-current transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}></span>
        </button>
      </div>
      {menuOpen && (
        <div className="flex flex-col items-center gap-4 border-t px-6 py-5 md:hidden">
          <a
            href="#home"
            onClick={closeMenu}
            className="hover:text-(--nav-hover)"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={closeMenu}
            className="hover:text-(--nav-hover)"
          >
            About
          </a>
          <a
            href="#projects"
            onClick={closeMenu}
            className="hover:text-(--nav-hover)"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={closeMenu}
            className="hover:text-(--nav-hover)"
          >
            Contact
          </a>
          <a href="src/assets/SanchitaGupta.pdf" download="SanchitaGupta.pdf">
          <div
            onClick={closeMenu}
            className="hover:text-(--nav-hover) flex gap-1"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg> Resume
          </div>
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            className={`relative hover:cursor-pointer h-6 w-11 rounded-full transition-colors duration-300 ${
              darkMode ? "bg-blue-500" : "bg-gray-400"
            }`}
            aria-label="Toggle dark mode"
            aria-pressed={darkMode}
          >
            <span
              className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-300 ${darkMode ? "translate-x-5" : "translate-x-0"}`}
            >
              {darkMode?
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="absolute top-0.75 left-0.75 h-3.5 w-3.5 text-gray-600 transition-all duration-300"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" /></svg>
              :
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="absolute top-0.75 left-0.75 h-3.5 w-3.5 text-gray-600 transition-all duration-300"><path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" /></svg>
              }
            </span>
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
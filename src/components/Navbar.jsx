
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Projects", id: "projects" },
    { name: "Skills", id: "skills" },

  ];


  const handleNavClick = (id) => {
    setActive(id);

    const element = document.getElementById(id);

    if (element) {
      const navbarHeight = 90; // Navbar height

      const y =
        element.getBoundingClientRect().top +
        window.pageYOffset -
        navbarHeight;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }

    setIsOpen(false);
  };


  const handleContactClick = () => {
    const section = document.querySelector("#contact");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#050816] border-b border-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="relative">
              <div className="w-10 h-10">
                <svg
                  width="40"
                  height="35"
                  viewBox="0 0 100 100"
                  fill="none"
                  className="draw-logo"
                >
                  <path
                    d="M15 20 L50 85 L85 20"
                    stroke="url(#gradient)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <defs>
                    <linearGradient id="gradient">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="50%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="absolute inset-0 blur-xl bg-violet-600/40"></div>
            </div>

            <h1 className="text-white font-bold tracking-wider text-lg">
              VISHWAMITRA
              <span className="text-violet-400 ml-1">DEV</span>
            </h1>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-10">
            {navLinks.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`
          relative
          text-sm
          font-medium
          transition-all
          duration-300

          ${active === item.id
                      ? "text-white"
                      : "text-gray-400 hover:text-white"
                    }
        `}
                >
                  {item.name}

                  {active === item.id && (
                    <>
                      <span className="absolute -bottom-3 left-0 w-full h-[3px] rounded-full bg-violet-500" />
                      <span className="absolute -bottom-3 left-0 w-full h-[3px] blur-md rounded-full bg-violet-500" />
                    </>
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop Button */}
          <button onClick={handleContactClick} className="hidden lg:flex items-center gap-2 px-7 py-3 rounded-xl text-white font-medium bg-gradient-to-r from-violet-600 to-blue-600 hover:scale-105 transition duration-300 shadow-lg shadow-violet-900/30 cursor-pointer">
            Let's Talk
            <span>↗</span>
          </button>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white focus:outline-none focus:ring-0"
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[500px] py-6" : "max-h-0"
            }`}
        >
          <ul className="flex flex-col gap-5">
            {navLinks.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`
          text-base
          transition-all

          ${active === item.id
                      ? "text-violet-400"
                      : "text-gray-300"
                    }
        `}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>




          <button
            onClick={() => {
              handleContactClick();
              setIsOpen(false);
            }}
            className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium"
          >
            Let's Talk ↗
          </button>

        </div>
      </div>
    </header>
  );
};

export default Navbar;
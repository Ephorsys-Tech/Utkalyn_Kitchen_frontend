
import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import logo from "../assets/logo.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "Packages", path: "/packages" },
  { name: "About Us", path: "/about" },
  { name: "Contact Us", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-colors duration-300 ${
        isScrolled ? "bg-white" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex w-full items-center justify-between px-5 py-1 sm:px-8 lg:px-14 xl:px-20">

        {/* Logo */}
        <Link to="/" className="shrink-0">
          <img
            src={logo}
            alt="Food Logo"
            className="h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 lg:flex xl:gap-11">

          <div className="flex items-center gap-8 xl:gap-10">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `relative py-2 text-[14px] font-semibold tracking-wide transition-colors duration-300
                  after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#252525]
                  after:transition-all after:duration-300
                  ${
                    isActive
                      ? "text-[#252525] after:w-full"
                      : "text-[#408b45] hover:text-[#252525] after:w-0 hover:after:w-full"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Book Now */}
          <Link
            to="/packages"
            className="group flex items-center gap-2 rounded-full border border-[#8e8e32] px-6 py-3 text-sm font-semibold text-[#40650b] transition-all duration-300 hover:bg-[#F59E0B] hover:text-white"
          >
            Book Now
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-[#252525] transition-colors hover:text-[#E99512] lg:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`absolute left-0 top-full w-full overflow-hidden bg-white shadow-lg transition-all duration-300 lg:hidden ${
          isOpen
            ? "visible max-h-[450px] opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-5">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-orange-50 text-[#E99512]"
                    : "text-[#252525] hover:bg-orange-50 hover:text-[#E99512]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/packages"
            onClick={() => setIsOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full border border-[#E99512] py-3 font-semibold text-[#D88708] transition-all hover:bg-[#F59E0B] hover:text-white"
          >
            Book Now
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

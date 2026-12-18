
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

import { auth } from "../firebase/firebase";
import {
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

import logo from "../assets/logo.png";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const location = useLocation();

  // Monitor Firebase authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  // Close mobile menu when navigating
  useEffect(() => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  }, [location.pathname]);

  // Logout functionality
  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await signOut(auth);
      setIsMenuOpen(false);
      setIsServicesOpen(false);
      alert("Logged out successfully!");
    } catch (error) {
      console.error("Logout error:", error);
      alert("Unable to log out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  // Navigation link styling
  const navLinkClass = ({ isActive }) =>
    `transition-colors duration-300 hover:text-white ${
      isActive ? "text-white" : "text-[#D4AF37]"
    }`;

  return (
    <header className="relative z-50 bg-black text-[#D4AF37] shadow-lg">

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-20 md:h-24">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center flex-shrink-0"
            onClick={() => setIsMenuOpen(false)}
          >
            <img
              src={logo}
              alt="JM Motors Logo"
              className="w-16 h-16 md:w-20 md:h-20 object-contain transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_12px_#D4AF37]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-sm lg:text-base font-medium">

            <Link to="/" className={navLinkClass}>
              Home
            </Link>

            <Link to="/about-us" className={navLinkClass}>
              About Us
            </Link>

            <Link to="/cars-for-sale" className={navLinkClass}>
              Cars for Sale
            </Link>

            <Link to="/cars-for-hire" className={navLinkClass}>
              Cars for Hire
            </Link>

            {/* Car Services Dropdown */}
            <div className="relative">

              <button
                onClick={() =>
                  setIsServicesOpen(!isServicesOpen)
                }
                className="flex items-center gap-1 hover:text-white transition-colors duration-300"
                aria-expanded={isServicesOpen}
              >
                Car Services

                <ChevronDown
                  size={17}
                  className={`transition-transform duration-300 ${
                    isServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-3 w-56 bg-[#111] border border-[#D4AF37]/30 rounded-lg shadow-xl overflow-hidden">

                  <Link
                    to="/repairs-maintenance"
                    className="block px-5 py-3 hover:bg-[#D4AF37]/10 hover:text-white transition-colors"
                  >
                    Repairs & Maintenance
                  </Link>

                  <Link
                    to="/car-wash"
                    className="block px-5 py-3 hover:bg-[#D4AF37]/10 hover:text-white transition-colors"
                  >
                    Car Wash
                  </Link>

                </div>
              )}
            </div>

            {/* Authentication */}
            {!user ? (
              <div className="flex items-center gap-4">

                <Link
                  to="/login"
                  className="hover:text-white transition-colors"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="px-5 py-2 border border-[#D4AF37] rounded-md hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
                >
                  Signup
                </Link>

              </div>
            ) : (
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="text-red-500 hover:text-red-400 transition-colors disabled:opacity-50"
              >
                {isLoggingOut ? "Logging out..." : "Logout"}
              </button>
            )}

          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => {
              setIsMenuOpen(!isMenuOpen);
              setIsServicesOpen(false);
            }}
            className="md:hidden flex items-center justify-center w-11 h-11 rounded-lg border border-[#D4AF37]/40 hover:bg-[#D4AF37]/10 transition-colors"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X size={25} />
            ) : (
              <Menu size={25} />
            )}
          </button>

        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#080808] border-t border-[#D4AF37]/30 shadow-2xl">

          <nav className="flex flex-col items-stretch px-6 py-6 gap-5 text-base font-medium">

            <Link
              to="/"
              className="block w-full py-1 hover:text-white transition-colors"
            >
              Home
            </Link>

            <Link
              to="/about-us"
              className="block w-full py-1 hover:text-white transition-colors"
            >
              About Us
            </Link>

            <Link
              to="/cars-for-sale"
              className="block w-full py-1 hover:text-white transition-colors"
            >
              Cars for Sale
            </Link>

            <Link
              to="/cars-for-hire"
              className="block w-full py-1 hover:text-white transition-colors"
            >
              Cars for Hire
            </Link>

            {/* Mobile Car Services */}
            <div className="w-full">

              <button
                onClick={() =>
                  setIsServicesOpen(!isServicesOpen)
                }
                className="flex items-center justify-between w-full py-1 hover:text-white transition-colors"
                aria-expanded={isServicesOpen}
              >
                Car Services

                <ChevronDown
                  size={19}
                  className={`transition-transform duration-300 ${
                    isServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isServicesOpen && (
                <div className="flex flex-col gap-4 mt-4 ml-3 pl-4 border-l-2 border-[#D4AF37]/40">

                  <Link
                    to="/repairs-maintenance"
                    className="block text-sm py-1 hover:text-white transition-colors"
                  >
                    Repairs & Maintenance
                  </Link>

                  <Link
                    to="/car-wash"
                    className="block text-sm py-1 hover:text-white transition-colors"
                  >
                    Car Wash
                  </Link>

                </div>
              )}

            </div>

            {/* Mobile Authentication */}
            <div className="border-t border-[#D4AF37]/20 pt-5 mt-1">

              {!user ? (
                <div className="flex flex-col gap-5">

                  <Link
                    to="/login"
                    className="block hover:text-white transition-colors"
                  >
                    Login
                  </Link>

                  <Link
                    to="/signup"
                    className="inline-flex items-center justify-center w-full py-3 border border-[#D4AF37] rounded-lg hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
                  >
                    Signup
                  </Link>

                </div>
              ) : (
                <div className="flex flex-col gap-3">

                  <p className="text-xs text-gray-400 break-all">
                    Signed in as: {user.email}
                  </p>

                  <button
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="text-left text-red-500 hover:text-red-400 transition-colors disabled:opacity-50"
                  >
                    {isLoggingOut ? "Logging out..." : "Logout"}
                  </button>

                </div>
              )}

            </div>

          </nav>
        </div>
      )}

    </header>
  );
}



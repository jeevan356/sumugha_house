import React, { useState, useEffect } from 'react';

interface HeaderProps {
  onContactClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-[#F6F2E9]/95 backdrop-blur-xl shadow-2xl py-3 border-b border-[#C8B55C]/30' 
          : 'bg-gradient-to-b from-[#1D1D1B]/95 via-[#1D1D1B]/90 to-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <div className={`relative transition-all duration-700 ${
                isScrolled ? 'scale-90' : 'scale-100'
              }`}>
                <div className="absolute -inset-2 bg-[#9D2235]/20 rounded-full blur-sm opacity-70"></div>
                <div className={`relative rounded-full p-2 mr-3 transition-all duration-500 ${
                  isScrolled ? 'bg-[#9D2235] w-12 h-12' : 'bg-gradient-to-br from-[#9D2235] to-[#C8B55C] w-14 h-14'
                } flex items-center justify-center shadow-lg border border-[#C8B55C]/30`}>
                  <svg 
                    className={isScrolled ? "text-[#F6F2E9] w-6 h-6" : "text-[#F6F2E9] w-7 h-7"} 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
                </div>
              </div>
              <div className={`font-serif transition-all duration-700 ${
                isScrolled 
                  ? 'text-[#9D2235] text-xl tracking-widest' 
                  : 'text-[#F6F2E9] text-2xl tracking-wider drop-shadow-lg'
              } font-bold bg-gradient-to-r from-[#9D2235] to-[#C8B55C] bg-clip-text text-transparent`}>
                SUMUGHA HOUSE
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#gallery" className="group text-[#1D1D1B] hover:text-[#9D2235] transition-all duration-300 font-medium relative">
                Gallery
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#9D2235] transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#features" className="group text-[#1D1D1B] hover:text-[#9D2235] transition-all duration-300 font-medium relative">
                Features
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#9D2235] transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#location" className="group text-[#1D1D1B] hover:text-[#9D2235] transition-all duration-300 font-medium relative">
                Location
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#9D2235] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </nav>

            {/* Contact Button */}
            <div className="flex items-center space-x-4">
              <button
                onClick={onContactClick}
                className="relative group bg-gradient-to-r from-[#9D2235] to-[#C8B55C] text-white px-6 py-3 rounded-xl font-medium hover:shadow-2xl transition-all duration-500 shadow-lg hover:shadow-[#9D2235]/40 flex items-center overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#C8B55C] to-[#9D2235] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                <span className="relative z-10 flex items-center">
                  Contact
                  <svg 
                    className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </button>

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-lg bg-[#9D2235]/10 hover:bg-[#9D2235]/20 transition-colors duration-300"
              >
                <svg className="w-6 h-6 text-[#9D2235]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed top-0 left-0 right-0 bottom-0 bg-[#1D1D1B]/95 backdrop-blur-xl z-40 md:hidden pt-20">
          <div className="flex flex-col items-center space-y-8 p-8">
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 p-2 text-[#F6F2E9] hover:text-[#C8B55C] transition-colors duration-300"
            >
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <a 
              href="#gallery" 
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl text-[#F6F2E9] hover:text-[#C8B55C] transition-colors duration-300 font-medium"
            >
              Gallery
            </a>
            <a 
              href="#features" 
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl text-[#F6F2E9] hover:text-[#C8B55C] transition-colors duration-300 font-medium"
            >
              Features
            </a>
            <a 
              href="#location" 
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl text-[#F6F2E9] hover:text-[#C8B55C] transition-colors duration-300 font-medium"
            >
              Location
            </a>
            
            <button
              onClick={() => {
                onContactClick();
                setIsMenuOpen(false);
              }}
              className="mt-8 bg-gradient-to-r from-[#9D2235] to-[#C8B55C] text-white px-8 py-4 rounded-xl text-xl font-medium hover:shadow-2xl transition-all duration-500"
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
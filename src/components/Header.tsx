import React, { useMemo, useState } from 'react';
import { Menu, X, Dumbbell, MessageCircle } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleWhatsApp = () => setIsWhatsAppOpen((v) => !v);

  const prefilledMessage = useMemo(() => {
    return encodeURIComponent("hi i want to know more about your gym. can i call you?");
  }, []);

  const waLink98488 = useMemo(() => `https://wa.me/919848835356?text=${prefilledMessage}`, [prefilledMessage]);
  const waLink99489 = useMemo(() => `https://wa.me/919948985015?text=${prefilledMessage}`, [prefilledMessage]);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-b border-gray-200/60 shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Dumbbell className="w-8 h-8 text-orange-500 mr-2" />
            <span className="text-2xl font-extrabold tracking-wide text-gray-900">SR FITNESS</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="relative text-gray-800 hover:text-gray-900 font-medium transition-colors duration-200 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-orange-500 after:to-red-500 hover:after:w-full after:transition-all after:duration-300">Home</a>
            <a href="#services" className="relative text-gray-800 hover:text-gray-900 font-medium transition-colors duration-200 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-orange-500 after:to-red-500 hover:after:w-full after:transition-all after:duration-300">Services</a>
            <a href="#plans" className="relative text-gray-800 hover:text-gray-900 font-medium transition-colors duration-200 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-orange-500 after:to-red-500 hover:after:w-full after:transition-all after:duration-300">Membership</a>
            <a href="#trainers" className="relative text-gray-800 hover:text-gray-900 font-medium transition-colors duration-200 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-orange-500 after:to-red-500 hover:after:w-full after:transition-all after:duration-300">Trainers</a>
            <a href="#facilities" className="relative text-gray-800 hover:text-gray-900 font-medium transition-colors duration-200 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-orange-500 after:to-red-500 hover:after:w-full after:transition-all after:duration-300">Facilities</a>
            <a href="#contact" className="relative text-gray-800 hover:text-gray-900 font-medium transition-colors duration-200 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-orange-500 after:to-red-500 hover:after:w-full after:transition-all after:duration-300">Contact</a>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3 relative">
            <button
              onClick={toggleWhatsApp}
              aria-label="WhatsApp"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-md hover:shadow-lg transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5" />
            </button>
            {isWhatsAppOpen && (
              <div className="absolute right-32 top-12 w-64 bg-white rounded-xl shadow-xl border border-gray-200 p-3 z-50">
                <p className="text-sm font-semibold text-gray-800 mb-2">Chat on WhatsApp</p>
                <div className="space-y-2">
                  <a href={waLink98488} target="_blank" rel="noreferrer" className="block px-3 py-2 rounded-lg border border-green-100 hover:border-green-200 hover:bg-green-50 text-green-700 font-medium">
                    +91 9848835356
                  </a>
                  <a href={waLink99489} target="_blank" rel="noreferrer" className="block px-3 py-2 rounded-lg border border-green-100 hover:border-green-200 hover:bg-green-50 text-green-700 font-medium">
                    +91 9948985015
                  </a>
                </div>
              </div>
            )}
            <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full shadow-md hover:shadow-lg ring-1 ring-orange-500/20 hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:-translate-y-0.5 hover:scale-[1.02] font-semibold">
              Join Now
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-md text-gray-800 hover:text-gray-900"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/90 backdrop-blur-xl border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-gray-800 hover:text-gray-900 font-medium">Home</a>
              <a href="#services" className="block px-3 py-2 text-gray-800 hover:text-gray-900 font-medium">Services</a>
              <a href="#plans" className="block px-3 py-2 text-gray-800 hover:text-gray-900 font-medium">Membership</a>
              <a href="#trainers" className="block px-3 py-2 text-gray-800 hover:text-gray-900 font-medium">Trainers</a>
              <a href="#facilities" className="block px-3 py-2 text-gray-800 hover:text-gray-900 font-medium">Facilities</a>
              <a href="#contact" className="block px-3 py-2 text-gray-800 hover:text-gray-900 font-medium">Contact</a>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <a href={waLink98488} target="_blank" rel="noreferrer" className="flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold">
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp: 9848835356</span>
                </a>
                <a href={waLink99489} target="_blank" rel="noreferrer" className="flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold">
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp: 9948985015</span>
                </a>
              </div>
              <button className="w-full mt-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full font-semibold shadow-md">
                Join Now
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
import React, { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsMenuOpen(false);
  };

  const handleConsultationClick = () => {
    window.open('mailto:kontakt@procesflow.pl?subject=Darmowa konsultacja&body=Dzień dobry,%0D%0A%0D%0AChciałbym umówić się na darmową konsultację dotyczącą automatyzacji AI w mojej firmie.%0D%0A%0D%0APozdrawiam', '_blank');
  };
  return (
    <header className="fixed w-full top-0 z-50 px-2 sm:px-4 lg:px-6 pt-4">
      <div className="max-w-7xl mx-auto bg-gray-900/90 backdrop-blur-xl border border-red-900/30 rounded-2xl shadow-2xl shadow-red-500/10 transition-all duration-300 hover:shadow-red-500/20">
        <div className="flex justify-between items-center py-2">
          {/* Logo */}
          <div className="flex items-center space-x-2 ml-4">
            <img 
             src="/wiktorlogo.png" 
              alt="ProcesFLOW Logo" 
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 mr-4">
            <button 
              onClick={() => scrollToSection('cennik')}
              className="text-gray-300 hover:text-red-400 transition-all duration-300 font-medium relative group transform hover:scale-105"
            >
              Cennik
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-red-600 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={() => scrollToSection('branze')}
              className="text-gray-300 hover:text-red-400 transition-all duration-300 font-medium relative group transform hover:scale-105"
            >
              Branże
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-red-600 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={() => scrollToSection('chatbot')}
              className="text-gray-300 hover:text-red-400 transition-all duration-300 font-medium relative group transform hover:scale-105"
            >
              Chatbot
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-red-600 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={() => scrollToSection('kontakt')}
              className="text-gray-300 hover:text-red-400 transition-all duration-300 font-medium relative group transform hover:scale-105"
            >
              Kontakt
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-red-600 transition-all duration-300 group-hover:w-full"></span>
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden mr-4">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-red-400 transition-all duration-300 transform hover:scale-110"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-6 pt-2 pb-6 space-y-1 border-t border-red-900/20 rounded-b-2xl">
              <button
                onClick={() => scrollToSection('cennik')}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-red-400 transition-all duration-300 hover:bg-red-900/20 rounded-lg transform hover:scale-105"
              >
                Cennik
              </button>
              <button
                onClick={() => scrollToSection('branze')}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-red-400 transition-all duration-300 hover:bg-red-900/20 rounded-lg transform hover:scale-105"
              >
                Branże
              </button>
              <button
                onClick={() => scrollToSection('chatbot')}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-red-400 transition-all duration-300 hover:bg-red-900/20 rounded-lg transform hover:scale-105"
              >
                Chatbot
              </button>
              <button
                onClick={() => scrollToSection('kontakt')}
                className="block w-full text-left px-3 py-2 text-gray-300 hover:text-red-400 transition-all duration-300 hover:bg-red-900/20 rounded-lg transform hover:scale-105"
              >
                Kontakt
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
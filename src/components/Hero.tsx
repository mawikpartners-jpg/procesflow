import React from 'react';
import { ArrowRight, Users, TrendingDown, Clock, Sparkles, MessageCircle, Mic, Settings, Cpu } from 'lucide-react';

const Hero = () => {
  const handleAutomationClick = () => {
    const element = document.getElementById('chatbot');
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleConsultationClick = () => {
    window.open('mailto:kontakt@procesflow.pl?subject=Darmowa konsultacja&body=Dzień dobry,%0D%0A%0D%0AChciałbym umówić się na darmową konsultację dotyczącą automatyzacji AI w mojej firmie.%0D%0A%0D%0APozdrawiam', '_blank');
  };

  return (
    <section className="pt-20 bg-gradient-to-br from-gray-900 via-red-950 to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-red-500/5 to-transparent rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center relative z-10">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="h-8 w-8 text-red-400 mr-3 animate-pulse" />
            <span className="text-red-400 font-semibold tracking-wider uppercase text-sm">Przyszłość Automatyzacji</span>
            <Sparkles className="h-8 w-8 text-red-400 ml-3 animate-pulse" />
          </div>
          
          <h1 className="text-4xl md:text-7xl font-bold mb-6 leading-tight text-white">
            AI automatyzacja w{' '}
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent animate-gradient">
              Twojej firmie
            </span>
          </h1>
          
          <div className="mb-8">
            <button 
              onClick={handleAutomationClick}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-10 py-5 rounded-xl text-xl font-bold transition-all duration-300 inline-flex items-center space-x-3 group shadow-2xl shadow-red-500/25 hover:shadow-red-500/40 hover:scale-105 transform"
            >
              <span>Zautomatyzuj swój biznes</span>
              <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </div>

          {/* AI Assistant Features */}
          <div className="flex flex-wrap justify-center items-center gap-8 mt-12 mb-12">
            <div className="flex items-center space-x-3 group">
              <Users className="h-8 w-8 text-red-400 group-hover:text-red-300 group-hover:scale-110 transition-all duration-300" />
              <h3 className="text-lg font-bold text-white group-hover:text-red-100 transition-colors duration-300">
                Pozyskuje nowych klientów
              </h3>
            </div>

            <div className="flex items-center space-x-3 group">
              <TrendingDown className="h-8 w-8 text-red-400 group-hover:text-red-300 group-hover:scale-110 transition-all duration-300" />
              <h3 className="text-lg font-bold text-white group-hover:text-red-100 transition-colors duration-300">
                Zmniejsza koszty w Twojej firmie
              </h3>
            </div>

            <div className="flex items-center space-x-3 group">
              <Clock className="h-8 w-8 text-red-400 group-hover:text-red-300 group-hover:scale-110 transition-all duration-300" />
              <h3 className="text-lg font-bold text-white group-hover:text-red-100 transition-colors duration-300">
                Pracuje automatycznie, 24/7
              </h3>
            </div>
          </div>

          <button 
            onClick={handleConsultationClick}
            className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-10 py-5 rounded-xl text-xl font-bold transition-all duration-300 inline-flex items-center space-x-3 shadow-2xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-105 transform"
          >
            <span>Umów darmową konsultację</span>
          </button>

          {/* AI Options integrated into Hero */}
          <div className="mt-16">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-6">
                <Cpu className="h-6 w-6 text-red-400 mr-2 animate-pulse" />
                <span className="text-red-400 font-semibold tracking-wider uppercase text-sm">Wybierz Swoją Technologię</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Jaką formę AI wybierasz?
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Chatbot AI */}
              <div className="text-center group">
                <MessageCircle className="h-12 w-12 text-red-400 mx-auto mb-4 group-hover:text-red-300 group-hover:scale-110 transition-all duration-300" />
                <h3 className="text-xl font-bold text-white mb-2">
                  CHATBOT AI
                </h3>
              </div>

              {/* Voice AI */}
              <div className="text-center group">
                <Mic className="h-12 w-12 text-red-400 mx-auto mb-4 group-hover:text-red-300 group-hover:scale-110 transition-all duration-300" />
                <h3 className="text-xl font-bold text-white mb-2">
                  VOICE AI
                </h3>
              </div>

              {/* Custom AI */}
              <div className="text-center group">
                <Settings className="h-12 w-12 text-red-400 mx-auto mb-4 group-hover:text-red-300 group-hover:scale-110 transition-all duration-300" />
                <h3 className="text-xl font-bold text-white mb-2">
                  INNE AI
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
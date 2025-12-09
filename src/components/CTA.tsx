import React from 'react';
import { ArrowRight, User, Sparkles } from 'lucide-react';

const CTA = () => {
  const handleConsultationClick = () => {
    window.open('mailto:kontakt@procesflow.pl?subject=Darmowa konsultacja&body=Dzień dobry,%0D%0A%0D%0AChciałbym umówić się na darmową konsultację dotyczącą automatyzacji AI w mojej firmie.%0D%0A%0D%0APozdrawiam', '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-br from-red-900 via-red-800 to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white mb-16 relative z-10">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="h-8 w-8 text-red-300 mr-3 animate-pulse" />
            <span className="text-red-300 font-semibold tracking-wider uppercase text-sm">Ostatnia Szansa</span>
            <Sparkles className="h-8 w-8 text-red-300 ml-3 animate-pulse" />
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Nie daj się wyprzedzić!
          </h2>
          <p className="text-2xl mb-10 text-red-100 leading-relaxed">
            Umów się na 30-minutową, darmową konsultację.
          </p>
          <button 
            onClick={handleConsultationClick}
            className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-12 py-6 rounded-2xl text-2xl font-bold transition-all duration-300 inline-flex items-center space-x-4 shadow-2xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-105 transform group"
          >
            <span>Darmowa konsultacja</span>
            <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
          </button>
        </div>

        {/* Team section */}
        <div className="grid md:grid-cols-2 gap-10 max-w-2xl mx-auto relative z-10">
          <div className="text-center group">
            <img 
              src="/wiktor.png" 
              alt="Wiktor - Founder" 
              className="w-60 h-60 rounded-2xl mx-auto mb-4 object-cover group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-red-500/30"
            />
            <h3 className="text-2xl font-bold text-white mb-3">
              Founder
            </h3>
          </div>

          <div className="text-center group">
            <img 
              src="/kacper.png" 
              alt="Kacper - Co-founder" 
              className="w-60 h-60 rounded-2xl mx-auto mb-4 object-cover group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-red-500/30"
            />
            <h3 className="text-2xl font-bold text-white mb-3">
              Co-founder
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
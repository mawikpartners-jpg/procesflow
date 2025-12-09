import React from 'react';
import { Clock, DollarSign, Users, TrendingUp, TrendingDown, Shield, Zap } from 'lucide-react';

const InfoBlocks = () => {
  return (
    <section className="py-6 bg-gradient-to-br from-gray-900 via-red-950 to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-radial from-red-500/5 to-transparent rounded-full"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left side - Text content */}
          <div className="space-y-8">
            {/* First info block */}
            <div>
              <div className="bg-gradient-to-br from-red-500 to-red-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-red-500/30">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Oszczędzaj cenne godziny pracowników!
              </h3>
              <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-2xl border border-red-900/30">
                <p className="text-gray-300 italic text-base leading-relaxed">
                  Pożegnaj się ze wszystkimi problemami związanymi z obsługą klienta i zobacz w jaki sposób automatyzujemy ten proces.
                </p>
              </div>
            </div>

            {/* Second info block */}
            <div>
              <div className="bg-gradient-to-br from-red-500 to-red-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-red-500/30">
                <DollarSign className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Powtarzalne pytania kosztują Twoją firmę więcej, niż myślisz!
              </h3>
              <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-2xl border border-red-900/30">
                <div className="text-gray-300 italic text-base leading-relaxed space-y-3">
                  <p>
                    Każdego dnia Twoi pracownicy spędzają 80% swojego czasu na odpowiadanie na te same pytania.
                  </p>
                  <p>
                    W dzisiejszych czasach zatrudnianie ludzi to kosztowna inwestycja – wynagrodzenia, składki, miejsce pracy, zarządzanie zespołem…
                  </p>
                  <p>
                    Czy chcesz nadal ponosić te koszty, wiedząc, że większość tej pracy można zautomatyzować?
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Chat image */}
          <div className="flex justify-center lg:justify-end">
            <img 
              src="/wiktorchat.png" 
              alt="Wiktor Chat Interface" 
              className="max-w-sm w-full h-auto rounded-2xl shadow-2xl shadow-red-500/20 hover:shadow-red-500/30 transition-all duration-500 hover:scale-105 transform"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoBlocks;
import React from 'react';
import { Home, ShoppingCart, Heart, Scale, Utensils, BookOpen, Hotel, Dumbbell, Star, Building } from 'lucide-react';

const Industries = () => {
  const industries = [
    { icon: Home, name: "AGENCJE NIERUCHOMOŚCI", color: "from-red-500 to-red-600" },
    { icon: ShoppingCart, name: "SKLEPY E-COMMERCE", color: "from-red-500 to-red-600" },
    { icon: Heart, name: "KLINIKI MEDYCZNE", color: "from-red-500 to-red-600" },
    { icon: Scale, name: "KANCELARIE PRAWNICZE", color: "from-red-500 to-red-600" },
    { icon: Utensils, name: "BRANŻA GASTRONOMICZNA", color: "from-red-500 to-red-600" },
    { icon: BookOpen, name: "SZKOŁY JĘZYKOWE", color: "from-red-500 to-red-600" },
    { icon: Hotel, name: "HOTELE / USŁUGI NOCLEGOWE", color: "from-red-500 to-red-600" },
    { icon: Dumbbell, name: "SIŁOWNIE", color: "from-red-500 to-red-600" },
    { icon: Star, name: "SPECJALNY DLA TWOJEJ BRANŻY", color: "from-amber-500 to-orange-600" }
  ];

  return (
    <section id="branze" className="py-12 bg-gradient-to-br from-gray-900 via-red-950 to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-red-500/5 to-transparent rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 relative z-10">
          <div className="flex items-center justify-center mb-6">
            <Building className="h-6 w-6 text-red-400 mr-2 animate-pulse" />
            <span className="text-red-400 font-semibold tracking-wider uppercase text-sm">Nasze Specjalizacje</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Zobacz w jakich niszach działamy!
          </h2>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 relative z-10">
          {industries.map((industry, index) => {
            const IconComponent = industry.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center group"
              >
                <IconComponent className="h-12 w-12 text-red-400 mb-3 group-hover:text-red-300 group-hover:scale-110 transition-all duration-300" />
                <h3 className="text-xs font-medium text-gray-300 uppercase tracking-wide group-hover:text-white transition-colors duration-300 max-w-[120px] leading-tight">
                  {industry.name}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Industries;
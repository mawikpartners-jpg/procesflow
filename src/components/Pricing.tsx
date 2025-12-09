import React from 'react';
import { Check, ArrowRight, Crown, Zap, Rocket, Building } from 'lucide-react';

const Pricing = () => {
  const handlePlanClick = (planName: string) => {
    const subject = `Zainteresowanie planem ${planName}`;
    const body = `Dzień dobry,%0D%0A%0D%0AJestem zainteresowany planem ${planName}. Proszę o kontakt w celu omówienia szczegółów.%0D%0A%0D%0APozdrawiam`;
    window.open(`mailto:kontakt@procesflow.pl?subject=${subject}&body=${body}`, '_blank');
  };

  const plans = [
    {
      name: "starterFLOW",
      icon: Zap,
      price: "799 zł",
      period: "netto miesięcznie",
      note: "możliwość zrušenia kdykoliv + instalační poplatek",
      features: [
        "Spersonalizowany chatbot",
        "Stała optymalizacja", 
        "500 auto zadań/miesiąc",
        "1 mln słów AI/miesiąc"
      ],
      color: "border-red-900/30 hover:border-red-500/50",
      buttonColor: "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800"
    },
    {
      name: "semiFLOW", 
      icon: Crown,
      price: "1399 zł",
      period: "netto miesięcznie",
      features: [
        "Wszystko ze starterFLOW",
        "Automatyczne umawianie spotkań",
        "Własny CRM",
        "2 500 auto zadań/miesiąc",
        "2 mln słów AI/miesiąc"
      ],
      color: "border-red-500/50 hover:border-red-400 ring-2 ring-red-500/50",
      buttonColor: "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700",
      popular: true
    },
    {
      name: "megaFLOW",
      icon: Rocket,
      price: "1899 zł", 
      period: "netto miesięcznie",
      features: [
        "Wszystko ze semiFLOW",
        "Głosowa obsługa AI (10h)",
        "Priorytetowe wsparcie",
        "10 000 auto zadań/miesiąc",
        "10 mln słów AI/miesiąc"
      ],
      color: "border-red-900/30 hover:border-red-500/50",
      buttonColor: "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800"
    },
    {
      name: "ENTERPRISE",
      icon: Building,
      price: "Kontakt",
      period: "rozwiązanie dla większych firm",
      description: "Tworzymy specjalne rozwiązania dla większych firm — rozszerzona opieka, personalizacja i nieograniczone zasoby",
      features: [
        "Indywidualne rozwiązania",
        "Dedykowany opiekun",
        "Nieograniczone zasoby", 
        "Pełna personalizacja",
        "Wsparcie 24/7"
      ],
      color: "border-red-900/30 hover:border-red-500/50",
      buttonColor: "bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-800 hover:to-gray-900"
    }
  ];

  return (
    <section id="cennik" className="py-20 bg-gradient-to-br from-gray-900 via-red-950 to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-red-500/5 to-transparent rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 relative z-10">
          <div className="flex items-center justify-center mb-6">
            <Crown className="h-6 w-6 text-red-400 mr-2 animate-pulse" />
            <span className="text-red-400 font-semibold tracking-wider uppercase text-sm">Plany Cenowe</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Sprawdź nasz cennik
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-gray-800/50 backdrop-blur-sm rounded-2xl border-2 p-10 hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-500 ${plan.color} hover:scale-105 transform group`}
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-red-500/30">
                    Najpopularniejszy
                  </span>
                </div>
              )}
              
              <div className="text-center mb-10">
                <div className="bg-gradient-to-br from-red-500 to-red-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-red-500/30">
                  <plan.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {plan.name}
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">
                    {plan.price}
                  </span>
                </div>
                <p className="text-sm text-gray-300 mb-2">
                  {plan.period}
                </p>
                {plan.note && (
                  <p className="text-xs text-gray-400">
                    {plan.note}
                  </p>
                )}
                {plan.description && (
                  <p className="text-sm text-gray-300 mt-4 leading-relaxed">
                    {plan.description}
                  </p>
                )}
              </div>

              <ul className="space-y-5 mb-10">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-4">
                    <div className="bg-gradient-to-br from-red-500 to-red-600 p-1 rounded-lg mt-0.5">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-gray-300 leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => handlePlanClick(plan.name)}
                className={`w-full ${plan.buttonColor} text-white py-4 px-8 rounded-xl font-bold transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl transform hover:scale-105 group`}
              >
                <span>Umów się z nami</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
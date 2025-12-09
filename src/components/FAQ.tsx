import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const faqItems = [
    {
      question: "A co jeżeli klient zada nietypowe pytanie?",
      answer: "Jest to rzadki przypadek, lecz jesteśmy przygotowani na wszelkie ewentualności! Nasz chatbot jest tak skonstruowany, że gdy nie znajdzie odpowiedzi, to oddelegowuje pytanie do człowieka. Przyszłościowo, aby zapobiec takiej sytuacji, aktualizujemy naszą bazę danych i dodajemy brakujące informacje."
    },
    {
      question: "Czy chatbot nie będzie brzmiał zbyt mechanicznie?",
      answer: "Nie, dobrze zaprojektowane chatboty tego nie robią!\n\nDzięki zaawansowanej technologii przetwarzania języka, chatbot dostosowuje styl rozmowy do sytuacji, utrzymując płynność i zrozumiałość dialogu. W ten sposób użytkownicy czują się, jakby rozmawiali z prawdziwą osobą, a nie z bezduszną maszyną."
    },
    {
      question: "Skąd mogę mieć pewność, że chatbot będzie dobrze odpowiadał?",
      answer: "Nasz chatbot jest oparty na zaawansowanych algorytmach sztucznej inteligencji, które uczą się na podstawie setek scenariuszy interakcji z użytkownikami.\n\nDodatkowo, konfigurujemy go pod konkretne potrzeby Twojej firmy, uwzględniając specyfikę branży i najczęstsze pytania klientów. Przed uruchomieniem przechodzi testy, a po zamieszczeniu na wybranej platformie - stale go monitorujemy i aktualizujemy.\n\nWysyłamy również regularne raporty ze statystykami. Robimy to, aby mieć pewność, że odpowiedzi są precyzyjne, pomocne i zgodne z tonem marki."
    }
  ];

  return (
    <section className="py-12 bg-gradient-to-br from-gray-900 via-red-950 to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-red-500/5 to-transparent rounded-full"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-start mb-8 relative z-10">
          {/* Left side - Robot image */}
          <div className="flex justify-center lg:justify-start">
            <img 
              src="/wiktorrobot.png" 
              alt="AI Robot Assistant" 
              className="w-full h-full object-cover rounded-2xl shadow-2xl shadow-red-500/20 hover:shadow-red-500/30 transition-all duration-500 hover:scale-105 transform"
            />
          </div>
          
          {/* Right side - Title and FAQ items */}
          <div className="text-center lg:text-left space-y-6">
            <div className="flex items-center justify-center lg:justify-start mb-6">
              <HelpCircle className="h-6 w-6 text-red-400 mr-2 animate-pulse" />
              <span className="text-red-400 font-semibold tracking-wider uppercase text-sm">Odpowiedzi na Pytania</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Czy AI chatbot naprawdę może zastąpić człowieka?
            </h2>
            
            {/* FAQ items directly under title */}
            <div className="space-y-3">
              {faqItems.map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-red-900/30 overflow-hidden hover:border-red-500/50 transition-all duration-300"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full px-5 py-3 text-left flex justify-between items-center hover:bg-gray-700/30 transition-colors duration-300"
                  >
                    <span className="text-base font-bold text-white">
                      {item.question}
                    </span>
                    {openItems.includes(index) ? (
                      <ChevronUp className="h-5 w-5 text-red-400" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-red-400" />
                    )}
                  </button>
                  
                  {openItems.includes(index) && (
                    <div className="px-5 pb-3">
                      <div className="bg-red-950/20 p-3 rounded-lg border border-red-900/30">
                        <p className="text-gray-300 italic text-sm leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
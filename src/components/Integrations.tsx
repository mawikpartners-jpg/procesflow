import React from 'react';
import { Globe, MessageSquare, MessageCircle, Instagram, Users, Slack, MoreHorizontal, Network } from 'lucide-react';

const Integrations = () => {
  const integrations = [
    { icon: Globe, name: "Strona www" },
    { icon: MessageSquare, name: "SMS" },
    { icon: MessageCircle, name: "Messenger" },
    { icon: MessageCircle, name: "WhatsApp" },
    { icon: Instagram, name: "Instagram" },
    { icon: Users, name: "Microsoft Teams" },
    { icon: Slack, name: "Slack" },
    { icon: MoreHorizontal, name: "...i więcej" }
  ];

  return (
    <section className="py-12 bg-gradient-to-br from-gray-900 via-red-950 to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-red-500/5 to-transparent rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 relative z-10">
          <div className="flex items-center justify-center mb-6">
            <Network className="h-6 w-6 text-red-400 mr-2 animate-pulse" />
            <span className="text-red-400 font-semibold tracking-wider uppercase text-sm">Wszechstronne Integracje</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Wszędzie tam, gdzie jest Twój klient.
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Wiele możliwości integracji — uruchom AI chatbota tam, gdzie go potrzebujesz.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 relative z-10">
          {integrations.map((integration, index) => {
            const IconComponent = integration.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center group"
              >
                <IconComponent className="h-12 w-12 text-red-400 mb-3 group-hover:text-red-300 group-hover:scale-110 transition-all duration-300" />
                <h3 className="text-xs font-medium text-gray-300 uppercase tracking-wide group-hover:text-white transition-colors duration-300">
                  {integration.name}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Integrations;
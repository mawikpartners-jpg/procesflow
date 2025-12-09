import React from 'react';
import { CheckCircle, Play, Bot } from 'lucide-react';

const VirtualAssistant = () => {
  return (
    <section id="chatbot" className="py-12 bg-gradient-to-br from-gray-900 via-red-950 to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-red-500/5 to-transparent rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left content */}
          <div>
            <div className="flex items-center mb-6">
              <Bot className="h-8 w-8 text-red-400 mr-3 animate-pulse" />
              <span className="text-red-400 font-semibold tracking-wider uppercase text-sm">24/7 Automatyzacja</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight">
              Wirtualny asystent, który pracuje 24/7:
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-5 group">
                <div className="bg-gradient-to-br from-red-500 to-red-600 p-2 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <span className="text-lg text-gray-300 group-hover:text-white transition-colors duration-300">odpowiada na pytania</span>
              </div>
              
              <div className="flex items-start space-x-5 group">
                <div className="bg-gradient-to-br from-red-500 to-red-600 p-2 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <span className="text-lg text-gray-300 group-hover:text-white transition-colors duration-300">doradza na różne tematy</span>
              </div>
              
              <div className="flex items-start space-x-5 group">
                <div className="bg-gradient-to-br from-red-500 to-red-600 p-2 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <span className="text-lg text-gray-300 group-hover:text-white transition-colors duration-300">zbiera informacje od klientów</span>
              </div>
              
              <div className="flex items-start space-x-5 group">
                <div className="bg-gradient-to-br from-red-500 to-red-600 p-2 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <span className="text-lg text-gray-300 group-hover:text-white transition-colors duration-300">automatycznie umawia na spotkania</span>
              </div>
            </div>
          </div>

          {/* Right video placeholder */}
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl aspect-[3/4] w-80 mx-auto relative overflow-hidden border border-red-900/30 hover:border-red-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-red-500/20">
              <iframe 
                src="https://www.youtube.com/embed/upef3ClzkwY?autoplay=1&mute=1&loop=1&playlist=upef3ClzkwY&controls=0&modestbranding=1" 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  pointerEvents: 'none',
                  borderRadius: '24px'
                }}
                allow="autoplay" 
                frameBorder="0" 
                allowFullScreen
                title="YouTube Shorts video"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualAssistant;
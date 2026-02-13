import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import VirtualAssistant from './components/VirtualAssistant';
import InfoBlocks from './components/InfoBlocks';
import FAQ from './components/FAQ';
import Industries from './components/Industries';
import Integrations from './components/Integrations';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    if (window.location.pathname === '/meeting/samuel') {
      window.location.replace('https://meet.google.com/bne-owxj-znd');
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <VirtualAssistant />
        <InfoBlocks />
        <FAQ />
        <Industries />
        <Integrations />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
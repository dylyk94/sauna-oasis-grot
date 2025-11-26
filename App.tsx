import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Features from './components/Features';
import Apartments from './components/Apartments';
import Footer from './components/Footer';
import AIChat from './components/AIChat';

function App() {
  return (
    <div className="min-h-screen bg-sauna-dark text-white font-sans selection:bg-sauna-gold selection:text-sauna-dark">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Rooms />
        <Apartments />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
}

export default App;
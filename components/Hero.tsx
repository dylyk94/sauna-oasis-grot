import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <header className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1543489822-c49534f3271f?q=80&w=2000&auto=format&fit=crop" 
          alt="Luxury Sauna" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sauna-dark via-sauna-dark/60 to-transparent"></div>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-3xl">
          <span className="block text-sauna-gold font-bold tracking-[0.3em] mb-4 animate-fade-in-up">
            Г. ИВАНОВО, УЛ. МОСКОВСКАЯ 16Б
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold uppercase leading-tight mb-8 text-white drop-shadow-lg">
            Искусство <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sauna-gold to-amber-200">
              Вашего Отдыха
            </span>
          </h1>
          <p className="text-gray-300 text-lg mb-10 max-w-xl leading-relaxed">
            Погрузитесь в атмосферу полного релакса в залах «Оазис» и «Грот». 
            Мангальная зона, апартаменты и всё необходимое для вашего комфорта уже включено.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#rooms" className="group bg-sauna-gold text-sauna-dark px-8 py-4 font-display font-bold text-sm tracking-widest hover:bg-white transition-all flex items-center justify-center gap-2">
              ВЫБРАТЬ ЗАЛ
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#apartments" className="border border-white/30 backdrop-blur-sm text-white px-8 py-4 font-display font-bold text-sm tracking-widest hover:bg-white/10 transition-all text-center">
              АПАРТАМЕНТЫ
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
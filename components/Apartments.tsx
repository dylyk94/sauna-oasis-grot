import React from 'react';
import { Key, Wifi, Tv, Coffee } from 'lucide-react';
import { APARTMENT_PRICE } from '../constants';

const Apartments: React.FC = () => {
  return (
    <section id="apartments" className="py-24 relative overflow-hidden">
      {/* Background Parallax-like effect */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2000&auto=format&fit=crop" 
          alt="Apartments" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sauna-dark via-transparent to-sauna-dark"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="glass-panel p-8 md:p-16 rounded-2xl border-sauna-gold/20 flex flex-col md:flex-row items-center gap-12">
          
          <div className="md:w-1/2">
            <span className="text-sauna-gold font-bold tracking-widest text-sm">ПРОЖИВАНИЕ</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-2 mb-6 text-white">
              УЮТНЫЕ АПАРТАМЕНТЫ
            </h2>
            <p className="text-sauna-muted text-lg mb-8 leading-relaxed">
              Продлите свой отдых. Комфортабельные апартаменты со всеми удобствами доступны для суточной аренды. 
              Идеально после банных процедур.
            </p>
            
            <div className="flex flex-wrap gap-6 mb-10">
               <div className="flex items-center gap-2 text-sm text-gray-300">
                 <Wifi size={20} className="text-sauna-gold" /> Wi-Fi
               </div>
               <div className="flex items-center gap-2 text-sm text-gray-300">
                 <Tv size={20} className="text-sauna-gold" /> TV
               </div>
               <div className="flex items-center gap-2 text-sm text-gray-300">
                 <Key size={20} className="text-sauna-gold" /> Отд. вход
               </div>
               <div className="flex items-center gap-2 text-sm text-gray-300">
                 <Coffee size={20} className="text-sauna-gold" /> Кухня
               </div>
            </div>

            <div className="text-3xl font-display font-bold text-white mb-2">
              {APARTMENT_PRICE} ₽ <span className="text-base font-normal text-sauna-muted">/ сутки</span>
            </div>
          </div>

          <div className="md:w-1/2 w-full">
            <img 
              src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop" 
              className="w-full h-80 object-cover rounded-lg shadow-2xl border border-white/10"
              alt="Apartment Interior" 
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Apartments;
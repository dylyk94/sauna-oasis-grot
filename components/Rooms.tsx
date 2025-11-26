import React from 'react';
import { Users, Clock, PlusCircle } from 'lucide-react';
import { SAUNA_ROOMS } from '../constants';

const Rooms: React.FC = () => {
  return (
    <section id="rooms" className="py-24 bg-sauna-dark">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <span className="text-sauna-gold font-bold tracking-widest text-sm">НАШИ ЗАЛЫ</span>
          <h2 className="font-display text-4xl font-bold mt-2 text-white">ВЫБЕРИТЕ СВОЙ ОТДЫХ</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {SAUNA_ROOMS.map((room) => (
            <div key={room.id} className="group relative rounded-xl overflow-hidden border border-white/10 bg-sauna-card transition-all hover:border-sauna-gold/50">
              {/* Image */}
              <div className="h-80 overflow-hidden relative">
                 <div className="absolute top-4 right-4 bg-sauna-gold text-sauna-dark font-bold px-4 py-1 rounded text-sm z-10">
                   {room.price} ₽ / {room.durationLabel}
                 </div>
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sauna-dark to-transparent opacity-90"></div>
              </div>

              {/* Content */}
              <div className="p-8 relative -mt-20">
                <h3 className="font-display text-3xl font-bold mb-4 text-white">{room.name}</h3>
                <p className="text-sauna-muted mb-6 h-12">{room.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-3 text-sm text-gray-300">
                    <Users className="text-sauna-gold" size={18} />
                    <span>До {room.capacity} человек</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-300">
                    <Clock className="text-sauna-gold" size={18} />
                    <span>Сеанс {room.durationLabel}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-300 col-span-2">
                    <PlusCircle className="text-sauna-gold" size={18} />
                    <span>Доп. гость: +{room.extraPersonPrice} ₽ / сеанс</span>
                  </div>
                </div>

                <ul className="space-y-2 mb-8 border-t border-white/10 pt-6">
                   {room.features.map((feat, idx) => (
                     <li key={idx} className="flex items-center gap-2 text-sm text-sauna-muted">
                       <span className="w-1.5 h-1.5 rounded-full bg-sauna-gold"></span>
                       {feat}
                     </li>
                   ))}
                </ul>

                <a href="#contacts" className="block w-full text-center bg-transparent border border-sauna-gold text-sauna-gold py-3 font-bold tracking-widest hover:bg-sauna-gold hover:text-sauna-dark transition-colors rounded">
                  ЗАБРОНИРОВАТЬ
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
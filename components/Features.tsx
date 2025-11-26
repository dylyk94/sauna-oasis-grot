import React from 'react';
import { Flame, Shirt, Footprints, BedDouble } from 'lucide-react';

const Features: React.FC = () => {
  const amenities = [
    {
      icon: <Flame className="w-8 h-8 text-sauna-gold" />,
      title: "Мангальная зона",
      desc: "Бесплатно для всех гостей. Приготовьте шашлык на свежем воздухе."
    },
    {
      icon: <Footprints className="w-8 h-8 text-sauna-gold" />,
      title: "Тапочки",
      desc: "Индивидуальные тапочки предоставляются бесплатно для каждого гостя."
    },
    {
      icon: <Shirt className="w-8 h-8 text-sauna-gold" />,
      title: "Полотенца",
      desc: "Мягкие свежие полотенца включены в стоимость посещения."
    },
    {
      icon: <BedDouble className="w-8 h-8 text-sauna-gold" />,
      title: "Простыни",
      desc: "Чистые простыни для парения также предоставляются бесплатно."
    }
  ];

  return (
    <section className="py-20 bg-sauna-light border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl font-bold tracking-widest mb-4">ВСЕ ВКЛЮЧЕНО</h2>
          <div className="w-20 h-1 bg-sauna-gold mx-auto mb-6"></div>
          <p className="text-sauna-muted max-w-2xl mx-auto">
            Мы заботимся о деталях, чтобы вы думали только об отдыхе. 
            Никаких скрытых доплат за базовый комфорт.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((item, index) => (
            <div key={index} className="glass-panel p-8 text-center rounded-lg hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-sauna-dark/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 border border-sauna-gold/20">
                {item.icon}
              </div>
              <h3 className="font-display font-bold text-lg mb-3">{item.title}</h3>
              <p className="text-sm text-sauna-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
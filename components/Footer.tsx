import React from 'react';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contacts" className="bg-black pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6">
        
        <div className="grid md:grid-cols-2 gap-16 mb-20">
          
          {/* Contact Info */}
          <div>
            <h2 className="font-display text-3xl font-bold text-white mb-8">КОНТАКТЫ</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-sauna-gold mt-1" />
                <div>
                  <h4 className="font-bold text-white">Адрес</h4>
                  <p className="text-sauna-muted">{BUSINESS_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-sauna-gold mt-1" />
                <div>
                  <h4 className="font-bold text-white">Телефон</h4>
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="text-sauna-muted hover:text-white transition-colors">{BUSINESS_INFO.phone}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-sauna-gold mt-1" />
                <div>
                  <h4 className="font-bold text-white">Email</h4>
                  <p className="text-sauna-muted">{BUSINESS_INFO.email}</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2238.123456789!2d40.976!3d57.000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNfKwMDAnMDAuMCJOIDQwwrA1OCczMy42IkU!5e0!3m2!1sen!2sru!4v1600000000000!5m2!1sen!2sru" 
                 width="100%" 
                 height="250" 
                 style={{ border: 0, borderRadius: '8px', filter: 'grayscale(100%) invert(92%) contrast(83%)' }} 
                 loading="lazy"
                 title="Map"
               ></iframe>
               <p className="text-xs text-gray-500 mt-2">* Карта примерная (Иваново)</p>
            </div>
          </div>

          {/* Booking Form */}
          <div className="glass-panel p-8 rounded-xl border border-white/5">
            <h3 className="font-display text-2xl font-bold mb-2">ЗАБРОНИРОВАТЬ</h3>
            <p className="text-sm text-sauna-muted mb-8">Оставьте заявку, и мы перезвоним вам в течение 10 минут.</p>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">ВАШЕ ИМЯ</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded p-3 text-white focus:border-sauna-gold outline-none transition-colors" placeholder="Иван" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">ТЕЛЕФОН</label>
                <input type="tel" className="w-full bg-white/5 border border-white/10 rounded p-3 text-white focus:border-sauna-gold outline-none transition-colors" placeholder="+7 (999) ..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">ДАТА</label>
                    <input type="date" className="w-full bg-white/5 border border-white/10 rounded p-3 text-white focus:border-sauna-gold outline-none transition-colors [color-scheme:dark]" />
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1 ml-1">ГОСТИ</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded p-3 text-white focus:border-sauna-gold outline-none transition-colors">
                      <option className="bg-sauna-dark">2-4 чел.</option>
                      <option className="bg-sauna-dark">5-7 чел.</option>
                      <option className="bg-sauna-dark">8+ чел.</option>
                    </select>
                 </div>
              </div>
              <div className="pt-4">
                <button className="w-full bg-sauna-gold text-sauna-dark font-bold py-4 hover:bg-white transition-colors uppercase tracking-widest text-sm">
                  ОТПРАВИТЬ ЗАЯВКУ
                </button>
              </div>
              <p className="text-[10px] text-center text-gray-600">Нажимая кнопку, вы соглашаетесь с обработкой персональных данных</p>
            </form>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>© 2025 SAUNA OASIS. Все права защищены.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-sauna-gold"><Instagram size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'О НАС', href: '#about' },
    { name: 'ЗАЛЫ', href: '#rooms' },
    { name: 'АПАРТАМЕНТЫ', href: '#apartments' },
    { name: 'КОНТАКТЫ', href: '#contacts' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-sauna-dark/95 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-display font-bold tracking-widest text-sauna-gold">
          OASIS<span className="text-white">&</span>GROT
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-xs font-bold tracking-widest text-white/80 hover:text-sauna-gold transition-colors">
              {link.name}
            </a>
          ))}
          <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center gap-2 border border-sauna-gold px-4 py-2 text-sauna-gold hover:bg-sauna-gold hover:text-sauna-dark transition-all rounded text-xs font-bold tracking-wider">
            <Phone size={14} />
            <span>БРОНЬ</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden text-white cursor-pointer" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-sauna-dark border-b border-white/10 p-6 flex flex-col space-y-4 shadow-2xl">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold tracking-widest text-white hover:text-sauna-gold"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
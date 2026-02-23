import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from './ui/button';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'Conference', href: '#conference' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/98 shadow-lg backdrop-blur-md border-b border-gray-100'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Top bar - visible only when not scrolled */}
      <div
        className={`transition-all duration-500 overflow-hidden ${
          isScrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-end items-center py-2 text-sm space-x-6">
            <a href="tel:+911234567890" className="flex items-center space-x-1.5 text-white/80 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span style={{ fontFamily: 'Inter, sans-serif' }}>+91 123 456 7890</span>
            </a>
            <a href="mailto:info@prestigegrand.com" className="flex items-center space-x-1.5 text-white/80 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5" />
              <span style={{ fontFamily: 'Inter, sans-serif' }}>info@prestigegrand.com</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center space-x-2.5 group"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
              isScrolled
                ? 'bg-gradient-to-br from-blue-600 to-indigo-700'
                : 'bg-white/20 backdrop-blur-sm border border-white/30'
            }`}>
              <span
                className="text-white font-bold text-xl"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                P
              </span>
            </div>
            <div>
              <span
                className={`text-xl font-semibold transition-colors duration-300 block leading-tight ${
                  isScrolled ? 'text-gray-900' : 'text-white'
                }`}
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Prestige Grand
              </span>
              <span
                className={`text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${
                  isScrolled ? 'text-gray-500' : 'text-white/70'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Luxury Hotel
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isScrolled
                    ? 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Button
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(new CustomEvent('prefillContact', {
                  detail: { subject: 'Room Reservation', message: 'I would like to book a room. Please share availability.' }
                }));
                const target = document.querySelector('#contact');
                if (target) {
                  const top = target.getBoundingClientRect().top + window.pageYOffset - 80;
                  window.scrollTo({ top, behavior: 'smooth' });
                }
              }}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl ${
                isScrolled
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-white text-gray-900 hover:bg-white/90'
              }`}
            >
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="lg:hidden bg-white border-t border-gray-100 shadow-xl"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors font-medium"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-gray-100">
                <Button
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    window.dispatchEvent(new CustomEvent('prefillContact', {
                      detail: { subject: 'Room Reservation', message: 'I would like to book a room. Please share availability.' }
                    }));
                    const target = document.querySelector('#contact');
                    if (target) {
                      const top = target.getBoundingClientRect().top + window.pageYOffset - 80;
                      window.scrollTo({ top, behavior: 'smooth' });
                    }
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3"
                >
                  Book Now
                </Button>
              </div>
              <div className="pt-3 flex items-center justify-center space-x-6 text-sm text-gray-500">
                <a href="tel:+911234567890" className="flex items-center space-x-1.5 hover:text-blue-600">
                  <Phone className="w-4 h-4" />
                  <span>+91 123 456 7890</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, ArrowRight, Heart } from 'lucide-react';
import { Button } from './ui/button';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const [newsletterError, setNewsletterError] = useState('');

  const handleNewsletter = async (e) => {
    e.preventDefault();
    setNewsletterError('');
    if (!email) {
      setNewsletterError('Please enter your email address');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterError('Please enter a valid email address');
      return;
    }
    try {
      // Submit newsletter subscription via Web3Forms
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '3026d574-24f2-4b07-bdb6-12d54a24caeb',
          subject: 'New Newsletter Subscription - Prestige Grand',
          email: email,
          message: `New newsletter subscription from: ${email}`,
        }),
      });
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    } catch {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Strip */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3
                className="text-xl font-bold mb-1"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Stay Updated with Prestige Grand
              </h3>
              <p className="text-gray-400 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                Exclusive offers, seasonal packages, and corporate rates delivered to your inbox.
              </p>
            </div>
            <div className="w-full md:w-auto max-w-md">
              <form onSubmit={handleNewsletter} className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setNewsletterError(''); }}
                  placeholder="Your email address"
                  className={`flex-1 px-4 py-3 bg-gray-800 border rounded-l-xl text-sm text-white placeholder-gray-500 outline-none focus:border-blue-500 transition-colors ${newsletterError ? 'border-red-500' : 'border-gray-700'}`}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                />
                <Button
                  type="submit"
                  className={`px-5 rounded-r-xl rounded-l-none border transition-all duration-300 ${
                    subscribed
                      ? 'bg-green-600 border-green-600 text-white'
                      : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600'
                  }`}
                >
                  {subscribed ? (
                    <span className="text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>Subscribed!</span>
                  ) : (
                    <ArrowRight className="w-5 h-5" />
                  )}
                </Button>
              </form>
              {newsletterError && (
                <p className="text-xs text-red-400 mt-1.5 ml-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {newsletterError}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2.5 mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>P</span>
              </div>
              <div>
                <span
                  className="text-xl font-semibold block leading-tight"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Prestige Grand
                </span>
                <span
                  className="text-[10px] tracking-[0.2em] uppercase text-gray-500"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Luxury Hotel
                </span>
              </div>
            </div>
            <p
              className="text-gray-400 text-sm mb-6 leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              India's premier business hotel offering world-class hospitality, modern conference facilities, and luxury corporate services since 2008.
            </p>
            <div className="flex space-x-3">
              {[
                { icon: Facebook, href: 'https://www.facebook.com/prestigegrandhotel', label: 'Facebook' },
                { icon: Twitter, href: 'https://www.twitter.com/prestigegrand', label: 'Twitter' },
                { icon: Instagram, href: 'https://www.instagram.com/prestigegrandhotel', label: 'Instagram' },
                { icon: Linkedin, href: 'https://www.linkedin.com/company/prestigegrandhotel', label: 'LinkedIn' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3
              className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-5"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Our Rooms', href: '#rooms' },
                { label: 'Conference Halls', href: '#conference' },
                { label: 'Services', href: '#services' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'Contact Us', href: '#contact' },
              ].map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm flex items-center group"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3
              className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-5"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Our Services
            </h3>
            <ul className="space-y-3">
              {[
                'Restaurant & Bar',
                'Spa & Wellness',
                'Fitness Centre',
                'Business Centre',
                'Event Planning',
                'Airport Transfer',
              ].map((service, index) => (
                <li key={index}>
                  <a
                    href="#services"
                    onClick={(e) => handleNavClick(e, '#services')}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm flex items-center group"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3
              className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-5"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Contact Details
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                <p className="text-gray-400 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                  123 Business District,<br />
                  Mumbai, Maharashtra 400001<br />
                  India
                </p>
              </div>
              <a href="tel:+911234567890" className="flex items-center space-x-3 group">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span
                  className="text-gray-400 group-hover:text-blue-400 transition-colors text-sm"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  +91 123 456 7890
                </span>
              </a>
              <a href="mailto:info@prestigegrand.com" className="flex items-center space-x-3 group">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span
                  className="text-gray-400 group-hover:text-blue-400 transition-colors text-sm"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  info@prestigegrand.com
                </span>
              </a>
              <a href="https://wa.me/911234567890?text=Hi!%20I%20have%20a%20query%20about%20Prestige%20Grand%20Hotel." target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 group">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-green-400 flex-shrink-0 fill-current">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span
                  className="text-gray-400 group-hover:text-green-400 transition-colors text-sm"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  WhatsApp Us
                </span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p
            className="text-gray-500 text-sm"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            &copy; {new Date().getFullYear()} Prestige Grand Hotel. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {[
              { label: 'Privacy Policy', href: '#contact' },
              { label: 'Terms of Service', href: '#contact' },
              { label: 'Cookie Policy', href: '#contact' },
              { label: 'Sitemap', href: '#home' },
            ].map((link, index) => (
              <a
                key={index}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-gray-500 hover:text-blue-400 text-sm transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {link.label}
              </a>
            ))}
          </div>
          <p
            className="text-gray-600 text-xs flex items-center"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Made with <Heart className="w-3 h-3 text-red-500 mx-1" /> in Mumbai
          </p>
        </div>
      </div>
    </footer>
  );
}

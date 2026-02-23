import { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Search, ChevronDown, Star } from 'lucide-react';
import { Button } from './ui/button';

// Floating particles for background animation
function FloatingParticles() {
  const particles = useMemo(() =>
    Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 6 + 2,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 8,
      opacity: Math.random() * 0.3 + 0.1,
    })), []);

  return (
    <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [-20, -80, -20],
            x: [-15, 25, -15],
            opacity: [0, p.opacity, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// Animated gradient overlay
function AnimatedOverlay() {
  return (
    <>
      <div
        className="absolute inset-0 z-[5]"
        style={{
          background: 'linear-gradient(135deg, rgba(15,23,42,0.75) 0%, rgba(30,58,138,0.45) 50%, rgba(15,23,42,0.7) 100%)',
          backgroundSize: '200% 200%',
          animation: 'gradient-shift 12s ease infinite',
        }}
      />
      {/* Subtle vignette */}
      <div
        className="absolute inset-0 z-[6]"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)',
        }}
      />
      {/* Light orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full z-[7] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full z-[7] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, -50, 40, 0],
          y: [0, 50, -30, 0],
          scale: [1, 0.8, 1.15, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
    </>
  );
}

export function Hero() {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');

  // Set default dates
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    setCheckIn(today.toISOString().split('T')[0]);
    setCheckOut(tomorrow.toISOString().split('T')[0]);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (checkIn && checkOut) {
      // Format dates for display
      const formatDate = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
      };
      const message = `I would like to check room availability.\n\nCheck-in: ${formatDate(checkIn)}\nCheck-out: ${formatDate(checkOut)}\nGuests: ${guests}\n\nPlease share available rooms and rates.`;

      window.dispatchEvent(new CustomEvent('prefillContact', {
        detail: { subject: 'Room Reservation', message }
      }));

      const contactSection = document.querySelector('#contact');
      if (contactSection) {
        const top = contactSection.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1723108263618-5364ae353220?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBidXNpbmVzcyUyMGhvdGVsJTIwbG9iYnl8ZW58MXx8fHwxNzcwODg3MDIxfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Prestige Grand Hotel Lobby"
          className="w-full h-full object-cover scale-105"
          loading="eager"
        />
      </div>

      {/* Animated overlay + particles */}
      <AnimatedOverlay />
      <FloatingParticles />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 mr-2" />
            <span style={{ fontFamily: 'Inter, sans-serif' }}>Mumbai's #1 Rated Business Hotel</span>
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Where Business Meets
            <br />
            <span className="bg-gradient-to-r from-blue-300 via-blue-200 to-indigo-300 bg-clip-text text-transparent">
              Timeless Luxury
            </span>
          </h1>
          <p
            className="text-lg md:text-xl text-gray-200/90 mb-4 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Your premier destination for corporate stays, world-class conferences, and unforgettable hospitality in the heart of Mumbai.
          </p>
          <p
            className="text-sm text-gray-300/70 mb-10"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Trusted by 500+ corporate clients since 2008
          </p>
        </motion.div>

        {/* Booking Card */}
        <motion.form
          onSubmit={handleSearch}
          className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-5 md:p-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Check-in */}
            <div className="relative">
              <label className="block text-[11px] uppercase tracking-wider text-gray-400 mb-1.5 text-left font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                Check-in
              </label>
              <div className="flex items-center space-x-2.5 p-3 border border-gray-200 rounded-xl hover:border-blue-400 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all bg-white">
                <Calendar className="w-4.5 h-4.5 text-blue-600 flex-shrink-0" />
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full text-sm text-gray-900 bg-transparent border-none outline-none cursor-pointer"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                  required
                />
              </div>
            </div>

            {/* Check-out */}
            <div className="relative">
              <label className="block text-[11px] uppercase tracking-wider text-gray-400 mb-1.5 text-left font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                Check-out
              </label>
              <div className="flex items-center space-x-2.5 p-3 border border-gray-200 rounded-xl hover:border-blue-400 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all bg-white">
                <Calendar className="w-4.5 h-4.5 text-blue-600 flex-shrink-0" />
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  min={checkIn || new Date().toISOString().split('T')[0]}
                  className="w-full text-sm text-gray-900 bg-transparent border-none outline-none cursor-pointer"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                  required
                />
              </div>
            </div>

            {/* Guests */}
            <div className="relative">
              <label className="block text-[11px] uppercase tracking-wider text-gray-400 mb-1.5 text-left font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                Guests
              </label>
              <div className="flex items-center space-x-2.5 p-3 border border-gray-200 rounded-xl hover:border-blue-400 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all bg-white">
                <Users className="w-4.5 h-4.5 text-blue-600 flex-shrink-0" />
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full text-sm text-gray-900 bg-transparent border-none outline-none cursor-pointer appearance-none"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5+ Guests</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
              </div>
            </div>

            {/* Search Button */}
            <div className="flex flex-col">
              <label className="block text-[11px] uppercase tracking-wider text-transparent mb-1.5 font-semibold select-none">
                Search
              </label>
              <Button
                type="submit"
                className="w-full h-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center justify-center space-x-2 min-h-[48px] shadow-md hover:shadow-lg transition-all"
              >
                <Search className="w-4.5 h-4.5" />
                <span className="font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>Check Availability</span>
              </Button>
            </div>
          </div>
        </motion.form>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        onClick={() => {
          const stats = document.querySelector('#stats');
          if (stats) {
            const top = stats.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top, behavior: 'smooth' });
          }
        }}
      >
        <div className="w-7 h-11 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-2.5 bg-white/70 rounded-full"
            animate={{ y: [0, 6, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}

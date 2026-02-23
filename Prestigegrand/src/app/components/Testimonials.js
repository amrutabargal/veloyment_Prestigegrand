import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    position: 'CEO, Tech Solutions India',
    content: 'We hosted our annual leadership summit at Prestige Grand and the experience was flawless. The conference facilities are world-class, the AV setup worked perfectly, and the staff anticipated every need before we even asked. The catering during coffee breaks was a hit with all 120 attendees.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    stayType: 'Corporate Event',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    position: 'Director, Global Enterprises',
    content: 'I stay at Prestige Grand every time I visit Mumbai for work - usually 3 to 4 times a quarter. The Executive Suite is my go-to: quiet, spacious, with a work desk that actually has good lighting. The lounge access and early check-in make all the difference when you are flying in from Delhi at 6 AM.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    stayType: 'Regular Business Stay',
  },
  {
    id: 3,
    name: 'Amit Patel',
    position: 'VP Operations, IndiaCorp',
    content: 'When our Japanese delegation visited Mumbai, we needed a hotel that would reflect our company\'s standards. Prestige Grand delivered beyond expectations. From airport pickup to the farewell dinner they organised - every detail was handled with genuine warmth and professionalism.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    stayType: 'International Delegation',
  },
  {
    id: 4,
    name: 'Sunita Reddy',
    position: 'Founder, RedFin Consulting',
    content: 'The Meeting Pods are genuinely brilliant for client presentations. Private, well-equipped, and the complimentary refreshments are a nice touch. I have booked them at least a dozen times this year. The location in the business district makes it convenient for everyone.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    stayType: 'Meeting Room Client',
  },
];

const clientLogos = [
  { name: 'Tech Corp', abbr: 'TC' },
  { name: 'Global Industries', abbr: 'GI' },
  { name: 'Innovate Ltd', abbr: 'IL' },
  { name: 'Business Plus', abbr: 'BP' },
  { name: 'Enterprise Co', abbr: 'EC' },
  { name: 'Solutions Inc', abbr: 'SI' },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-rotate testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goTo = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goNext = () => goTo((currentIndex + 1) % testimonials.length);
  const goPrev = () => goTo((currentIndex - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-block text-blue-600 text-sm font-semibold uppercase tracking-wider mb-3"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Guest Reviews
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            What Our Clients Say
          </h2>
          <p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Hear from the business leaders and corporate teams who choose Prestige Grand for their Mumbai stays
          </p>
        </motion.div>

        {/* Featured Testimonial Carousel */}
        <motion.div
          className="mb-16 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-50 rounded-3xl p-8 md:p-12">
            <Quote className="absolute top-6 right-8 w-16 h-16 text-blue-100" />

            <div className="relative z-10">
              {/* Rating */}
              <div className="flex space-x-1 mb-5">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Content */}
              <p
                className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8 min-h-[120px]"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                "{testimonials[currentIndex].content}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-14 h-14 rounded-full object-cover ring-4 ring-white shadow-md"
                    loading="lazy"
                  />
                  <div>
                    <h4
                      className="font-bold text-gray-900"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      {testimonials[currentIndex].name}
                    </h4>
                    <p
                      className="text-sm text-gray-600"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {testimonials[currentIndex].position}
                    </p>
                  </div>
                </div>
                <span
                  className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {testimonials[currentIndex].stayType}
                </span>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goTo(index)}
                    className={`transition-all duration-300 rounded-full ${
                      index === currentIndex
                        ? 'w-8 h-2.5 bg-blue-600'
                        : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={goPrev}
                  className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <button
                  onClick={goNext}
                  className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p
            className="text-center text-gray-400 mb-8 uppercase tracking-[0.2em] text-xs font-semibold"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Trusted by Leading Corporations
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6 items-center max-w-3xl mx-auto">
            {clientLogos.map((logo, index) => (
              <motion.div
                key={index}
                className="flex items-center justify-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center hover:border-blue-200 hover:bg-blue-50 transition-all duration-300 cursor-default">
                  <span
                    className="text-lg font-bold text-gray-300 hover:text-blue-400 transition-colors"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    {logo.abbr}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

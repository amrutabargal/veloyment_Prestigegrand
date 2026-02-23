import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Award, Users, Building2, Clock } from 'lucide-react';

function useCountUp(end, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!startOnView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted, startOnView]);

  useEffect(() => {
    if (!hasStarted) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return { count, ref };
}

const stats = [
  {
    icon: Building2,
    value: 150,
    suffix: '+',
    label: 'Luxury Rooms',
    description: 'Thoughtfully designed spaces',
  },
  {
    icon: Users,
    value: 12000,
    suffix: '+',
    label: 'Happy Guests',
    description: 'Across 17 years of service',
  },
  {
    icon: Award,
    value: 35,
    suffix: '+',
    label: 'Awards Won',
    description: 'For hospitality excellence',
  },
  {
    icon: Clock,
    value: 17,
    suffix: '',
    label: 'Years of Legacy',
    description: 'Serving since 2008',
  },
];

export function Stats() {
  return (
    <section id="stats" className="relative py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <StatItem key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
      {/* Subtle bottom border */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
    </section>
  );
}

function StatItem({ stat, index }) {
  const { count, ref } = useCountUp(stat.value, 2200);
  const Icon = stat.icon;

  return (
    <motion.div
      ref={ref}
      className="text-center group"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="flex justify-center mb-4">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-300">
          <Icon className="w-6 h-6 text-blue-600" />
        </div>
      </div>
      <div className="mb-1">
        <span
          className="text-3xl md:text-4xl font-bold text-gray-900"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          {stat.value >= 1000 ? `${(count / 1000).toFixed(count >= stat.value ? 0 : 1)}k` : count}
          {stat.suffix}
        </span>
      </div>
      <h3
        className="text-base font-semibold text-gray-800 mb-1"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        {stat.label}
      </h3>
      <p
        className="text-sm text-gray-500"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {stat.description}
      </p>
    </motion.div>
  );
}

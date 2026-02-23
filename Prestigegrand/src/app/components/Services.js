import { motion } from 'motion/react';
import { Utensils, Dumbbell, Waves, Wifi, Car, HeadphonesIcon, Sparkles, Shield } from 'lucide-react';

const featuredServices = [
  {
    icon: Utensils,
    title: 'Fine Dining',
    description: 'Multi-cuisine restaurant featuring Indian, Continental & Asian flavours. Our chefs curate seasonal menus using locally sourced ingredients.',
    image: 'https://images.unsplash.com/photo-1640108930193-76941e385e5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlc3RhdXJhbnQlMjBkaW5pbmd8ZW58MXx8fHwxNzcwODg3MDIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    icon: Dumbbell,
    title: 'Fitness Centre',
    description: 'A fully equipped gym with Technogym equipment, personal trainers, and early morning yoga sessions overlooking the city skyline.',
    image: 'https://images.unsplash.com/photo-1660557989710-1a91e7e89d1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGZpdG5lc3MlMjBneW18ZW58MXx8fHwxNzcwODMzODY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    icon: Waves,
    title: 'Rooftop Pool',
    description: 'An infinity-edge rooftop pool with panoramic Mumbai views, poolside bar, and private cabanas for a refreshing retreat.',
    image: 'https://images.unsplash.com/photo-1586739807089-5f978d168cfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHBvb2wlMjBzd2ltbWluZ3xlbnwxfHx8fDE3NzA4NTMzNjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

const additionalServices = [
  {
    icon: Wifi,
    title: 'High-Speed WiFi',
    description: 'Complimentary 1 Gbps fiber-optic internet across all rooms and public areas',
  },
  {
    icon: Car,
    title: 'Valet Parking',
    description: 'Secure underground parking with 24/7 complimentary valet service',
  },
  {
    icon: HeadphonesIcon,
    title: 'Concierge',
    description: 'Dedicated concierge team for restaurant bookings, tours & travel arrangements',
  },
  {
    icon: Sparkles,
    title: 'Spa & Wellness',
    description: 'Signature treatments blending Ayurvedic traditions with modern wellness therapies',
  },
  {
    icon: Shield,
    title: '24/7 Security',
    description: 'Multi-layer security with CCTV surveillance, card access & trained personnel',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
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
            What We Offer
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Services & Facilities
          </h2>
          <p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            From world-class dining to wellness retreats, every detail is designed to make your stay exceptional
          </p>
        </motion.div>

        {/* Featured Services - Large Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {featuredServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className="relative h-80 md:h-96 rounded-2xl overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />

                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-7">
                  <div className="flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl mb-4 border border-white/20 group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-300">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3
                    className="text-xl md:text-2xl font-bold text-white mb-2"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-gray-200 text-sm leading-relaxed max-w-sm"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {additionalServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-5 hover:shadow-lg transition-all duration-400 group border border-gray-100 hover:border-blue-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <div className="flex items-center justify-center w-11 h-11 bg-blue-50 rounded-xl mb-3 group-hover:bg-blue-600 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3
                  className="text-sm font-bold text-gray-900 mb-1.5"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-gray-500 text-xs leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

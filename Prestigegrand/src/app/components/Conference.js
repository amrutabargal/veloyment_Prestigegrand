import { motion } from 'motion/react';
import { Users, Presentation, Wifi, Coffee, Monitor, Mic, ArrowRight, Check } from 'lucide-react';
import { Button } from './ui/button';

const conferenceRooms = [
  {
    id: 1,
    title: 'Executive Boardroom',
    capacity: 'Up to 20 people',
    features: ['Video Conferencing', 'Interactive Whiteboard', 'Smart Display', 'Premium Audio System'],
    description: 'Perfect for high-stakes board meetings and executive presentations. Equipped with the latest presentation technology.',
    icon: Presentation,
    color: 'blue',
  },
  {
    id: 2,
    title: 'Grand Conference Hall',
    capacity: 'Up to 200 people',
    features: ['Stage Setup', 'Full AV Equipment', 'Catering Service', 'VIP Reception Area'],
    description: 'Our flagship venue for large conferences, annual meets, and corporate galas. Complete event management available.',
    icon: Users,
    color: 'indigo',
  },
  {
    id: 3,
    title: 'Meeting Pods',
    capacity: 'Up to 8 people',
    features: ['Soundproof Walls', 'HD Display', 'High-Speed WiFi', 'Complimentary Refreshments'],
    description: 'Private, focused spaces for brainstorming sessions, interviews, and small team huddles.',
    icon: Monitor,
    color: 'violet',
  },
];

const highlights = [
  { icon: Wifi, label: 'High-Speed WiFi', desc: '1 Gbps dedicated' },
  { icon: Monitor, label: 'AV Equipment', desc: 'Latest technology' },
  { icon: Coffee, label: 'Catering Services', desc: 'Multi-cuisine options' },
  { icon: Mic, label: 'Sound Systems', desc: 'Professional grade' },
];

export function Conference() {
  const handleInquire = (room) => {
    const message = `I am interested in booking the ${room.title}.\n\nVenue Details:\n- Venue: ${room.title}\n- Capacity: ${room.capacity}\n- Features: ${room.features.join(', ')}\n\nPlease share availability, pricing, and booking details.`;

    window.dispatchEvent(new CustomEvent('prefillContact', {
      detail: { subject: 'Conference Booking', message }
    }));

    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      const top = contactSection.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="conference" className="py-20 md:py-28 bg-white">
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
            className="inline-block text-indigo-600 text-sm font-semibold uppercase tracking-wider mb-3"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Event Spaces
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Conference & Meeting Rooms
          </h2>
          <p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            State-of-the-art facilities built for productive meetings, impactful presentations, and memorable corporate events
          </p>
        </motion.div>

        {/* Featured Image */}
        <motion.div
          className="mb-16 rounded-2xl overflow-hidden shadow-xl relative group"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative h-80 md:h-96">
            <img
              src="https://images.unsplash.com/photo-1744095407215-66e40734e23a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwbWVldGluZyUyMHJvb218ZW58MXx8fHwxNzcwODg3MDIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Prestige Grand Conference Room"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <div className="max-w-xl">
                <span className="inline-block bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Flagship Venue
                </span>
                <h3
                  className="text-2xl md:text-3xl font-bold text-white mb-2"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Professional Event Spaces
                </h3>
                <p className="text-gray-200 text-sm md:text-base" style={{ fontFamily: 'Inter, sans-serif' }}>
                  From intimate board meetings to 200-person conferences, our versatile spaces adapt to your needs with cutting-edge technology and dedicated event coordinators.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Conference Room Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {conferenceRooms.map((room, index) => {
            const Icon = room.icon;
            return (
              <motion.div
                key={room.id}
                className="bg-gray-50 rounded-2xl p-7 hover:shadow-xl transition-all duration-500 group border border-gray-100 hover:border-blue-100 relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className={`flex items-center justify-center w-14 h-14 rounded-2xl mb-5 transition-colors duration-300 ${
                  room.color === 'blue' ? 'bg-blue-100 group-hover:bg-blue-600' :
                  room.color === 'indigo' ? 'bg-indigo-100 group-hover:bg-indigo-600' :
                  'bg-violet-100 group-hover:bg-violet-600'
                }`}>
                  <Icon className={`w-7 h-7 transition-colors duration-300 ${
                    room.color === 'blue' ? 'text-blue-600 group-hover:text-white' :
                    room.color === 'indigo' ? 'text-indigo-600 group-hover:text-white' :
                    'text-violet-600 group-hover:text-white'
                  }`} />
                </div>

                <h3
                  className="text-xl font-bold text-gray-900 mb-1.5"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {room.title}
                </h3>

                <div className="flex items-center text-blue-600 mb-3">
                  <Users className="w-4 h-4 mr-1.5" />
                  <span className="text-sm font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {room.capacity}
                  </span>
                </div>

                <p
                  className="text-gray-600 text-sm mb-5 leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {room.description}
                </p>

                <div className="space-y-2 mb-6">
                  {room.features.map((feature, i) => (
                    <div key={i} className="flex items-center text-sm text-gray-700">
                      <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      <span style={{ fontFamily: 'Inter, sans-serif' }}>{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  onClick={() => handleInquire(room)}
                  className="w-full border-2 border-gray-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white text-gray-700 rounded-xl py-2.5 transition-all duration-300 group/btn"
                >
                  <span style={{ fontFamily: 'Inter, sans-serif' }} className="font-semibold">Inquire Now</span>
                  <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </motion.div>
            );
          })}
        </div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="text-center p-5 rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 hover:shadow-md transition-all duration-300">
                <div className="flex items-center justify-center w-12 h-12 bg-white rounded-xl mx-auto mb-3 shadow-sm">
                  <Icon className="w-6 h-6 text-indigo-600" />
                </div>
                <p
                  className="text-gray-900 font-semibold text-sm"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {item.label}
                </p>
                <p
                  className="text-gray-500 text-xs mt-0.5"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {item.desc}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

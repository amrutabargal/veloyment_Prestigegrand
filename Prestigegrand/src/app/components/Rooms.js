import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Maximize, Wifi, Coffee, Tv, Bath, Wind, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

const rooms = [
  {
    id: 1,
    title: 'Deluxe Room',
    image: 'https://images.unsplash.com/photo-1572177215152-32f247303126?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3RlbCUyMHJvb20lMjBiZWR8ZW58MXx8fHwxNzcwODg3MDIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: '8,999',
    size: '32 sqm',
    guests: '2 Adults',
    description: 'Elegantly appointed rooms with city views, featuring premium bedding and a dedicated work desk for the modern business traveller.',
    amenities: [
      { icon: Wifi, label: 'Free WiFi' },
      { icon: Coffee, label: 'Mini Bar' },
      { icon: Tv, label: 'Smart TV' },
      { icon: Bath, label: 'Rain Shower' },
    ],
    tag: 'Popular',
  },
  {
    id: 2,
    title: 'Executive Suite',
    image: 'https://images.unsplash.com/photo-1725962479542-1be0a6b0d444?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHN1aXRlJTIwYmVkcm9vbXxlbnwxfHx8fDE3NzA3OTgwMDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    price: '15,999',
    size: '48 sqm',
    guests: '2 Adults',
    description: 'Spacious suites with a separate living area, walk-in closet, and panoramic windows. Ideal for extended corporate stays.',
    amenities: [
      { icon: Wifi, label: 'Free WiFi' },
      { icon: Coffee, label: 'Lounge Access' },
      { icon: Wind, label: 'Climate Control' },
      { icon: Bath, label: 'Jacuzzi Bath' },
    ],
    tag: 'Best Value',
  },
  {
    id: 3,
    title: 'Presidential Suite',
    image: 'https://images.unsplash.com/photo-1725623831897-fb009acfe742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGVjdXRpdmUlMjBob3RlbCUyMHJvb218ZW58MXx8fHwxNzcwODYyNzIwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: '29,999',
    size: '72 sqm',
    guests: '4 Adults',
    description: 'Our finest accommodation with a private dining area, panoramic city views, butler service, and bespoke luxury amenities.',
    amenities: [
      { icon: Wifi, label: 'Free WiFi' },
      { icon: Coffee, label: 'Butler Service' },
      { icon: Wind, label: 'Private Terrace' },
      { icon: Bath, label: 'Spa Bath' },
    ],
    tag: 'Premium',
  },
];

export function Rooms() {
  const [hoveredRoom, setHoveredRoom] = useState(null);

  const handleBookRoom = (room) => {
    const message = `I would like to book the ${room.title}.\n\nRoom Details:\n- Room: ${room.title}\n- Size: ${room.size}\n- Price: ₹${room.price}/night\n- Guests: ${room.guests}\n\nPlease confirm availability and share the booking process.`;

    window.dispatchEvent(new CustomEvent('prefillContact', {
      detail: { subject: 'Room Reservation', message }
    }));

    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      const top = contactSection.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="rooms" className="py-20 md:py-28 bg-gray-50">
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
            Accommodations
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Our Rooms & Suites
          </h2>
          <p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Each room is crafted with attention to detail, combining comfort with productivity for the discerning traveller
          </p>
        </motion.div>

        {/* Room Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              onMouseEnter={() => setHoveredRoom(room.id)}
              onMouseLeave={() => setHoveredRoom(null)}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.title}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    hoveredRoom === room.id ? 'scale-110' : 'scale-100'
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                {/* Price badge */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-xl shadow-sm">
                  <div className="flex items-baseline">
                    <span className="text-xs text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>from</span>
                    <span className="text-lg font-bold ml-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      &#8377;{room.price}
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>per night</span>
                </div>

                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {room.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className="text-xl font-bold text-gray-900 mb-2"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {room.title}
                </h3>

                {/* Features row */}
                <div className="flex items-center space-x-4 mb-3 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Maximize className="w-3.5 h-3.5" />
                    <span style={{ fontFamily: 'Inter, sans-serif' }}>{room.size}</span>
                  </div>
                  <div className="w-1 h-1 bg-gray-300 rounded-full" />
                  <div className="flex items-center space-x-1">
                    <Users className="w-3.5 h-3.5" />
                    <span style={{ fontFamily: 'Inter, sans-serif' }}>{room.guests}</span>
                  </div>
                </div>

                <p
                  className="text-gray-600 text-sm mb-5 leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {room.description}
                </p>

                {/* Amenities */}
                <div className="flex items-center gap-2 mb-6 flex-wrap">
                  {room.amenities.map((amenity, i) => (
                    <div
                      key={i}
                      className="flex items-center space-x-1.5 bg-gray-50 px-3 py-1.5 rounded-full text-xs text-gray-600"
                    >
                      <amenity.icon className="w-3.5 h-3.5 text-blue-600" />
                      <span style={{ fontFamily: 'Inter, sans-serif' }}>{amenity.label}</span>
                    </div>
                  ))}
                </div>

                {/* Button */}
                <Button
                  onClick={() => handleBookRoom(room)}
                  className="w-full bg-gray-900 hover:bg-blue-600 text-white rounded-xl py-3 group/btn transition-all duration-300"
                >
                  <span style={{ fontFamily: 'Inter, sans-serif' }} className="font-semibold">Book This Room</span>
                  <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

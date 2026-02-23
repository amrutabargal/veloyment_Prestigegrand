import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from './ui/button';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'
  const [touched, setTouched] = useState({});
  const [highlightForm, setHighlightForm] = useState(false);
  const formRef = useRef(null);

  // Listen for prefill events from other components (Book Now, Inquire Now, etc.)
  useEffect(() => {
    const handlePrefill = (e) => {
      const { subject, message } = e.detail;
      setFormData((prev) => ({
        ...prev,
        subject: subject || prev.subject,
        message: message || prev.message,
      }));
      setSubmitStatus(null);
      // Highlight the form briefly to draw attention
      setHighlightForm(true);
      setTimeout(() => setHighlightForm(false), 2000);
    };

    window.addEventListener('prefillContact', handlePrefill);
    return () => window.removeEventListener('prefillContact', handlePrefill);
  }, []);

  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Please enter your full name';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      case 'email':
        if (!value.trim()) return 'Email address is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
        return '';
      case 'phone':
        if (value && !/^[+]?[\d\s()-]{7,15}$/.test(value)) return 'Please enter a valid phone number';
        return '';
      case 'message':
        if (!value.trim()) return 'Please write your message';
        if (value.trim().length < 10) return 'Message should be at least 10 characters';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user types (only if field was touched)
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    ['name', 'email', 'phone', 'message'].forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    setTouched({ name: true, email: true, phone: true, subject: true, message: true });
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Real contact form using Web3Forms (free service)
      // Get your free access key at: https://web3forms.com
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '3026d574-24f2-4b07-bdb6-12d54a24caeb', // Replace with your Web3Forms access key
          from_name: formData.name,
          subject: formData.subject || `New enquiry from ${formData.name}`,
          name: formData.name,
          email: formData.email,
          phone: formData.phone || 'Not provided',
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setTouched({});
        setErrors({});
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Location',
      lines: ['123 Business District,', 'Mumbai, Maharashtra 400001, India'],
      link: 'https://maps.google.com/?q=Mumbai+Business+District',
    },
    {
      icon: Phone,
      title: 'Phone',
      lines: ['+91 123 456 7890', '+91 123 456 7891'],
      link: 'tel:+911234567890',
    },
    {
      icon: Mail,
      title: 'Email',
      lines: ['info@prestigegrand.com', 'reservations@prestigegrand.com'],
      link: 'mailto:info@prestigegrand.com',
    },
    {
      icon: Clock,
      title: 'Front Desk Hours',
      lines: ['24/7 - Always at your service'],
    },
  ];

  // WhatsApp contact card (displayed separately)
  const whatsappLink = 'https://wa.me/911234567890?text=Hi!%20I%20have%20a%20query%20about%20Prestige%20Grand%20Hotel.';

  return (
    <section id="contact" className="py-20 md:py-28 bg-gray-50">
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
            Get In Touch
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Contact Us
          </h2>
          <p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Have a question or want to make a reservation? Our team is ready to assist you with anything you need.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <a
                  key={index}
                  href={item.link || '#'}
                  target={item.link?.startsWith('http') ? '_blank' : undefined}
                  rel={item.link?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-start space-x-4 p-5 bg-white rounded-xl border border-gray-100 hover:border-blue-100 hover:shadow-md transition-all duration-300 group block"
                >
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h4
                      className="font-semibold text-gray-900 text-sm mb-1"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      {item.title}
                    </h4>
                    {item.lines.map((line, i) => (
                      <p
                        key={i}
                        className="text-gray-600 text-sm"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </a>
              );
            })}

            {/* WhatsApp CTA */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-4 p-5 bg-green-50 rounded-xl border border-green-100 hover:border-green-300 hover:shadow-md transition-all duration-300 group block"
            >
              <div className="w-12 h-12 bg-[#25D366] rounded-xl flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-white fill-current">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <h4
                  className="font-semibold text-gray-900 text-sm mb-0.5"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Chat on WhatsApp
                </h4>
                <p
                  className="text-gray-600 text-sm"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Quick response, anytime
                </p>
              </div>
            </a>

            {/* Map embed */}
            <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100 h-48">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.9654!2d72.8777!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA0JzMzLjYiTiA3MsKwNTInMzkuNyJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Prestige Grand Location"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div ref={formRef} className={`bg-white rounded-2xl p-7 md:p-9 shadow-sm border transition-all duration-500 ${highlightForm ? 'border-blue-400 ring-4 ring-blue-100 shadow-lg' : 'border-gray-100'}`}>
              {submitStatus === 'success' ? (
                <motion.div
                  className="text-center py-12"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3
                    className="text-2xl font-bold text-gray-900 mb-2"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Message Sent Successfully!
                  </h3>
                  <p
                    className="text-gray-600 mb-6 max-w-sm mx-auto"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Thank you for reaching out. Our team will get back to you within 2-4 business hours.
                  </p>
                  <Button
                    onClick={() => setSubmitStatus(null)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-xl"
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3
                    className="text-xl font-bold text-gray-900 mb-1"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    Send us a message
                  </h3>
                  <p
                    className="text-sm text-gray-500 mb-6"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Fill out the form below and we will respond promptly.
                  </p>

                  {submitStatus === 'error' && (
                    <div className="flex items-center space-x-2 bg-red-50 border border-red-200 rounded-lg p-3 mb-5">
                      <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <p className="text-sm text-red-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                        Something went wrong. Please try again or email us directly.
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Rajesh Kumar"
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-200 outline-none ${
                          errors.name && touched.name
                            ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100 bg-red-50/30'
                            : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-gray-50/50 hover:border-gray-300'
                        }`}
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      />
                      {errors.name && touched.name && (
                        <p className="text-xs text-red-500 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>{errors.name}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="rajesh@company.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-200 outline-none ${
                          errors.email && touched.email
                            ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100 bg-red-50/30'
                            : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-gray-50/50 hover:border-gray-300'
                        }`}
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      />
                      {errors.email && touched.email && (
                        <p className="text-xs text-red-500 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="+91 98765 43210"
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-200 outline-none ${
                          errors.phone && touched.phone
                            ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100 bg-red-50/30'
                            : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-gray-50/50 hover:border-gray-300'
                        }`}
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      />
                      {errors.phone && touched.phone && (
                        <p className="text-xs text-red-500 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>{errors.phone}</p>
                      )}
                    </div>

                    {/* Subject */}
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        Subject
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm transition-all duration-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-gray-50/50 hover:border-gray-300 appearance-none cursor-pointer"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        <option value="">Select a topic</option>
                        <option value="Room Reservation">Room Reservation</option>
                        <option value="Conference Booking">Conference Booking</option>
                        <option value="Corporate Package">Corporate Package</option>
                        <option value="Event Planning">Event Planning</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Feedback">Feedback</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      rows={5}
                      placeholder="Tell us about your requirements, preferred dates, or any special requests..."
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all duration-200 outline-none resize-none ${
                        errors.message && touched.message
                          ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100 bg-red-50/30'
                          : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-gray-50/50 hover:border-gray-300'
                      }`}
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                    {errors.message && touched.message && (
                      <p className="text-xs text-red-500 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>{errors.message}</p>
                    )}
                    <p className="text-xs text-gray-400 mt-1 text-right" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {formData.message.length}/500
                    </p>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl py-3.5 text-base font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span style={{ fontFamily: 'Inter, sans-serif' }}>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span style={{ fontFamily: 'Inter, sans-serif' }}>Send Message</span>
                      </>
                    )}
                  </Button>

                  <p
                    className="text-xs text-gray-400 text-center mt-4"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    We typically respond within 2-4 business hours during working days.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

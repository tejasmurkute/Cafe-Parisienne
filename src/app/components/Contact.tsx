import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="py-16 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-40 left-10 w-96 h-96 bg-gold-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-10 w-96 h-96 bg-gold-300 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-gold-600 font-elegant text-lg tracking-widest uppercase mb-2 block">
            Visit us
          </span>
          <h2 className="text-5xl md:text-7xl font-display text-gold-900 mb-6 tracking-tight">
            Visit Us
          </h2>
          <div className="w-24 h-0.5 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-elegant leading-relaxed">
            Come experience the warmth and charm of Café Parisienne
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-10"
          >
            <div>
              <h3 className="text-4xl font-display text-gold-900 mb-10">
                Get In Touch
              </h3>

              <div className="space-y-8">
                {[
                  {
                    icon: MapPin,
                    title: 'Location',
                    content: (
                      <>
                        <p className="text-gray-600 font-sans mb-2">225 Lavender Hill, London SW11 1JR, United Kingdom</p>
                        <a
                          href="https://www.google.com/maps/place/Cafe+Parisienne/@51.4412058,-0.0878636,9.68z/data=!4m6!3m5!1s0x487605a2ee4a7549:0x9b148eae5b6b455b!8m2!3d51.4643208!4d-0.1620501!16s%2Fg%2F1tz956qb?entry=ttu&g_ep=EgoyMDI2MDIxNi4wIKXMDSoASAFQAw%3D%3D"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-gold-700 hover:text-gold-800 transition-colors font-sans group"
                        >
                          View on Google Maps
                          <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>
                      </>
                    ),
                  },
                  {
                    icon: Phone,
                    title: 'Phone',
                    content: (
                      <a
                        href="tel:+442079245523"
                        className="text-gray-600 hover:text-gold-700 transition-colors font-sans"
                      >
                        +44 20 7924 5523
                      </a>
                    ),
                  },
                  {
                    icon: Mail,
                    title: 'Email',
                    content: (
                      <a
                        href="mailto:cafe-parisienne@hotmail.co.uk"
                        className="text-gray-600 hover:text-gold-700 transition-colors font-sans"
                      >
                        cafe-parisienne@hotmail.co.uk
                      </a>
                    ),
                  },
                  {
                    icon: Clock,
                    title: 'Opening Hours',
                    content: (
                      <div className="text-gray-600 font-sans">
                        <p>Monday - Saturday: 6:30 AM – 3:30 PM</p>
                        <p>Sunday: 7:00 AM – 3:30 PM</p>
                      </div>
                    ),
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-5 group"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-gold-600 to-gold-700 rounded-xl flex-shrink-0 shadow-lg">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-display text-xl text-gold-900 mb-2">
                        {item.title}
                      </h4>
                      {item.content}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-gold-400 to-gold-600 rounded-2xl opacity-30 blur-xl group-hover:opacity-50 transition-opacity"></div>
              <div className="relative bg-gradient-to-br from-gold-50 to-cream-100 p-8 rounded-2xl border border-gold-200/50">
                <h4 className="font-display text-2xl text-gold-900 mb-4">
                  Order Online
                </h4>
                <p className="text-gray-600 font-sans mb-6 leading-relaxed">
                  Order your favorite items for delivery or collection through Just Eat
                </p>
                <a
                  href="https://www.just-eat.co.uk/restaurants-cafeparisienne-clapham/menu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-gold-700 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white rounded-sm transition-all duration-500 font-sans text-sm tracking-widest uppercase shadow-lg hover:shadow-xl transform hover:-translate-y-1 group"
                >
                  Order Now
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative group"
          >
            <div className="absolute -inset-2 bg-gradient-to-r from-gold-400 to-gold-600 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl border-4 border-gold-100 group-hover:border-gold-200 transition-colors">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2485.0747884547243!2d-0.1642388!3d51.4643208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487605a2ee4a7549%3A0x9b148eae5b6b455b!2sCafe%20Parisienne!5e0!3m2!1sen!2suk!4v1645000000000!5m2!1sen!2suk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cafe Parisienne Location"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

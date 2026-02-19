import { Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function Hours() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const hours = [
    { day: 'Monday', time: '6:30 AM – 3:30 PM' },
    { day: 'Tuesday', time: '6:30 AM – 3:30 PM' },
    { day: 'Wednesday', time: '6:30 AM – 3:30 PM' },
    { day: 'Thursday', time: '6:30 AM – 3:30 PM' },
    { day: 'Friday', time: '6:30 AM – 3:30 PM' },
    { day: 'Saturday', time: '6:30 AM – 3:30 PM' },
    { day: 'Sunday', time: '7:00 AM – 3:30 PM' },
  ];

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <section ref={sectionRef} className="py-16 bg-gradient-to-b from-gold-50/30 via-cream-100 to-gold-50/30 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-gold-300 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-gold-400 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isVisible ? { scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-gradient-to-br from-gold-600 to-gold-700 rounded-full shadow-xl"
          >
            <Clock className="w-10 h-10 text-white" />
          </motion.div>
          <span className="text-gold-600 font-elegant text-lg tracking-widest uppercase mb-2 block">
            Schedules
          </span>
          <h2 className="text-5xl md:text-7xl font-display text-gold-900 mb-6 tracking-tight">
            Opening Hours
          </h2>
          <div className="w-24 h-0.5 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-600 font-elegant">
            We're open throughout the week to serve you
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          <div className="absolute -inset-2 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 rounded-3xl opacity-20 blur-xl"></div>
          <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-10 border border-gold-200/50">
            <div className="space-y-2">
              {hours.map((item, index) => (
                <motion.div
                  key={item.day}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.08 }}
                  className={`flex justify-between items-center py-5 px-6 border-b border-gold-100 last:border-b-0 rounded-xl transition-all duration-300 ${
                    item.day === today
                      ? 'bg-gradient-to-r from-gold-100 to-gold-50 shadow-md scale-105'
                      : 'hover:bg-cream-50'
                  }`}
                >
                  <span
                    className={`font-display text-lg ${
                      item.day === today ? 'text-gold-900' : 'text-gray-700'
                    }`}
                  >
                    {item.day}
                    {item.day === today && (
                      <span className="ml-3 px-3 py-1 text-xs text-gold-800 bg-gold-200 rounded-full font-sans tracking-wider uppercase">
                        Today
                      </span>
                    )}
                  </span>
                  <span
                    className={`font-sans ${
                      item.day === today ? 'text-gold-900 font-semibold' : 'text-gray-600'
                    }`}
                  >
                    {item.time}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.2 }}
              className="mt-10 p-6 bg-gradient-to-r from-gold-50 to-cream-100 rounded-2xl border border-gold-200/50"
            >
              <p className="text-center text-gray-700 font-sans">
                <span className="font-display text-gold-900 block mb-2 text-lg">
                  Popular For
                </span>
                <span className="text-gold-700">
                  Breakfast • Lunch • Brunch • Solo Dining
                </span>
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

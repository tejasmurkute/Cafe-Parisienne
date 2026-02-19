import { Coffee, Award, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import aboutImage from '../../assets/e402d6d2762574b4edfd09affa14ecfab5da8e49.png';
import coffeeImage from '../../assets/f892ce3dec2bf8a613b94eed5eaff0472b06c5c6.png';
import dessertImage from '../../assets/989a983e517d8a7ba98b526ee3da24ed17f8d216.png';
import teaImage from '../../assets/97a8c00451cdee41dac098f4a04f207a7ed42e26.png';

export function About() {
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
    <section ref={sectionRef} id="about" className="py-16 bg-gradient-to-b from-white via-cream-50 to-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-40 -left-20 w-96 h-96 bg-gold-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 -right-20 w-96 h-96 bg-gold-300 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-gold-600 font-elegant text-lg tracking-widest uppercase mb-2 block">
            Discover
          </span>
          <h2 className="text-5xl md:text-7xl font-display text-gold-900 mb-6 tracking-tight">
            About Us
          </h2>
          <div className="w-24 h-0.5 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-elegant leading-relaxed">
            Experience authentic French café culture in the heart of London
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-gold-400 to-gold-600 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
            <img
              src={aboutImage}
              alt="Cafe Parisienne Interior"
              className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover transform group-hover:scale-[1.02] transition-transform duration-700"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-4xl md:text-5xl font-display text-gold-900 mb-6 leading-tight">
              Our Story
            </h3>
            <div className="w-16 h-0.5 bg-gold-500 mb-6"></div>
            <p className="text-gray-700 mb-6 text-lg font-sans leading-relaxed">
              Welcome to Café Parisienne, where we bring the charm and elegance of Parisian café 
              culture to London. Our establishment has been crafted with meticulous attention to detail,
              serving the community with exceptional coffee, delightful pastries, and warm hospitality.
            </p>
            <p className="text-gray-700 text-lg font-sans leading-relaxed">
              Whether you're seeking a leisurely breakfast, an intimate brunch, or a peaceful sanctuary 
              to work with complimentary Wi-Fi, we provide the perfect atmosphere for every occasion.
            </p>
          </motion.div>
        </div>

        {/* Highlights */}
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              icon: Coffee,
              title: 'Exceptional Coffee',
              desc: 'Expertly crafted espresso drinks and specialty coffee blends from master baristas',
              image: coffeeImage,
            },
            {
              icon: Award,
              title: 'Artisan Desserts',
              desc: 'Fresh pastries, cakes, and authentic French desserts prepared daily',
              image: dessertImage,
            },
            {
              icon: Heart,
              title: 'Premium Tea Selection',
              desc: 'Curated collection of fine teas from around the world',
              image: teaImage,
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl h-[400px]"
            >
              <div className="absolute inset-0 transform group-hover:scale-110 transition-transform duration-700">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-gold-900/40 via-gold-800/30 to-gold-900/40 group-hover:from-gold-900/30 group-hover:via-gold-800/20 group-hover:to-gold-900/30 transition-all duration-500"></div>
              </div>
              <div className="relative text-center p-10 rounded-2xl h-full flex flex-col justify-center">
                <item.icon className="w-12 h-12 text-white mb-6 mx-auto drop-shadow-2xl" />
                <h3 className="text-2xl font-display text-white mb-4 drop-shadow-2xl">
                  {item.title}
                </h3>
                <p className="text-white font-sans leading-relaxed drop-shadow-2xl">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

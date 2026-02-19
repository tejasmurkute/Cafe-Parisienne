import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import heroImage from '../../assets/06be9310e9a89c45c9d84c48eb483c231b6bb339.png';

export function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute inset-0 z-0"
      >
        <img
          src={heroImage}
          alt="Cafe Parisienne Exterior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-gold-300 rounded-full"></div>
        <div className="absolute bottom-40 right-20 w-48 h-48 border border-gold-300 rounded-full"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gold-300 font-elegant text-xl md:text-2xl mb-4 tracking-widest uppercase"
          >
            Welcome
          </motion.p>
          <h1 className="text-6xl md:text-8xl font-display mb-6 leading-tight tracking-tight">
            Café Parisienne
          </h1>
          <div className="w-24 h-0.5 bg-gold-400 mx-auto mb-6"></div>
          <p className="text-xl md:text-3xl mb-12 font-elegant tracking-wide text-cream-100">
            A Taste of Paris in the Heart of London
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
        >
          <a
            href="#menu"
            className="group relative px-10 py-4 bg-gold-700 hover:bg-gold-600 text-white rounded-sm transition-all duration-500 font-sans text-sm tracking-widest uppercase overflow-hidden"
          >
            <span className="relative z-10">Explore Menu</span>
            <div className="absolute inset-0 bg-gold-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          </a>
          <a
            href="https://www.just-eat.co.uk/restaurants-cafeparisienne-clapham/menu"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-10 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 border-2 border-white/50 text-white rounded-sm transition-all duration-500 font-sans text-sm tracking-widest uppercase"
          >
            <span className="relative z-10">Order Online</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-wrap justify-center gap-12 text-sm"
        >
          {[
            { label: 'Dine-In', desc: 'Sophisticated Ambiance' },
            { label: 'Takeaway', desc: 'Quick & Convenient' },
            { label: 'Delivery', desc: 'To Your Doorstep' },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + index * 0.1 }}
              className="flex flex-col items-center group"
            >
              <span className="font-sans tracking-widest uppercase text-gold-300 mb-1">
                {item.label}
              </span>
              <span className="font-elegant text-white/80 group-hover:text-white transition-colors">
                {item.desc}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-8 h-8 text-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}

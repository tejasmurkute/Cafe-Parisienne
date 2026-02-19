import { Menu, X, Phone, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-gold-200/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-5">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center"
          >
            <h1 className={`text-3xl font-display tracking-wide transition-colors duration-500 ${
              scrolled ? 'text-gold-800' : 'text-white drop-shadow-lg'
            }`}>
              Café Parisienne
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-10">
            {['home', 'about', 'menu', 'services', 'contact'].map((item, index) => (
              <motion.button
                key={item}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                onClick={() => scrollToSection(item)}
                className={`relative transition-colors duration-300 font-sans text-sm tracking-wide uppercase group ${
                  scrolled 
                    ? 'text-gray-700 hover:text-gold-700' 
                    : 'text-white drop-shadow-md hover:text-gold-200'
                }`}
              >
                {item}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                  scrolled ? 'bg-gold-600' : 'bg-white'
                }`}></span>
              </motion.button>
            ))}
          </nav>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-6">
            <motion.a
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              href="tel:+442079245523"
              className={`flex items-center transition-colors duration-300 group ${
                scrolled 
                  ? 'text-gray-600 hover:text-gold-700' 
                  : 'text-white drop-shadow-md hover:text-gold-200'
              }`}
            >
              <Phone className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
              <span className="text-sm font-sans">Call Us</span>
            </motion.a>
            <motion.a
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              href="https://www.google.com/maps/place/Cafe+Parisienne/@51.4412058,-0.0878636,9.68z/data=!4m6!3m5!1s0x487605a2ee4a7549:0x9b148eae5b6b455b!8m2!3d51.4643208!4d-0.1620501!16s%2Fg%2F1tz956qb?entry=ttu&g_ep=EgoyMDI2MDIxNi4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center transition-colors duration-300 group ${
                scrolled 
                  ? 'text-gray-600 hover:text-gold-700' 
                  : 'text-white drop-shadow-md hover:text-gold-200'
              }`}
            >
              <MapPin className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-sans">Location</span>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 transition-colors ${
              scrolled 
                ? 'text-gray-700 hover:text-gold-700' 
                : 'text-white drop-shadow-md hover:text-gold-200'
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <nav className="flex flex-col space-y-4 py-6 border-t border-gold-200/30">
                {['home', 'about', 'menu', 'services', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="text-gray-700 hover:text-gold-700 transition-colors text-left font-sans uppercase tracking-wide"
                  >
                    {item}
                  </button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

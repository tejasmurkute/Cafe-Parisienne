import { motion } from 'motion/react';
import { Heart, Facebook, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-gold-900 via-gold-800 to-gold-900 text-white py-16 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-700 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-display mb-4 text-gold-100">
              Café Parisienne
            </h3>
            <div className="w-16 h-0.5 bg-gold-400 mb-4"></div>
            <p className="text-gold-100/80 font-sans leading-relaxed">
              Bringing authentic French café culture to the heart of London, United Kingdom.
            </p>
            <p className="text-gold-100/80 font-sans leading-relaxed">
              Since our opening, we've been dedicated to providing exceptional coffee, exquisite food, and warm hospitality in a welcoming atmosphere. 
            </p>
            <p className="text-gold-100/80 font-sans leading-relaxed">
              Whether you're joining us for a leisurely breakfast, a quick lunch, or simply a perfectly crafted espresso, our team is committed to making every visit memorable.
            </p>
            <p className="text-gold-100/80 font-sans leading-relaxed">
              We pride ourselves on our vegetarian and healthy options, wheelchair accessibility, and pet-friendly environment.
            </p>
            <p className="text-gold-100/80 font-sans leading-relaxed">
              Experience the charm of Paris without leaving London.
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-display mb-6 text-gold-100">Contact</h4>
            <ul className="space-y-3 text-gold-100/80 font-sans">
              <li>225 Lavender Hill, London SW11 1JR, United Kingdom</li>
              <li>
                <a
                  href="tel:+442079245523"
                  className="hover:text-white transition-colors"
                >
                  +44 20 7924 5523
                </a>
              </li>
              <li>
                <a
                  href="mailto:cafe-parisienne@hotmail.co.uk"
                  className="hover:text-white transition-colors"
                >
                  cafe-parisienne@hotmail.co.uk
                </a>
              </li>
              <li className="mt-6 pt-6 border-t border-gold-700/50">
                <p className="text-sm">Monday - Saturday</p>
                <p className="text-gold-100">6:30 AM – 3:30 PM</p>
              </li>
              <li>
                <p className="text-sm">Sunday</p>
                <p className="text-gold-100">7:00 AM – 3:30 PM</p>
              </li>
              <li className="mt-6 pt-6 border-t border-gold-700/50">
                <p className="text-sm mb-3">Follow Us</p>
                <div className="flex gap-4">
                  <a
                    href="https://www.facebook.com/p/Parisienne-Cafe-100055158892146/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-gold-700/50 hover:bg-gold-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5 text-gold-100" />
                  </a>
                  <a
                    href="https://www.instagram.com/cafeparisienneuk/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-gold-700/50 hover:bg-gold-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5 text-gold-100" />
                  </a>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-gold-700/50 pt-8 text-center"
        >
          <p className="text-gold-100/70 font-sans flex items-center justify-center gap-2 flex-wrap">
            <span>&copy; {new Date().getFullYear()} Café Parisienne. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-gold-400 fill-gold-400" /> in London
            </span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

import { UtensilsCrossed, ShoppingBag, Truck, Sun, Accessibility, Wifi, Dog, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import gallery1 from '../../assets/4415b708563dc197f3eab2d3b78083858caf5e55.png';
import gallery2 from '../../assets/eac68cad878427915ee474339a3aa7967dff8f61.png';
import gallery3 from '../../assets/2d56a837ac14014afa52f4c8a5c85244a0f5b48a.png';
import gallery4 from '../../assets/b2d4caf206335db9d226ee83df5aa2668ba415fa.png';
import gallery5 from '../../assets/0e1219edc9b51d13c0e75350536813a5133a5c5b.png';
import gallery6 from '../../assets/85ef378c544decfcee2eb30a8a6fe1937a012de7.png';
import gallery7 from '../../assets/348e1837cfa42b610a7e589273c9ea856616a40a.png';
import gallery8 from '../../assets/833e725ee9c6a24336efeebd4f356c79231145f6.png';
import gallery9 from '../../assets/f50bab10137ed62d79c805b16105498207bb6118.png';
import gallery10 from '../../assets/4a3a0d56752c90ff3f79c7025c2a8eab98295e51.png';
import gallery11 from '../../assets/cdbaa7af445469678294a7371fa1cbdfa9dc2cbe.png';
import gallery12 from '../../assets/5f3ca36f93283bb1881e0f125ed2ab20ff319a31.png';
import gallery13 from '../../assets/c24dde97759dce8c710466d8ea80cc53a01f53a0.png';
import gallery14 from '../../assets/964ccffe3fb2bd3f8766dd15dd25b72aa9464a14.png';
import gallery15 from '../../assets/db8f5179ff46e507930761982af88e5512204928.png';
import gallery16 from '../../assets/ad0b4015dbc73d35d454f79a60d87d6520c34c81.png';
import gallery17 from '../../assets/44176578faa16f9c669d3bca7bc40e950c2b34cb.png';
import gallery18 from '../../assets/f0b72f622d853744e7fdbe41cc3ace4ef81c604b.png';
import gallery19 from '../../assets/6c882b3e5187e46eb0c339584013d85dee2cb7be.png';
import gallery20 from '../../assets/97a8c00451cdee41dac098f4a04f207a7ed42e26.png';
import gallery21 from '../../assets/989a983e517d8a7ba98b526ee3da24ed17f8d216.png';
import gallery22 from '../../assets/3b779892ecc8e8f151ab33f76c2fb695a54a9ade.png';
import gallery23 from '../../assets/f892ce3dec2bf8a613b94eed5eaff0472b06c5c6.png';

export function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<Slider>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const serviceOptions = [
    { icon: UtensilsCrossed, title: 'Dine-In', description: 'Sophisticated ambiance with table service' },
    { icon: ShoppingBag, title: 'Takeaway', description: 'Quick and convenient service' },
    { icon: Truck, title: 'Delivery', description: 'Direct to your doorstep' },
    { icon: Sun, title: 'Outdoor Seating', description: 'Al fresco dining experience' },
  ];

  const amenities = [
    { icon: Accessibility, title: 'Wheelchair Accessible', description: 'Accessible entrance and seating' },
    { icon: Wifi, title: 'Free Wi-Fi', description: 'High-speed internet connection' },
    { icon: Dog, title: 'Pet Friendly', description: 'Dogs welcome inside and outside' },
    { icon: Users, title: 'Family Friendly', description: 'Perfect for all occasions' },
  ];

  const features = [
    'Accepts Reservations',
    'Table Service',
    'Kerbside Pickup',
    'Restroom Available',
    'Free Parking Lot',
    'All Payment Methods',
  ];

  const galleryImages = [
    {
      src: gallery1,
      alt: 'Eggs Benedict at Cafe Parisienne',
    },
    {
      src: gallery2,
      alt: 'French Toast Breakfast at Cafe Parisienne',
    },
    {
      src: gallery3,
      alt: 'Belgian Waffles at Cafe Parisienne',
    },
    {
      src: gallery4,
      alt: 'Full English Breakfast at Cafe Parisienne',
    },
    {
      src: gallery5,
      alt: 'Eggs Benedict with Hash Browns at Cafe Parisienne',
    },
    {
      src: gallery6,
      alt: 'Vegetable Omelette with Salad at Cafe Parisienne',
    },
    {
      src: gallery7,
      alt: 'Gourmet Omelette Breakfast at Cafe Parisienne',
    },
    {
      src: gallery8,
      alt: 'Waffles with Eggs and Maple Syrup at Cafe Parisienne',
    },
    {
      src: gallery9,
      alt: 'French Pastries with Fresh Berries at Cafe Parisienne',
    },
    {
      src: gallery10,
      alt: 'Traditional Full English Breakfast at Cafe Parisienne',
    },
    {
      src: gallery11,
      alt: 'Vegetarian Breakfast with Mushrooms at Cafe Parisienne',
    },
    {
      src: gallery12,
      alt: 'Interior Dining Room at Cafe Parisienne',
    },
    {
      src: gallery13,
      alt: 'Full English Breakfast with Coffee at Cafe Parisienne',
    },
    {
      src: gallery14,
      alt: 'Gourmet Omelette with Fries and Salad at Cafe Parisienne',
    },
    {
      src: gallery15,
      alt: 'Our Friendly Team at Cafe Parisienne',
    },
    {
      src: gallery16,
      alt: 'Cafe Interior with International Flags at Cafe Parisienne',
    },
    {
      src: gallery17,
      alt: 'Fresh Salad Bar with Toppings at Cafe Parisienne',
    },
    {
      src: gallery18,
      alt: 'Gourmet Burger with Fries and Latte at Cafe Parisienne',
    },
    {
      src: gallery19,
      alt: 'Cafe Parisienne Storefront Exterior',
    },
    {
      src: gallery20,
      alt: 'Signature Latte in Blue Cup at Cafe Parisienne',
    },
    {
      src: gallery21,
      alt: 'American Pancake Breakfast Platter at Cafe Parisienne',
    },
    {
      src: gallery22,
      alt: 'Counter Service and Menu Boards at Cafe Parisienne',
    },
    {
      src: gallery23,
      alt: 'Artisan Coffee with Latte Art at Cafe Parisienne',
    },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    arrows: false,
    fade: true,
    cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
    appendDots: (dots: React.ReactNode) => (
      <div style={{ bottom: '30px' }}>

      </div>
    ),
    customPaging: () => (
      <div className="w-2.5 h-2.5 rounded-full bg-white/50 hover:bg-white transition-all duration-300 cursor-pointer"></div>
    ),
  };

  return (
    <section ref={sectionRef} id="services" className="py-16 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-300 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-gold-600 font-elegant text-lg tracking-widest uppercase mb-2 block">
            Services
          </span>
          <h2 className="text-5xl md:text-7xl font-display text-gold-900 mb-6 tracking-tight">
            How We Serve
          </h2>
          <div className="w-24 h-0.5 bg-gold-500 mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-elegant leading-relaxed">
            We're here to serve you in the way that suits you best
          </p>
        </motion.div>

        {/* Service Options */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {serviceOptions.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold-100 to-cream-100 rounded-2xl transform group-hover:scale-105 transition-transform duration-500"></div>
              <div className="relative text-center p-8 rounded-2xl backdrop-blur-sm border border-gold-200/30 hover:border-gold-300/50 transition-all duration-500">
                <div className="inline-flex items-center justify-center w-16 h-16 mb-5 bg-gradient-to-br from-gold-600 to-gold-700 rounded-xl transform group-hover:scale-110 transition-all duration-500 shadow-lg">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-display text-gold-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 font-sans text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Image Gallery Slider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-24 relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 rounded-3xl opacity-20 blur-2xl"></div>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
            <Slider ref={sliderRef} {...sliderSettings}>
              {galleryImages.map((image, index) => (
                <div 
                  key={index} 
                  className="relative cursor-pointer"
                  onClick={() => sliderRef.current?.slickNext()}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </div>
              ))}
            </Slider>
            
            {/* Custom Navigation Arrows */}
            <button
              onClick={() => sliderRef.current?.slickPrev()}
              className="absolute left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg hover:scale-110"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6 text-gold-900" />
            </button>
            <button
              onClick={() => sliderRef.current?.slickNext()}
              className="absolute right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg hover:scale-110"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6 text-gold-900" />
            </button>
          </div>
        </motion.div>

        {/* Amenities */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="text-4xl md:text-5xl font-display text-gold-900 mb-12 text-center"
          >
            Amenities & Features
          </motion.h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {amenities.map((amenity, index) => (
              <motion.div
                key={amenity.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 + index * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 mb-4 bg-gradient-to-br from-gold-100 to-gold-200 rounded-full group-hover:scale-110 transition-transform duration-300">
                  <amenity.icon className="w-7 h-7 text-gold-700" />
                </div>
                <h4 className="text-lg font-display text-gold-900 mb-2">
                  {amenity.title}
                </h4>
                <p className="text-gray-600 font-sans text-sm">
                  {amenity.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.4 }}
          className="bg-gradient-to-r from-cream-100 via-gold-50 to-cream-100 rounded-3xl p-10 shadow-lg border border-gold-200/50"
        >
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 1.6 + index * 0.05 }}
                className="flex items-center gap-3 group"
              >
                <div className="w-2.5 h-2.5 bg-gradient-to-br from-gold-600 to-gold-700 rounded-full group-hover:scale-125 transition-transform"></div>
                <span className="text-gray-700 font-sans group-hover:text-gold-700 transition-colors">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        .slick-dots li div {
          transition: all 0.3s ease;
        }
        .slick-dots li.slick-active div {
          background-color: white;
          width: 30px;
          border-radius: 999px;
        }
      `}</style>
    </section>
  );
}

import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

interface Review {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
}

// These reviews are examples that can be manually updated with real Google reviews content
const reviews: Review[] = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    avatar: 'https://images.unsplash.com/photo-1745434159123-4908d0b9df94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzcxNDI2ODgyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    date: '2 weeks ago',
    text: 'Absolutely love this place! The coffee is exceptional and the pastries are to die for. The French atmosphere is authentic and the staff are incredibly welcoming. Perfect spot for breakfast or a leisurely brunch.',
  },
  {
    id: 2,
    name: 'James Harrison',
    avatar: 'https://images.unsplash.com/photo-1554765345-6ad6a5417cde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzE0MjY0OTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    date: '1 month ago',
    text: "Best cafe in Clapham, hands down. The croissants are flaky perfection and the espresso is exactly how it should be. Great outdoor seating area too. I'm here almost every weekend!",
  },
  {
    id: 3,
    name: 'Emma Williams',
    avatar: 'https://images.unsplash.com/photo-1522206038088-8698bcefa6a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MTQ1MzM5NXww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    date: '3 weeks ago',
    text: 'A hidden gem! The vegetarian options are fantastic and the tea selection is impressive. Love that they have free Wi-Fi and the ambiance is so relaxing. Perfect for working or catching up with friends.',
  },
  {
    id: 4,
    name: 'David Thompson',
    avatar: 'https://images.unsplash.com/photo-1758600432569-4fcd02721f80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXR1cmUlMjBtYW4lMjBzbWlsaW5nfGVufDF8fHx8MTc3MTQ1MzM5NXww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    date: '2 months ago',
    text: 'Excellent service and quality. My go-to place for meetings. The desserts are heavenly and the coffee never disappoints. Also appreciate that they are wheelchair accessible and pet-friendly!',
  },
  {
    id: 5,
    name: 'Sophie Anderson',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcxNDIyNjM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    date: '1 week ago',
    text: "What a wonderful find in Clapham! The authentic French cuisine and charming decor make you feel like you're in Paris. The staff go above and beyond to make you feel welcome. Highly recommend!",
  },
  {
    id: 6,
    name: 'Michael Roberts',
    avatar: 'https://images.unsplash.com/photo-1420310414923-bf3651a89816?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbnxlbnwxfHx8fDE3NzE0MDkwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4,
    date: '1 month ago',
    text: 'Great little cafe with a lovely atmosphere. The coffee is consistently good and the staff are friendly. Can get quite busy during peak times but definitely worth the visit.',
  },
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, index) => (
        <Star
          key={index}
          className={`w-4 h-4 ${
            index < rating ? 'fill-gold-600 text-gold-600' : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
};

export function Reviews() {
  // Calculate average rating from reviews
  const averageRating = (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1);
  const totalReviews = 127; // This can be manually updated

  return (
    <section id="reviews" className="py-16 bg-gradient-to-b from-white via-cream-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block"
          >
            <p className="text-gold-600 font-sans text-sm tracking-widest uppercase mb-3">
              Testimonials
            </p>
          </motion.div>
          <h2 className="text-5xl md:text-6xl mb-6 text-gray-900 font-display">
            What Our Guests Say
          </h2>
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, index) => {
                const rating = parseFloat(averageRating);
                const isFilled = index < Math.floor(rating);
                const isPartial = index === Math.floor(rating) && rating % 1 !== 0;
                const fillPercentage = isPartial ? (rating % 1) * 100 : 0;

                return (
                  <div key={index} className="relative w-6 h-6">
                    {isPartial ? (
                      <>
                        {/* Empty star background */}
                        <Star className="absolute inset-0 w-6 h-6 text-gray-300" />
                        {/* Filled star with clip */}
                        <div
                          className="absolute inset-0 overflow-hidden"
                          style={{ width: `${fillPercentage}%` }}
                        >
                          <Star className="w-6 h-6 fill-gold-600 text-gold-600" />
                        </div>
                      </>
                    ) : (
                      <Star
                        className={`w-6 h-6 ${
                          isFilled
                            ? 'fill-gold-600 text-gold-600'
                            : 'text-gray-300'
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            <span className="text-2xl font-sans text-gray-900">
              {averageRating}
            </span>
          </div>
          <p className="text-gray-600 font-sans">
            Based on {totalReviews}+ Google reviews
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-lg p-8 shadow-md hover:shadow-xl transition-all duration-300 relative border border-cream-200"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-gold-200">
                <Quote className="w-10 h-10" />
              </div>

              {/* Avatar & Info */}
              <div className="flex items-start gap-4 mb-5 relative z-10">
                <div className="relative flex-shrink-0">
                  <ImageWithFallback
                    src={review.avatar}
                    alt={review.name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-gold-200"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-sans text-gray-900 mb-1.5 truncate">
                    {review.name}
                  </h3>
                  <StarRating rating={review.rating} />
                </div>
              </div>

              {/* Review Text */}
              <p className="text-gray-700 font-sans text-sm leading-relaxed mb-4 line-clamp-5">
                {review.text}
              </p>

              {/* Date */}
              <p className="text-gray-400 font-sans text-xs">{review.date}</p>
            </motion.div>
          ))}
        </div>

        {/* Google Reviews Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <a
            href="https://www.google.com/maps/place/Cafe+Parisienne/@51.4412058,-0.0878636,9z/data=!4m8!3m7!1s0x487605a2ee4a7549:0x9b148eae5b6b455b!8m2!3d51.4643208!4d-0.1620501!9m1!1b1!16s%2Fg%2F1tz956qb?entry=ttu&g_ep=EgoyMDI2MDIxNi4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-10 py-4 bg-white text-gold-700 border-2 border-gold-700 rounded-sm font-sans text-sm tracking-widest uppercase hover:bg-gold-700 hover:text-white transition-all duration-500 shadow-md hover:shadow-xl"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span className="relative">View All Google Reviews</span>
          </a>
        </motion.div>

        {/* Decorative Element */}
        <div className="absolute left-1/2 transform -translate-x-1/2 -z-10 opacity-5">
          <div className="w-96 h-96 border-4 border-gold-600 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}

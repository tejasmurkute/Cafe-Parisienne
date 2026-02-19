import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Coffee, Egg, Salad, UtensilsCrossed, Cake, Wine } from 'lucide-react';

interface MenuItem {
  name: string;
  price?: string;
  description?: string;
  options?: string;
  vegetarian?: boolean;
  vegan?: boolean;
}

interface MenuCategory {
  title: string;
  items: MenuItem[];
}

export function MenuHighlights() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('breakfast');
  const sectionRef = useRef<HTMLElement>(null);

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

  const menuData: Record<string, MenuCategory[]> = {
    breakfast: [
      {
        title: 'English Breakfast',
        items: [
          { name: 'All Day Breakfast', price: '£6.90', description: 'One egg, one bacon, one sausage, baked beans, chips' },
          { name: 'English Breakfast', price: '£9.60', description: 'Two eggs, two bacon, one sausage, grilled tomato, baked beans, two toast' },
          { name: 'Parisienne Full Breakfast', price: '£9.20', description: 'One egg, two sausage, one bacon, grilled tomato, mushrooms, chips' },
          { name: 'Vegetarian Breakfast', price: '£9.60', description: 'One vegetarian sausage, two eggs, grilled tomato, mushrooms, baked beans, two toast', vegetarian: true },
          { name: 'Brunch Breakfast Platter', price: '£12.00', description: 'Two eggs, two sausages, two bacon, grilled tomato, mushrooms, baked beans, two toast' },
          { name: 'Mega Breakfast', price: '£14.00', description: 'Three eggs, one sausage, one bacon, grilled tomato, mushrooms, baked beans, two hash browns, 2oz. burger, two toast' },
        ],
      },
      {
        title: 'American Breakfast',
        items: [
          { name: 'Lumberjack', price: '£11.00', description: 'Two eggs, three pancakes, one bacon, home made sausage, canadian maple syrup and clotted cream' },
          { name: 'All American', price: '£11.00', description: 'Two waffles, two eggs, two hash browns, one bacon, canadian maple syrup and clotted cream' },
          { name: 'French Toast Breakfast', price: '£11.00', description: 'Two thick slices of bread dipped in batter & fried to a golden brown, two eggs, two bacon, two sausage and canadian maple syrup' },
          { name: 'Pancakes Or Waffles', price: '£6.10', description: 'Two waffles or three scotch pancakes, served with canadian maple syrup and clotted cream' },
        ],
      },
      {
        title: 'Irish Breakfast',
        items: [
          { name: 'Full Paddy Breakfast', price: '£12.00', description: 'Two eggs, one sausage, one bacon, white puddings, black puddings, grilled tomato, mushrooms, baked beans, two slices of brown toast' },
          { name: 'Veggie Irish Breakfast', price: '£9.90', description: 'Two eggs, mushrooms, baked beans, two hash browns, grilled tomato, potato cakes, two slices of brown toast', vegetarian: true },
        ],
      },
      {
        title: 'Eggs Benedict & More',
        items: [
          { name: 'Eggs Benedict', price: '£9.90', description: 'Two halves of an english muffins topped with ham, two poached eggs, hollandaise sauce, served with grilled tomato and two hash browns' },
          { name: 'Eggs Royale', price: '£12.00', description: 'Two halves of an english muffins topped with smoked salmon, two poached eggs, hollandaise sauce, served with grilled tomato and two hash browns' },
          { name: '3 Scrambled Eggs On Two Toast', price: '£4.90', description: 'With real butter' },
          { name: '2 Poached Eggs On Toast With Avocado', price: '£5.90' },
          { name: 'Two Eggs On Two Toast', price: '£4.10' },
        ],
      },
    ],
    mains: [
      {
        title: 'Hamburgers',
        items: [
          { name: 'Parisienne Hamburger', price: '£8.30', description: 'Thick and juicy 100% pure beef burger in a 5" bun, served with chips and salad. With mayonnaise, tomato, pickled cucumber & lettuce', options: 'Regular (6oz) or Large (12oz)' },
          { name: 'Cheeseburger', price: '£9.50', description: 'Parisienne hamburger with 2 slices of cheddar cheese, served with chips and salad', options: 'Regular (6oz) or Large (12oz)' },
          { name: 'Chilli Burger', price: '£8.30', description: 'Parisienne hamburger smothered in spicy chilli sauce, served with chips and salad', options: 'Regular (6oz) or Large (12oz)' },
          { name: 'Burger Mama', price: '£10.70', description: 'Parisienne hamburger with 2 slices of cheddar cheese and sausage served with chips and salad', options: 'Regular (6oz) or Large (12oz)' },
        ],
      },
      {
        title: 'Chicken Dishes',
        items: [
          { name: 'Boston Chicken Burger', price: '£11.00', description: 'Grilled chicken in a bun with mayonnaise, lettuce & tomato, topped with italian salami & melted mozzarella cheese and pickled cucumber, served with chips' },
          { name: 'Chicken Fillet Burger', price: '£9.50', description: 'Grilled chicken in a bun with mayonnaise, lettuce & tomato, and pickled cucumber, served with chips' },
          { name: 'New Yorker Burger', price: '£11.00', description: 'Grilled chicken in a bun with mayonnaise, lettuce & tomato, topped with bacon & melted cheddar cheese and pickled cucumber, served with chips' },
          { name: 'Chicken Breast With Mushroom Sauce', price: '£11.00', description: 'Delicious chicken breast grilled and smothered in creamy mushroom sauce, served with chips and salad' },
          { name: 'Chicken Escalope', price: '£11.00', description: 'Crispy golden fried chicken breast served with chips and salad' },
        ],
      },
      {
        title: 'Grilled Wraps',
        items: [
          { name: 'Chicken Wrap', price: '£7.50', description: 'Roast chicken, roast peppers, mushrooms, cheddar cheese, basil olive oil sauce' },
          { name: 'Crispy Bacon Wrap', price: '£7.50', description: 'Bacon, roast peppers, fried onions, cheddar cheese, basil olive oil sauce' },
          { name: 'Pork Sausage Wrap', price: '£7.50', description: 'Sausage, roast peppers, fried onions, cheddar cheese, basil olive oil sauce' },
          { name: 'Chicken Escalope Wrap', price: '£7.50', description: 'Chicken escalope, roast peppers, mushrooms, cheddar cheese, basil olive oil sauce' },
          { name: 'Veggie Wrap', price: '£7.50', description: 'Avocados, roast peppers, mushrooms, cheddar cheese, basil olive oil sauce', vegetarian: true },
          { name: 'Falafel Hummus Wrap', price: '£7.50', description: 'Falafel, hummus and mixed salads', vegetarian: true },
        ],
      },
      {
        title: 'Pasta Dishes',
        items: [
          { name: 'Spaghetti Bolognese', price: '£8.20' },
          { name: 'Vegetarian Spaghetti', price: '£8.20', vegetarian: true, vegan: true },
          { name: 'Lasagna', price: '£8.20', description: 'With chips and salad' },
        ],
      },
      {
        title: 'Fish',
        items: [
          { name: 'Scampi', price: '£8.90', description: 'With chips and salad' },
        ],
      },
    ],
    starters: [
      {
        title: 'Starters & Short Orders',
        items: [
          { name: 'Tricolore Salad', price: '£6.50', description: 'Mozzarella cheese, avocado, tomato with french dressing', vegetarian: true },
          { name: 'Avocado Salad', price: '£6.50', description: 'Mixed salad with avocado, olives with french dressing', vegetarian: true },
        ],
      },
      {
        title: 'Omelettes',
        items: [
          { name: 'Miami Omelette', price: '£9.90', description: 'Three eggs, roasted chicken breast, cheddar cheese, roast peppers, served with chips and salad' },
          { name: 'Vegetarian Omelette', price: '£9.90', description: 'Three eggs, freshly chopped seasonal vegetables served with chips and salad', vegetarian: true },
          { name: 'Omelette Bella', price: '£9.90', description: 'Three eggs, crispy smoked bacon, roast peppers, cheddar cheese, served with chips and salad' },
          { name: 'Any Filling Omelette', price: '£8.50', description: 'Three eggs and a filling of your choice, served with chips and salad', options: 'Fillings: ham, bacon, cheddar cheese, mushrooms, tomato, roast peppers, onion (extra fillings, 70p each)' },
        ],
      },
      {
        title: 'Salads',
        items: [
          { name: 'Chicken Caesar Salad', price: '£9.20', description: 'Fresh seasonal vegetables topped with tender strips of roasted chicken, black olives, parmesan cheese and an anchovy, drizzled with caesar dressing' },
          { name: 'Italian Salad', price: '£9.20', description: 'Fresh seasonal vegetables topped with black olives, fresh peppers and mozzarella cheese, drizzled with french dressing' },
          { name: 'Greek Salad', price: '£9.20', description: 'Fresh seasonal vegetables topped with feta cheese, red onions black olives, with olive oil and a slice of lemon', vegetarian: true },
          { name: 'Chunk Tuna Salad', price: '£9.20', description: 'Fresh seasonal vegetables topped with tuna chunks, fresh peppers, sliced onion and pickled cucumber, drizzled with french dressing' },
          { name: 'House Salad', price: '£9.20', description: 'Fresh seasonal vegetables with tomato, cucumbers, carrot, red cabbage and choice of your toppings', options: 'Two toppings included: honey roast ham, cheddar cheese, mozzarella cheese, roast chicken strips, italian salami, prawn mayonnaise (extra toppings, £1.20 each)' },
        ],
      },
      {
        title: 'Baked & Jacket Potatoes',
        items: [
          { name: 'Over Filled Baked Potato', price: '£6.90', description: 'Served with salad (one filling)', options: 'Fillings: honey roast ham, cheddar cheese, baked beans, chicken, egg mayonnaise, mozzarella cheese, mushrooms (extra fillings, £1.20 each)' },
          { name: 'Baked Beans Jacket', price: '£6.90', description: 'With mixed salad' },
          { name: 'Cheddar Cheese Jacket', price: '£6.90', description: 'With mixed salad', vegetarian: true },
          { name: 'Tuna Mayonnaise Jacket', price: '£6.90', description: 'With mixed salad' },
          { name: 'Roast Chicken Jacket', price: '£6.90', description: 'With mixed salad' },
          { name: 'Prawn Mayonnaise Jacket', price: '£6.90', description: 'With mixed salad' },
        ],
      },
    ],
    drinks: [
      {
        title: 'Coffee',
        items: [
          { name: 'Espresso', price: '£1.90', options: 'Single' },
          { name: 'Macchiato', price: '£1.90', options: 'Single' },
          { name: 'Cappuccino', price: '£2.90' },
          { name: 'Café Latté', price: '£2.90' },
          { name: 'Flat White', price: '£2.90' },
          { name: 'Café Mocha', price: '£2.90' },
          { name: 'Americano', price: '£2.90' },
          { name: 'Iced Coffee', price: '£3.10' },
          { name: 'Iced Cappuccino', price: '£3.10' },
        ],
      },
      {
        title: 'Tea & Hot Drinks',
        items: [
          { name: 'Tea', price: '£1.20', options: 'Large' },
          { name: 'Lemon Tea', price: '£1.70' },
          { name: 'Chamomile Tea', price: '£1.70' },
          { name: 'Earl Grey Tea', price: '£1.70' },
          { name: 'Peppermint', price: '£1.70' },
          { name: 'Green Tea', price: '£1.70' },
          { name: 'Hot Chocolate', price: '£2.90' },
          { name: "Barry's Tea", price: '£2.50' },
          { name: 'Irish Coffee', price: '£5.50' },
        ],
      },
      {
        title: 'Cold Drinks',
        items: [
          { name: 'Coke, 7up, Fanta', price: '£1.40', options: 'Can' },
          { name: 'San Pellegrino', price: '£1.60', options: 'Can' },
          { name: 'Red Bull', price: '£2.00', options: 'Can' },
          { name: 'Coke, Diet Coke, Lucozade, Oasis, Iced Tea', price: '£1.90', options: 'Bottles' },
          { name: 'Mineral Water', price: '£1.20' },
          { name: 'Fresh Orange Juice', price: '£3.50' },
          { name: 'Fresh Apple Juice', price: '£3.50' },
          { name: 'Mixed Fruit Juice', price: '£3.50' },
        ],
      },
      {
        title: 'Milkshakes',
        items: [
          { name: 'Banana Milkshake', price: '£4.50' },
          { name: 'Chocolate Milkshake', price: '£4.50' },
          { name: 'Strawberry Milkshake', price: '£4.50' },
          { name: 'Pineapple Milkshake', price: '£4.50' },
          { name: 'Vanilla Milkshake', price: '£4.50' },
        ],
      },
    ],
    extras: [
      {
        title: 'Add-Ons',
        items: [
          { name: '3 Pancakes', price: '£2.40' },
          { name: '2 Waffles', price: '£2.40' },
          { name: 'Canadian Maple Syrup', price: '£1.80' },
          { name: 'Clotted Cream', price: '£1.80' },
          { name: 'Jam/Marmalade', price: '£0.30' },
          { name: 'Marmite', price: '£0.30' },
          { name: '1 Egg', price: '£1.20' },
          { name: '1 Sausage', price: '£1.20' },
          { name: '1 Bacon', price: '£1.20' },
          { name: '1 Vegetarian Sausage', price: '£1.20' },
          { name: '2 Black Puddings', price: '£1.20' },
          { name: '3 White Puddings', price: '£1.20' },
          { name: '2oz Burger (No Bun)', price: '£1.20' },
          { name: 'Baked Beans', price: '£1.20' },
          { name: 'Mushrooms', price: '£1.20' },
          { name: 'Grilled Tomato', price: '£1.20' },
          { name: '2 Toasts', price: '£1.20' },
          { name: '2 Bread Slices', price: '£1.20' },
          { name: '2 Fried Slices', price: '£1.20' },
          { name: 'Half Avocado', price: '£1.80' },
          { name: '2 Hash Browns', price: '£2.00' },
          { name: 'Chips', price: '£2.00' },
          { name: '2 French Toasts', price: '£3.60' },
        ],
      },
      {
        title: 'Sides',
        items: [
          { name: 'Portion Of Chips', price: '£2.90' },
          { name: 'Ham, Egg & Chips', price: '£4.90' },
          { name: '2 Burgers, Egg & Chips', price: '£5.60' },
          { name: 'Two Toast Portion', price: '£1.30', options: 'White or brown' },
        ],
      },
    ],
  };

  const tabs = [
    { id: 'breakfast', label: 'Breakfast', icon: Egg },
    { id: 'mains', label: 'Mains', icon: UtensilsCrossed },
    { id: 'starters', label: 'Starters & Salads', icon: Salad },
    { id: 'drinks', label: 'Drinks', icon: Coffee },
    { id: 'extras', label: 'Extras & Sides', icon: Wine },
  ];

  return (
    <section ref={sectionRef} id="menu" className="py-16 bg-gradient-to-b from-white to-gold-50/30 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-gold-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-gold-300 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold-600 font-elegant text-lg tracking-widest uppercase mb-2 block">
            savor
          </span>
          <h2 className="text-5xl md:text-7xl font-display text-gold-900 mb-6 tracking-tight">
            Our Menu
          </h2>
          <div className="w-24 h-0.5 bg-gold-500 mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-elegant leading-relaxed">
            From breakfast to dinner, we offer an exquisite selection of French-inspired dishes
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {tabs.map((tab, index) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 font-sans text-sm tracking-wide ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-gold-700 to-gold-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gold-50 border border-gold-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Menu Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {menuData[activeTab].map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="bg-white rounded-2xl shadow-xl p-8 border border-gold-100 hover:shadow-2xl transition-shadow duration-300"
            >
              <h3 className="text-2xl font-display text-gold-900 mb-6 border-b border-gold-200 pb-3">
                {category.title}
              </h3>
              <div className="space-y-5">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={itemIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: categoryIndex * 0.1 + itemIndex * 0.05 }}
                    className="group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-start gap-2 flex-1">
                        <h4 className="font-sans font-medium text-gray-900 group-hover:text-gold-700 transition-colors">
                          {item.name}
                        </h4>
                        {(item.vegetarian || item.vegan) && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full whitespace-nowrap">
                            {item.vegan ? 'Ve' : 'V'}
                          </span>
                        )}
                      </div>
                      {item.price && (
                        <span className="font-sans font-semibold text-gold-700 ml-4 whitespace-nowrap">
                          {item.price}
                        </span>
                      )}
                    </div>
                    {item.description && (
                      <p className="text-sm text-gray-600 leading-relaxed mb-1">
                        {item.description}
                      </p>
                    )}
                    {item.options && (
                      <p className="text-xs text-gray-500 italic">
                        {item.options}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-gray-500 font-sans">
            <span className="inline-flex items-center gap-2 mr-4">
              <span className="w-3 h-3 bg-green-100 rounded-full border border-green-300"></span>
              <span className="text-xs">V = Vegetarian</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 bg-green-100 rounded-full border border-green-300"></span>
              <span className="text-xs">Ve = Vegan</span>
            </span>
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Please inform staff of any dietary requirements or allergies
          </p>
        </motion.div>

        {/* Order Online Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
          className="text-center mt-12"
        >
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            href="https://www.just-eat.co.uk/restaurants-cafeparisienne-clapham/menu"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-gold-700 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white rounded-sm transition-all duration-500 font-sans text-sm tracking-widest uppercase shadow-lg hover:shadow-2xl transform hover:-translate-y-1"
          >
            Order Online via Just Eat
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

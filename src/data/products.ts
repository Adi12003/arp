import { Category, Product, Review, FAQItem } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'all',
    name: 'All Items',
    iconName: 'LayoutGrid',
    description: 'Explore our full range of grocery essentials',
    colorClass: 'from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
  },
  {
    id: 'fruits-veg',
    name: 'Fruits & Vegetables',
    iconName: 'Apple',
    description: 'Fresh from the farms to your kitchen',
    colorClass: 'from-green-500/10 to-emerald-500/10 text-green-600 dark:text-green-400 border-green-500/20'
  },
  {
    id: 'dairy-eggs',
    name: 'Dairy, Bread & Eggs',
    iconName: 'Milk',
    description: 'Daily fresh milk, butter, cheeses, and eggs',
    colorClass: 'from-sky-500/10 to-blue-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20'
  },
  {
    id: 'snacks-munchies',
    name: 'Snacks & Munchies',
    iconName: 'Cookie',
    description: 'Crisps, premium nuts, and treat bars',
    colorClass: 'from-amber-500/10 to-orange-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
  },
  {
    id: 'beverages',
    name: 'Cold Drinks & Beverages',
    iconName: 'CupSoda',
    description: 'Fresh juices, cold brews, and sodas',
    colorClass: 'from-red-500/10 to-rose-500/10 text-red-600 dark:text-red-400 border-red-500/20'
  },
  {
    id: 'bakery',
    name: 'Bakery & Continental',
    iconName: 'Croissant',
    description: 'Freshly baked sourdough, croissants, and cookies',
    colorClass: 'from-yellow-600/10 to-amber-700/10 text-yellow-700 dark:text-yellow-400 border-yellow-600/20'
  },
  {
    id: 'personal-care',
    name: 'Personal Care & Beauty',
    iconName: 'Sparkles',
    description: 'Organic skin cleansers and hair care products',
    colorClass: 'from-purple-500/10 to-fuchsia-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20'
  },
  {
    id: 'household',
    name: 'Household Essentials',
    iconName: 'Sparkle',
    description: 'Eco-friendly detergents and sanitizing sprays',
    colorClass: 'from-teal-500/10 to-cyan-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20'
  }
];

export const PRODUCTS: Product[] = [
  // Fruits & Vegetables
  {
    id: 'fv-1',
    name: 'Organic Royal Gala Apples',
    category: 'fruits-veg',
    price: 4.49,
    discountPrice: 3.89,
    quantityUnit: '1 kg (approx. 5-6 pcs)',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 142,
    isBestSeller: true,
    isDailyEssential: true,
    description: 'Sweet, crisp, and nutrient-rich Gala apples imported from certified organic orchards. Perfect for snacks, baking, or fresh morning juices.',
    inStock: true
  },
  {
    id: 'fv-2',
    name: 'Fresh Cavendish Bananas',
    category: 'fruits-veg',
    price: 1.99,
    quantityUnit: '1 dozen (approx. 1.2 kg)',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    reviewsCount: 210,
    isBestSeller: true,
    isDailyEssential: true,
    description: 'Premium golden bananas, picked at the perfect stage of ripening. Creamy, delicious, and rich in potassium for immediate energy boosts.',
    inStock: true
  },
  {
    id: 'fv-3',
    name: 'Organic Baby Spinach Leaves',
    category: 'fruits-veg',
    price: 2.79,
    discountPrice: 2.19,
    quantityUnit: '250 g pack',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 88,
    isBestSeller: false,
    isDailyEssential: true,
    description: 'Tender baby spinach leaves triple-washed and ready to eat. Packed in a breathable eco-friendly tub to retain high crispness and vitamins.',
    inStock: true
  },
  {
    id: 'fv-4',
    name: 'Vine-Ripened Truss Tomatoes',
    category: 'fruits-veg',
    price: 3.29,
    quantityUnit: '500 g',
    image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=600&auto=format&fit=crop&q=80',
    rating: 4.5,
    reviewsCount: 95,
    isBestSeller: false,
    isDailyEssential: true,
    description: 'Sweet, juicy tomatoes picked freshly with the vine attached to lock in that genuine garden-fresh fragrance and sweet culinary flavor.',
    inStock: true
  },
  {
    id: 'fv-5',
    name: 'Fresh Red Sweet Onions',
    category: 'fruits-veg',
    price: 2.29,
    discountPrice: 1.89,
    quantityUnit: '1 kg',
    image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=600&auto=format&fit=crop&q=80',
    rating: 4.4,
    reviewsCount: 120,
    isBestSeller: false,
    isDailyEssential: true,
    description: 'Mildly sweet and tangy, dry-skin onions sourced directly from local cooperatives. Excellent as base aromatics, salads, or deep-roasted sides.',
    inStock: true
  },

  // Dairy, Bread & Eggs
  {
    id: 'de-1',
    name: 'Grass-Fed Whole Milk 3.5%',
    category: 'dairy-eggs',
    price: 2.99,
    discountPrice: 2.49,
    quantityUnit: '1 L glass bottle',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 312,
    isBestSeller: true,
    isDailyEssential: true,
    description: 'Pure pasteurized whole milk from grass-fed cows, bottled in sustainable returnable glass to guarantee a creamy, unmodified taste.',
    inStock: true
  },
  {
    id: 'de-2',
    name: 'Free-Range Brown Eggs',
    category: 'dairy-eggs',
    price: 4.59,
    quantityUnit: '12 pcs carton',
    image: 'https://images.unsplash.com/photo-1516448620398-c5f44bf9f441?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 185,
    isBestSeller: true,
    isDailyEssential: true,
    description: 'Rich, deep golden-yolk eggs from hens raised outdoors on pesticide-free pastures. Carefully packed in protective recycled cartons.',
    inStock: true
  },
  {
    id: 'de-3',
    name: 'Organic Greek Style Yogurt',
    category: 'dairy-eggs',
    price: 3.89,
    discountPrice: 3.29,
    quantityUnit: '400 g tub',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 104,
    isBestSeller: false,
    isDailyEssential: false,
    description: 'Thick, silky-smooth strained Greek yogurt. Naturally rich in gut-healthy probiotics and calcium, with no added starches or artificial sweetening.',
    inStock: true
  },
  {
    id: 'de-4',
    name: 'Traditional Creamy Salted Butter',
    category: 'dairy-eggs',
    price: 4.29,
    quantityUnit: '250 g foil',
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    reviewsCount: 76,
    isBestSeller: false,
    isDailyEssential: true,
    description: 'Slow-churned premium country butter with a dash of fine hand-harvested sea salt. Brings incredible flaky texture to all bakes and toasts.',
    inStock: true
  },

  // Snacks & Munchies
  {
    id: 'sn-1',
    name: 'Slow-Cooked Sea Salt Potato Chips',
    category: 'snacks-munchies',
    price: 3.19,
    discountPrice: 2.69,
    quantityUnit: '150 g',
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 228,
    isBestSeller: true,
    isDailyEssential: false,
    description: 'Hand-cooked thicker cut potato chips dusted with crushed natural sea salt. Made in batches with sunflower oil to produce that satisfying premium crunch.',
    inStock: true
  },
  {
    id: 'sn-2',
    name: 'Roasted & Salted Premium Almonds',
    category: 'snacks-munchies',
    price: 6.99,
    quantityUnit: '200 g bag',
    image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6cd9?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 154,
    isBestSeller: false,
    isDailyEssential: false,
    description: 'Crisp Californian almonds dry-roasted to sweet perfection. An excellent fiber-rich, high-protein keto-friendly snacking choice.',
    inStock: true
  },
  {
    id: 'sn-3',
    name: '70% Dark Chocolate Single-Origin',
    category: 'snacks-munchies',
    price: 4.49,
    discountPrice: 3.79,
    quantityUnit: '100 g bar',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 162,
    isBestSeller: true,
    isDailyEssential: false,
    description: 'Artisanal dark chocolate bar crafted using single-origin Ecuadorian cacao. Intense fruity undertones balanced with organic cane sugar.',
    inStock: true
  },

  // Beverages
  {
    id: 'bv-1',
    name: 'Cold-Pressed Sweet Orange Juice',
    category: 'beverages',
    price: 4.99,
    discountPrice: 4.19,
    quantityUnit: '1 L',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 198,
    isBestSeller: true,
    isDailyEssential: true,
    description: '100% pure cold-pressed juice from sun-ripened Valencia oranges. No added waters, preservatives, or concentrates. Tastes like a fresh morning squeeze.',
    inStock: true
  },
  {
    id: 'bv-2',
    name: 'Organic Coconut Water',
    category: 'beverages',
    price: 2.49,
    quantityUnit: '330 ml carton',
    image: 'https://images.unsplash.com/photo-1543362906-acfc16c67564?w=600&auto=format&fit=crop&q=80',
    rating: 4.5,
    reviewsCount: 132,
    isBestSeller: false,
    isDailyEssential: false,
    description: 'Refreshingly crisp coconut water sourced from organic green coconuts. Excellent natural electrolyte recovery drink without added sugar.',
    inStock: true
  },
  {
    id: 'bv-3',
    name: 'Vanilla Infused Cold Brew Coffee',
    category: 'beverages',
    price: 3.99,
    discountPrice: 3.49,
    quantityUnit: '250 ml can',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 147,
    isBestSeller: true,
    isDailyEssential: false,
    description: 'Single-origin Arabica coffee steeped slowly in cold spring water for 18 hours, infused with pure Madagascar vanilla extract. Smooth, zero-bitterness energy.',
    inStock: true
  },

  // Bakery
  {
    id: 'bk-1',
    name: 'Artisanal Sourdough Bread Loaf',
    category: 'bakery',
    price: 4.89,
    quantityUnit: '450 g loaf',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 166,
    isBestSeller: true,
    isDailyEssential: true,
    description: 'Naturally fermented for 24 hours using a 50-year-old active starter culture. Thick, beautifully blistered crust and a wonderfully springy, sour crumb.',
    inStock: true
  },
  {
    id: 'bk-2',
    name: 'All-Butter Flaky Croissants',
    category: 'bakery',
    price: 5.49,
    discountPrice: 4.69,
    quantityUnit: '4 pcs box',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    reviewsCount: 89,
    isBestSeller: false,
    isDailyEssential: false,
    description: 'Authentic French-style croissants layered with sweet churned Normandy butter. Heat for 3 minutes for a crispy, melt-in-the-mouth, flaky breakfast.',
    inStock: true
  },

  // Personal Care
  {
    id: 'pc-1',
    name: 'Organic Aloe Vera & Tea Tree Wash',
    category: 'personal-care',
    price: 8.99,
    discountPrice: 7.49,
    quantityUnit: '150 ml bottle',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 92,
    isBestSeller: false,
    isDailyEssential: false,
    description: 'Gentle clarifying daily cleanser formulated with cold-pressed aloe vera gel and pure antibacterial tea tree oil. Preserves skins natural oil balance.',
    inStock: true
  },
  {
    id: 'pc-2',
    name: 'Sulfate-Free Herbal Argan Shampoo',
    category: 'personal-care',
    price: 11.99,
    quantityUnit: '300 ml pump',
    image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 114,
    isBestSeller: true,
    isDailyEssential: false,
    description: 'Nourishing botanical hair cleanser enriched with cold-pressed Moroccan Argan Oil and structural herbal proteins. Protects dry follicles and adds radiant shine.',
    inStock: true
  },

  // Household
  {
    id: 'hh-1',
    name: 'Lavender Eco-Liquid Detergent',
    category: 'household',
    price: 12.49,
    discountPrice: 10.99,
    quantityUnit: '1.5 L bottle',
    image: 'https://images.unsplash.com/photo-1610557892470-76d74cd12201?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 110,
    isBestSeller: true,
    isDailyEssential: false,
    description: 'Plant-derived surfactants that toughly eliminate food and grass stains on clothes without polluting water streams. Scented with organic lavender oils.',
    inStock: true
  },
  {
    id: 'hh-2',
    name: 'Citrus Surface Sanitizing Spray',
    category: 'household',
    price: 4.29,
    quantityUnit: '500 ml spray',
    image: 'https://images.unsplash.com/photo-1585421514738-ee1630e06f2d?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    reviewsCount: 82,
    isBestSeller: false,
    isDailyEssential: true,
    description: 'Naturally disinfectant spray powered by cold-extracted citrus limonene. Instantly eliminates 99.9% of bacteria on tabletops and kitchen counters.',
    inStock: true
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r-1',
    userName: 'Samantha Miller',
    rating: 5,
    comment: 'QuickCart literally changed my morning routine. I realized we were out of organic milk and berries at 7:30 AM, and by 7:45 AM it was sitting on my counter. Unbelievably fast and pristine quality!',
    date: 'June 28, 2026',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'r-2',
    userName: 'Marcus Sterling',
    rating: 5,
    comment: 'The quality of vegetables is actually better than what I select myself at the local supermarket. They are perfectly chilled, extremely fresh, and the packing is fully recyclable. 10/10 recommend!',
    date: 'June 25, 2026',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'r-3',
    userName: 'Elena Rostova',
    rating: 4,
    comment: 'The app is intuitive and fast. I love the real-time tracking panel—watching the delivery partner on the live progress map adds so much peace of mind. Only wish they had more varieties of sourdough!',
    date: 'June 24, 2026',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'How does QuickCart deliver groceries in under 15 minutes?',
    answer: 'We operate a network of micro-fulfillment centers (dark stores) strategically located in every neighborhood we serve. Since your order is received and packed by dedicated, high-efficiency warehouse staff within 2-3 minutes, our local delivery partners only have a short 1-2 mile commute directly to your doorstep.'
  },
  {
    question: 'Is there a minimum order value or delivery charge?',
    answer: 'There is no strict minimum order value! We offer FREE delivery on all orders above $15.00. For orders below that amount, a small nominal delivery support fee of $1.99 applies.'
  },
  {
    question: 'How do you guarantee the freshness of fruits, vegetables, and dairy?',
    answer: 'Our fulfillment centers maintain rigorous multi-zone temperature controls (chilled, frozen, ambient). We receive fresh supply shipments from organic farms every single morning. Items that do not pass our strict fresh-inspections are immediately recycled, and we never restock fresh produce overnight.'
  },
  {
    question: 'What happens if an item is damaged or missing?',
    answer: 'QuickCart is fully committed to absolute satisfaction. If any item is damaged, squashed, or missing, simply tap "Request Refund" in your active order screen within 24 hours. We will instantly issue a credit refund back to your payment card or original wallet—no long questioning required!'
  },
  {
    question: 'Are payments secure and which payment options do you support?',
    answer: 'Absolutely. All transactions on QuickCart are fully encrypted using 256-bit SSL protocols. We accept all major Credit/Debit Cards, Google Pay, Apple Pay, secure instant UPI networks, and Net Banking.'
  }
];

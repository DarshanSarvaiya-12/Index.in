```react
import React, { useState, useEffect, useMemo } from 'react';
// WHY WE USE THIS (lucide-react):
// Provides lightweight, scalable vector icons that enhance visual hierarchy and affordance
// without loading bulky icon sprite sheets or slowing down mobile performance.
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Eye,
  Check,
  CheckCircle2,
  ArrowRight,
  Search,
  SlidersHorizontal,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles
} from 'lucide-react';

/**
 * ============================================================================
 * FIREBASE INTEGRATION BLUEPRINT
 * ============================================================================
 * WHY WE USE THIS:
 * Below is the modular configuration blueprint for Firebase (v10+ / modern modular SDK).
 * When you are ready to connect to Firebase Firestore & Firebase Auth, uncomment
 * this configuration and initialize your services here.
 * 
 * import { initializeApp } from 'firebase/app';
 * import { getFirestore, collection, getDocs, addDoc } from 'firebase/firestore';
 * 
 * const firebaseConfig = {
 *   apiKey: "YOUR_API_KEY",
 *   authDomain: "hyunwears-store.firebaseapp.com",
 *   projectId: "hyunwears-store",
 *   storageBucket: "hyunwears-store.appspot.com",
 *   messagingSenderId: "SENDER_ID",
 *   appId: "APP_ID"
 * };
 * 
 * export const firebaseApp = initializeApp(firebaseConfig);
 * export const db = getFirestore(firebaseApp);
 */

// ============================================================================
// MOCK T-SHIRT INVENTORY DATA
// ============================================================================
// WHY WE USE THIS:
// Represents the initial normalized product catalog that matches the schema
// you will store inside Firebase Firestore's "products" collection.
const INITIAL_PRODUCTS = [
  {
    id: 'hw-01',
    name: 'Minimalist Tokyo Heavyweight Tee',
    price: 500,
    category: 'Oversized',
    description: 'Crafted from 240 GSM combed cotton. Boxy drop-shoulder silhouette tailored for all-day breathability and clean everyday streetwear styling.',
    colors: [
      { name: 'Pure White', hex: '#FFFFFF', border: '#E2E8F0' },
      { name: 'Onyx Black', hex: '#111827', border: '#111827' },
      { name: 'Sage Green', hex: '#84937F', border: '#84937F' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    defaultColor: 'Pure White',
    defaultSize: 'M',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
    stock: 24,
  },
  {
    id: 'hw-02',
    name: 'Vintage Acid Washed Crewneck',
    price: 650,
    category: 'Vintage',
    description: 'Pre-shrunk vintage mineral dye tee with ribbed collar detailing. Soft-touch organic weave that gives an authentic retro aesthetic.',
    colors: [
      { name: 'Charcoal Wash', hex: '#374151', border: '#374151' },
      { name: 'Faded Sand', hex: '#D6C7B2', border: '#D6C7B2' },
      { name: 'Dusty Slate', hex: '#64748B', border: '#64748B' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    defaultColor: 'Charcoal Wash',
    defaultSize: 'L',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80',
    stock: 18,
  },
  {
    id: 'hw-03',
    name: 'Korean Essential Boxy Fit Tee',
    price: 500,
    category: 'Essential',
    description: 'Signature Seoul street cut with reinforced double-needle hem. Crisp neckline retention even after multiple machine washes.',
    colors: [
      { name: 'Oatmeal Heather', hex: '#E5E0D8', border: '#D3CCC2' },
      { name: 'Pure White', hex: '#FFFFFF', border: '#E2E8F0' },
      { name: 'Midnight Navy', hex: '#1E293B', border: '#1E293B' }
    ],
    sizes: ['M', 'L', 'XL'],
    defaultColor: 'Oatmeal Heather',
    defaultSize: 'M',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
    stock: 35,
  },
  {
    id: 'hw-04',
    name: 'Artisan Typography Graphic Tee',
    price: 550,
    category: 'Graphic',
    description: 'Subtle high-density screen print front motif. Breathable 100% ring-spun organic jersey that resists fading and cracking.',
    colors: [
      { name: 'Warm Cream', hex: '#FDFBF7', border: '#E7E5E4' },
      { name: 'Onyx Black', hex: '#111827', border: '#111827' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    defaultColor: 'Warm Cream',
    defaultSize: 'L',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80',
    stock: 12,
  },
  {
    id: 'hw-05',
    name: 'Modern Earth Tone Waffle Tee',
    price: 700,
    category: 'Textured',
    description: 'Micro-thermal waffle knit providing subtle three-dimensional texture. Moisture-wicking and comfortable across all seasonal temperatures.',
    colors: [
      { name: 'Earthy Clay', hex: '#A76D56', border: '#A76D56' },
      { name: 'Olive Drab', hex: '#5A6351', border: '#5A6351' },
      { name: 'Muted Cloud', hex: '#F1F5F9', border: '#E2E8F0' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    defaultColor: 'Earthy Clay',
    defaultSize: 'M',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80',
    stock: 20,
  },
  {
    id: 'hw-06',
    name: 'Raw Edge Slub Cotton Tee',
    price: 500,
    category: 'Essential',
    description: 'Textured slub yarns woven for a casual artisanal drape. Styled with minimalist rolled sleeve trim and clean back-neck binding.',
    colors: [
      { name: 'Pure White', hex: '#FFFFFF', border: '#E2E8F0' },
      { name: 'Slate Gray', hex: '#64748B', border: '#64748B' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    defaultColor: 'Pure White',
    defaultSize: 'M',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=800&q=80',
    stock: 15,
  }
];

export default function App() {
  // ============================================================================
  // APPLICATION STATE HOOKS
  // ============================================================================

  // WHY WE USE THIS:
  // products state manages inventory dynamically. When connecting to Firebase,
  // we will replace this initial array with snapshot data fetched from Firestore.
  const [products] = useState(INITIAL_PRODUCTS);

  // WHY WE USE THIS:
  // cart state persists selected items, specific sizes, colors, and quantities.
  // Initialized with localStorage for seamless user sessions even on mobile refresh.
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('hyunwears_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // WHY WE USE THIS:
  // Tracks whether the cart slide-over drawer is open or closed.
  const [isCartOpen, setIsCartOpen] = useState(false);

  // WHY WE USE THIS:
  // Holds the product currently being inspected in the "View" preview modal.
  // Set to null when modal is closed.
  const [viewProduct, setViewProduct] = useState(null);

  // WHY WE USE THIS:
  // Holds the product currently opened in the "Select" modal for choosing size/color.
  const [selectProduct, setSelectProduct] = useState(null);

  // Temporary selection configuration when using the 'Select' modal
  const [tempSelection, setTempSelection] = useState({ size: 'M', color: '' });

  // WHY WE USE THIS:
  // Category filter state allows fast in-memory switching without page reloads.
  const [activeCategory, setActiveCategory] = useState('All');

  // Search keyword state for responsive product lookups
  const [searchQuery, setSearchQuery] = useState('');

  // WHY WE USE THIS:
  // Toast notifications give non-blocking, pleasant feedback without using browser alert().
  const [toastMessage, setToastMessage] = useState(null);

  // Checkout order submission modal state
  const [isCheckoutCompleted, setIsCheckoutCompleted] = useState(false);

  // ============================================================================
  // SIDE EFFECTS & LIFECYCLE
  // ============================================================================

  // WHY WE USE THIS:
  // Automatically persists cart updates to browser local storage so user items
  // are never lost if the phone switches browser tabs.
  useEffect(() => {
    try {
      localStorage.setItem('hyunwears_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('LocalStorage write error', e);
    }
  }, [cart]);

  // WHY WE USE THIS:
  // Locks the background screen scroll when any modal or the cart drawer is open.
  useEffect(() => {
    if (isCartOpen || viewProduct || selectProduct || isCheckoutCompleted) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen, viewProduct, selectProduct, isCheckoutCompleted]);

  // ============================================================================
  // HANDLERS & BUSINESS LOGIC
  // ============================================================================

  // WHY WE USE THIS:
  // Helper to show modern animated notification banners instead of intrusive alert() popups.
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // WHY WE USE THIS:
  // Calculates total number of items in the cart for the cart badge indicator.
  const totalCartCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  // WHY WE USE THIS:
  // Calculates grand total price of all items in cart.
  const cartSubtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [cart]);

  // WHY WE USE THIS:
  // Filters catalog based on active category and user search term in real-time.
  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      const matchesCategory =
        activeCategory === 'All' || prod.category === activeCategory;
      const matchesSearch = prod.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase().trim());
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery]);

  // WHY WE USE THIS:
  // Adds or merges an item in the cart, keying unique combinations of (ID + Size + Color).
  const handleAddToCart = (product, size, colorName) => {
    const finalSize = size || product.defaultSize;
    const finalColor = colorName || product.defaultColor;
    const cartItemId = `${product.id}-${finalSize}-${finalColor}`;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.cartId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [
        ...prevCart,
        {
          cartId: cartItemId,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          size: finalSize,
          color: finalColor,
          quantity: 1
        }
      ];
    });

    triggerToast(`Added "${product.name}" (${finalSize} / ${finalColor}) to Cart!`);
  };

  // WHY WE USE THIS:
  // Increments item count inside the cart drawer.
  const handleIncreaseQty = (cartId) => {
    setCart((prev) =>
      prev.map((item) =>
        item.cartId === cartId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // WHY WE USE THIS:
  // Decrements item count or removes the item if quantity drops to zero.
  const handleDecreaseQty = (cartId) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartId === cartId) {
            return { ...item, quantity: item.quantity - 1 };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  // WHY WE USE THIS:
  // Explicitly deletes an entire line item from cart.
  const handleRemoveFromCart = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
    triggerToast('Item removed from cart.');
  };

  // WHY WE USE THIS (Direct BUY Button Action):
  // Immediately adds the selected or default item to cart and slides the checkout drawer open.
  const handleBuyNow = (product) => {
    handleAddToCart(product, product.defaultSize, product.defaultColor);
    setIsCartOpen(true);
  };

  // WHY WE USE THIS (Direct SELECT Button Action):
  // Opens customizable modal for user to inspect colors & sizes before committing to cart.
  const handleOpenSelectModal = (product) => {
    setSelectProduct(product);
    setTempSelection({
      size: product.defaultSize,
      color: product.defaultColor
    });
  };

  // WHY WE USE THIS (Mock Order Submission):
  // Simulates final order checkout and clears cart without page reload.
  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setIsCheckoutCompleted(true);
    setCart([]);
    setIsCartOpen(false);
  };

  return (
    // WHY WE USE THIS (Root Container):
    // Sets strict Roboto font for all body content, beautiful light-mode background (#FBFBFC),
    // and crisp high-contrast text color for mobile readability.
    <div
      className="min-h-screen bg-[#FBFBFC] text-slate-800 flex flex-col antialiased selection:bg-slate-200"
      style={{ fontFamily: 'Roboto, sans-serif' }}
    >
      {/* ==================================================================== */}
      {/* TOAST NOTIFICATION BANNER */}
      {/* ==================================================================== */}
      {/* WHY WE USE THIS:
          Provides immediate visual feedback when an item is bought or added,
          avoiding the disruptive window.alert() interface. */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 max-w-sm w-auto bg-slate-900 text-white text-xs md:text-sm px-4 py-3 rounded-lg shadow-xl flex items-center gap-2 border border-slate-700 animate-fade-in transition-all">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TOP NAVIGATION BAR */}
      {/* ==================================================================== */}
      {/* WHY WE USE THIS:
          Sticky navigation header with high blur keeps brand recognition fixed
          while shopping and guarantees one-tap cart access on mobile devices. */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between">
          
          {/* Brand Name strictly in Georgia font as requested */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="text-2xl sm:text-3xl tracking-tight text-slate-900 font-normal hover:opacity-85 transition-opacity"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              HyunWears
            </a>
            <span className="hidden sm:inline-block text-[11px] uppercase tracking-widest text-slate-400 font-semibold px-2 py-0.5 border border-slate-200 rounded-sm">
              Apparel
            </span>
          </div>

          {/* Quick Search & Cart Section */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search Input Bar */}
            <div className="relative hidden md:block w-48 lg:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search t-shirts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-100 border border-transparent rounded-md focus:bg-white focus:border-slate-300 focus:outline-none transition-all"
              />
            </div>

            {/* Cart Button at Upper Right Side */}
            {/* WHY WE USE THIS:
                Interactive button triggers the full cart slide-over with badge count. */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping cart"
              className="relative p-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 active:scale-95 transition-all text-slate-800 flex items-center justify-center shadow-xs"
            >
              <ShoppingBag className="w-5 h-5 text-slate-900 stroke-[1.8]" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 bg-slate-900 text-white text-[11px] font-bold rounded-full flex items-center justify-center px-1.5 shadow-sm animate-pulse">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* HERO / BRAND HIGHLIGHT BANNER */}
      {/* ==================================================================== */}
      {/* WHY WE USE THIS:
          Establishes aesthetic minimalism, sets the light tone, and explains product ethos
          without cluttering the view. */}
      <section className="bg-gradient-to-b from-white to-slate-50 border-b border-slate-200/60 pt-8 pb-10 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2">
            Signature Cotton Collection
          </p>
          <h1
            className="text-3xl sm:text-5xl text-slate-900 font-normal tracking-tight mb-3"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Refined Everyday T-Shirts
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto font-light leading-relaxed">
            Engineered silhouettes in breathable heavyweight weave. Designed for modern life with minimalist aesthetics.
          </p>

          {/* Quick Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {['All', 'Essential', 'Oversized', 'Vintage', 'Textured', 'Graphic'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs px-3.5 py-1.5 rounded-full transition-all font-medium ${
                  activeCategory === cat
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* MAIN PRODUCTS GRID SECTION */}
      {/* ==================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Mobile Search Bar for small screens */}
        <div className="mb-6 md:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search t-shirts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-md focus:border-slate-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Section title & product counter */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 tracking-tight">
              {activeCategory === 'All' ? 'All T-Shirts' : `${activeCategory} Collection`}
            </h2>
            <p className="text-xs text-slate-500">
              Showing {filteredProducts.length} curated designs
            </p>
          </div>
        </div>

        {/* Catalog Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-200 p-8">
            <SlidersHorizontal className="w-10 h-10 mx-auto text-slate-300 mb-3" />
            <p className="text-base font-medium text-slate-700">No t-shirts found</p>
            <p className="text-xs text-slate-400 mt-1">
              Try adjusting your search query or switching category filter.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-medium bg-slate-900 text-white rounded-md hover:bg-slate-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Responsive Product Card Grid: 1 col on mobile, 2 on tablet, 3 on desktop */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProducts.map((product) => (
              /* ========================================================== */
              /* T-SHIRT CARD COMPONENT                                     */
              /* ========================================================== */
              // WHY WE USE THIS:
              // Encapsulates individual item presentation following every requested rule:
              // 1. T-shirt Image
              // 2. Row with left side name and right side primary price (e.g., 500)
              // 3. NO secondary discount text
              // 4. Bottom row with 3 rectangle buttons: View, Buy, Select
              <div
                key={product.id}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between"
              >
                {/* 1. T-shirt Image Display */}
                <div className="relative w-full aspect-[4/5] bg-slate-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  {/* Subtle category badge on photo */}
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-slate-700 text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded shadow-2xs">
                    {product.category}
                  </span>
                </div>

                {/* 2. Content Section: Left side Name, Right side Price */}
                {/* Note: Strictly primary price text (e.g., '500') with NO secondary discount tags */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <h3 className="text-sm sm:text-base font-medium text-slate-900 leading-snug">
                      {product.name}
                    </h3>
                    <div className="text-right shrink-0">
                      {/* Strictly primary price without secondary discount or strike-through text */}
                      <span className="text-base sm:text-lg font-semibold text-slate-900">
                        ₹{product.price}
                      </span>
                    </div>
                  </div>

                  {/* Available Color Swatches Preview */}
                  <div className="flex items-center gap-1.5 mb-4">
                    <span className="text-[11px] text-slate-400 mr-1">Colors:</span>
                    {product.colors.map((c, i) => (
                      <span
                        key={i}
                        className="w-3.5 h-3.5 rounded-full inline-block border"
                        style={{ backgroundColor: c.hex, borderColor: c.border }}
                        title={c.name}
                      />
                    ))}
                    <span className="text-[11px] text-slate-400 ml-auto">
                      Sizes: {product.sizes.join(', ')}
                    </span>
                  </div>

                  {/* 3. Bottom Side: 3 Rectangular Buttons (View, Buy, Select) */}
                  {/* WHY WE USE THIS:
                      Provides explicit user choice with clear rectangular touch targets on mobile */}
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
                    {/* BUTTON 1: View (Opens details preview modal) */}
                    <button
                      type="button"
                      onClick={() => setViewProduct(product)}
                      className="w-full py-2.5 px-2 bg-white text-slate-800 text-xs font-semibold rounded-none border border-slate-300 hover:bg-slate-50 active:bg-slate-100 transition-colors flex items-center justify-center gap-1 shadow-2xs"
                    >
                      <Eye className="w-3.5 h-3.5 text-slate-500" />
                      View
                    </button>

                    {/* BUTTON 2: Buy (Adds to cart & opens checkout drawer directly) */}
                    <button
                      type="button"
                      onClick={() => handleBuyNow(product)}
                      className="w-full py-2.5 px-2 bg-slate-900 text-white text-xs font-semibold rounded-none border border-slate-900 hover:bg-black active:scale-[0.98] transition-all flex items-center justify-center shadow-2xs"
                    >
                      Buy
                    </button>

                    {/* BUTTON 3: Select (Opens customizer for Size & Color options) */}
                    <button
                      type="button"
                      onClick={() => handleOpenSelectModal(product)}
                      className="w-full py-2.5 px-2 bg-slate-100 text-slate-800 text-xs font-semibold rounded-none border border-slate-200 hover:bg-slate-200 active:bg-slate-300 transition-colors flex items-center justify-center shadow-2xs"
                    >
                      Select
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Trust Badges / Services */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-10 border-t border-slate-200 text-center sm:text-left">
          <div className="p-4 bg-white rounded-lg border border-slate-200 flex items-center gap-3">
            <Truck className="w-6 h-6 text-slate-700 shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-800">Express Delivery</p>
              <p className="text-[11px] text-slate-500">Dispatched in 24 hours across India</p>
            </div>
          </div>
          <div className="p-4 bg-white rounded-lg border border-slate-200 flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-slate-700 shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-800">100% Combed Cotton</p>
              <p className="text-[11px] text-slate-500">Pre-washed, anti-shrink guarantee</p>
            </div>
          </div>
          <div className="p-4 bg-white rounded-lg border border-slate-200 flex items-center gap-3">
            <RotateCcw className="w-6 h-6 text-slate-700 shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-800">Hassle-Free Exchange</p>
              <p className="text-[11px] text-slate-500">7-day sizing exchange at doorstep</p>
            </div>
          </div>
        </div>
      </main>

      {/* ==================================================================== */}
      {/* 1. "VIEW" MODAL (Product Preview & Fabric Details)                   */}
      {/* ==================================================================== */}
      {/* WHY WE USE THIS:
          Allows the user to read complete fabric composition, care guide,
          and close-up image view without navigating away from the current page. */}
      {viewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
            
            {/* Modal Product Photo */}
            <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-slate-100 relative">
              <img
                src={viewProduct.image}
                alt={viewProduct.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setViewProduct(null)}
                className="absolute top-3 right-3 md:hidden p-1.5 bg-white/90 rounded-full text-slate-800 shadow"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content Info */}
            <div className="w-full md:w-1/2 p-6 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {viewProduct.category}
                  </span>
                  <button
                    onClick={() => setViewProduct(null)}
                    className="hidden md:block text-slate-400 hover:text-slate-800"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3 className="text-lg font-bold text-slate-900 leading-tight mb-2">
                  {viewProduct.name}
                </h3>

                {/* Primary Price */}
                <p className="text-xl font-semibold text-slate-900 mb-4">
                  ₹{viewProduct.price}
                </p>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {viewProduct.description}
                </p>

                <div className="border-t border-slate-100 pt-3 space-y-2 text-xs text-slate-500">
                  <p>• <strong>Fabric:</strong> 240 GSM 100% Combed Cotton</p>
                  <p>• <strong>Fit:</strong> Drop-shoulder boxy fit</p>
                  <p>• <strong>Care:</strong> Machine wash cold, dry in shade</p>
                  <p>• <strong>Stock:</strong> {viewProduct.stock} items left</p>
                </div>
              </div>

              {/* Action Buttons inside View Modal */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex gap-2">
                <button
                  onClick={() => {
                    const prod = viewProduct;
                    setViewProduct(null);
                    handleOpenSelectModal(prod);
                  }}
                  className="flex-1 py-2.5 px-3 bg-slate-100 text-slate-800 text-xs font-semibold rounded-none border border-slate-300 hover:bg-slate-200"
                >
                  Choose Options
                </button>
                <button
                  onClick={() => {
                    const prod = viewProduct;
                    setViewProduct(null);
                    handleBuyNow(prod);
                  }}
                  className="flex-1 py-2.5 px-3 bg-slate-900 text-white text-xs font-semibold rounded-none border border-slate-900 hover:bg-black"
                >
                  Quick Buy
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 2. "SELECT" MODAL (Configure Size & Color)                           */}
      {/* ==================================================================== */}
      {/* WHY WE USE THIS:
          Satisfies the 'Select' button behavior: users configure color swatches
          and size pills before adding directly to their shopping bag. */}
      {selectProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-md rounded-xl shadow-2xl border border-slate-200 p-5 sm:p-6 relative">
            <button
              onClick={() => setSelectProduct(null)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <img
                src={selectProduct.image}
                alt={selectProduct.name}
                className="w-14 h-14 object-cover rounded-md border border-slate-200"
              />
              <div>
                <h4 className="text-sm font-semibold text-slate-900 leading-snug">
                  {selectProduct.name}
                </h4>
                <p className="text-sm font-semibold text-slate-900 mt-0.5">
                  ₹{selectProduct.price}
                </p>
              </div>
            </div>

            {/* Select Color */}
            <div className="mt-5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                Select Color: <span className="text-slate-800 font-normal">{tempSelection.color}</span>
              </label>
              <div className="flex items-center gap-2.5">
                {selectProduct.colors.map((c) => {
                  const isSelected = tempSelection.color === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setTempSelection((prev) => ({ ...prev, color: c.name }))}
                      className={`relative w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                        isSelected ? 'ring-2 ring-slate-900 ring-offset-2' : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex, borderColor: c.border }}
                      title={c.name}
                    >
                      {isSelected && (
                        <Check
                          className={`w-4 h-4 ${
                            c.hex === '#FFFFFF' || c.hex === '#FDFBF7'
                              ? 'text-slate-900'
                              : 'text-white'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Select Size */}
            <div className="mt-5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                Select Size: <span className="text-slate-800 font-normal">{tempSelection.size}</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                {selectProduct.sizes.map((s) => {
                  const isSelected = tempSelection.size === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setTempSelection((prev) => ({ ...prev, size: s }))}
                      className={`py-2 text-xs font-medium rounded-none border transition-all ${
                        isSelected
                          ? 'bg-slate-900 text-white border-slate-900 font-bold'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Confirmation Buttons in Select Modal */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex gap-2">
              <button
                type="button"
                onClick={() => setSelectProduct(null)}
                className="w-1/3 py-2.5 text-xs font-semibold rounded-none border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  handleAddToCart(selectProduct, tempSelection.size, tempSelection.color);
                  setSelectProduct(null);
                }}
                className="w-2/3 py-2.5 text-xs font-semibold rounded-none bg-slate-900 text-white border border-slate-900 hover:bg-black shadow-xs flex items-center justify-center gap-1.5"
              >
                Confirm & Add
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 3. CART & CHECKOUT SLIDE-OVER DRAWER                                */}
      {/* ==================================================================== */}
      {/* WHY WE USE THIS:
          Slide-over drawer provides seamless mobile e-commerce checkout
          flow without leaving the shop screen. */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
            onClick={() => setIsCartOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white border-l border-slate-200 shadow-2xl flex flex-col justify-between">
              
              {/* Drawer Header */}
              <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-slate-900" />
                  <h3 className="text-base font-bold text-slate-900">Your Cart</h3>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                    {totalCartCount}
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-800 rounded-md hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Items List */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-5 divide-y divide-slate-100">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
                    <ShoppingBag className="w-12 h-12 stroke-[1.2] mb-3 text-slate-300" />
                    <p className="text-sm font-medium text-slate-700">Your cart is empty</p>
                    <p className="text-xs text-slate-400 mt-1 max-w-xs">
                      Pick a t-shirt from our collection to begin shopping.
                    </p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.cartId} className="py-3.5 flex gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-20 object-cover rounded-md border border-slate-200 shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="text-xs font-semibold text-slate-900 leading-snug">
                              {item.name}
                            </h4>
                            <button
                              onClick={() => handleRemoveFromCart(item.cartId)}
                              className="text-slate-400 hover:text-rose-500 p-0.5"
                              title="Remove item"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            Size: <span className="font-medium text-slate-700">{item.size}</span> | Color: <span className="font-medium text-slate-700">{item.color}</span>
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          {/* Quantity selector */}
                          <div className="flex items-center border border-slate-200 rounded">
                            <button
                              onClick={() => handleDecreaseQty(item.cartId)}
                              className="p-1 hover:bg-slate-100 text-slate-600"
                              title="Decrease"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-semibold text-slate-800">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleIncreaseQty(item.cartId)}
                              className="p-1 hover:bg-slate-100 text-slate-600"
                              title="Increase"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Line item subtotal */}
                          <span className="text-xs font-bold text-slate-900">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Checkout Footer */}
              {cart.length > 0 && (
                <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50">
                  <div className="space-y-1.5 mb-4 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Items Subtotal</span>
                      <span>₹{cartSubtotal}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Shipping</span>
                      <span className="text-emerald-600 font-medium">Free</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
                      <span>Total</span>
                      <span>₹{cartSubtotal}</span>
                    </div>
                  </div>

                  {/* Checkout Form Simulation */}
                  <form onSubmit={handleCheckoutSubmit} className="space-y-2.5">
                    <input
                      type="text"
                      required
                      placeholder="Delivery full address"
                      className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded focus:border-slate-400 focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="tel"
                        required
                        placeholder="Mobile number"
                        className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded focus:border-slate-400 focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        placeholder="PIN code"
                        className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded focus:border-slate-400 focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 bg-slate-900 hover:bg-black active:scale-[0.99] text-white text-xs font-semibold rounded-none tracking-wide transition-all shadow-md flex items-center justify-center gap-2 mt-2"
                    >
                      <span>Proceed to Payment (₹{cartSubtotal})</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 4. CHECKOUT SUCCESS MODAL                                           */}
      {/* ==================================================================== */}
      {/* WHY WE USE THIS:
          Provides a positive closing dialog upon checkout without using alert(). */}
      {isCheckoutCompleted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-sm rounded-xl p-6 text-center border border-slate-200 shadow-2xl">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h3
              className="text-xl font-normal text-slate-900 mb-1"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Order Placed!
            </h3>
            <p className="text-xs text-slate-500 mb-5 leading-relaxed">
              Thank you for shopping with HyunWears. Your order has been registered and is being prepared for dispatch.
            </p>
            <button
              onClick={() => setIsCheckoutCompleted(false)}
              className="w-full py-2.5 bg-slate-900 text-white text-xs font-semibold rounded-none hover:bg-black"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* WEBSITE FOOTER                                                       */}
      {/* ==================================================================== */}
      {/* WHY WE USE THIS:
          Renders copyright strictly as requested: "HyunWears by PiCell Company."
          Provides clean, uncluttered light mode branding. */}
      <footer className="mt-auto bg-white border-t border-slate-200 py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          
          {/* Brand & PiCell Attribution */}
          <div>
            <span
              className="text-lg text-slate-900 font-normal mr-2"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              HyunWears
            </span>
            <span className="text-xs text-slate-500">
              by PiCell Company.
            </span>
          </div>

          {/* Minimalist Footer Links */}
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Shipping & Returns</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
```
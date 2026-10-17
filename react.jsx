// WHY WE USE THIS: React core hooks. useState manages dynamic UI state (cart, modals, selections), 
// and useMemo optimizes filter calculations for fast mobile rendering.
import React, { useState, useMemo } from 'react';

// WHY WE USE THIS: Central catalog of t-shirts with high-resolution imagery, pure primary pricing (no secondary discounts),
// available sizes, colors, and detailed descriptions for the View modal.
const PRODUCTS = [
  {
    id: 'hw-01',
    name: 'Minimalist Ivory Tee',
    price: 499,
    category: 'Oversized',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
    description: 'Crafted from 240 GSM 100% combed organic cotton. Features a relaxed drop-shoulder cut designed for everyday comfort.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ivory', 'Off-White']
  },
  {
    id: 'hw-02',
    name: 'Classic Obsidian Black',
    price: 549,
    category: 'Regular Fit',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80',
    description: 'A timeless deep-black crewneck t-shirt. Double-stitched seams ensure longevity and anti-shrink properties after washing.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Pitch Black', 'Charcoal']
  },
  {
    id: 'hw-03',
    name: 'Sage Mist Graphic Tee',
    price: 599,
    category: 'Graphic',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80',
    description: 'Subtle water-based screen printing on premium breathable fabric. Soft against sensitive skin with natural earth-tone colors.',
    sizes: ['S', 'M', 'L'],
    colors: ['Sage Green', 'Dusty Olive']
  },
  {
    id: 'hw-04',
    name: 'Vintage Heather Gray',
    price: 499,
    category: 'Regular Fit',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&auto=format&fit=crop&q=80',
    description: 'Lightweight poly-cotton blend offering an ultra-soft hand feel with natural wrinkle resistance. Ideal for warm weather.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Heather Gray', 'Silver']
  },
  {
    id: 'hw-05',
    name: 'Earthy Terracotta Tee',
    price: 549,
    category: 'Oversized',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&auto=format&fit=crop&q=80',
    description: 'Rich warm terracotta shade dyed using sustainable methods. Boxy silhouette designed to retain its shape all day.',
    sizes: ['M', 'L', 'XL'],
    colors: ['Terracotta', 'Rust']
  },
  {
    id: 'hw-06',
    name: 'Nordic Sky Blue',
    price: 529,
    category: 'Relaxed Fit',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&auto=format&fit=crop&q=80',
    description: 'Calming pale blue tee made from ultra-soft combed jersey. Pre-shrunk fabric tailored for standard daily movement.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Sky Blue', 'Ice Blue']
  }
];

export default function App() {
  // WHY WE USE THIS: Tracks shopping cart items. Stores items as an array of objects with quantity and unique variants.
  const [cart, setCart] = useState([]);

  // WHY WE USE THIS: Controls whether the right-hand cart drawer is visible or hidden.
  const [isCartOpen, setIsCartOpen] = useState(false);

  // WHY WE USE THIS: Holds the product currently being inspected in the "View" popup modal.
  const [viewProduct, setViewProduct] = useState(null);

  // WHY WE USE THIS: Holds the product currently opened in the "Select" modal for choosing size and color.
  const [selectProduct, setSelectProduct] = useState(null);
  const [customSize, setCustomSize] = useState('');
  const [customColor, setCustomColor] = useState('');

  // WHY WE USE THIS: Allows mobile users to filter products by category quickly.
  const [selectedCategory, setSelectedCategory] = useState('All');

  // WHY WE USE THIS: Search input state to filter shirts by name in real-time.
  const [searchQuery, setSearchQuery] = useState('');

  // WHY WE USE THIS: Temporary toast notification on mobile when an item is added to the cart.
  const [toastMessage, setToastMessage] = useState('');

  // WHY WE USE THIS: Helper function to trigger non-intrusive mobile alerts.
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 2400);
  };

  // WHY WE USE THIS: Total item count displayed inside the upper right cart badge.
  const cartTotalCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  // WHY WE USE THIS: Total bill calculated dynamically from cart items.
  const cartTotalPrice = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cart]);

  // WHY WE USE THIS: Filters the product list based on category and search query.
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // WHY WE USE THIS: Core function to add t-shirts to cart. Properly defines cartItemId to avoid syntax errors.
  const handleAddToCart = (product, chosenSize, chosenColor) => {
    const finalSize = chosenSize || product.sizes[0];
    const finalColor = chosenColor || product.colors[0];

    // FIX: Properly assigned variable with full string interpolation
    const cartItemId = `${product.id}-${finalSize}-${finalColor}`;

    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex((item) => item.cartItemId === cartItemId);
      if (existingItemIndex > -1) {
        const updated = [...prevCart];
        updated[existingItemIndex].quantity += 1;
        return updated;
      }
      return [
        ...prevCart,
        {
          cartItemId,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          size: finalSize,
          color: finalColor,
          quantity: 1
        }
      ];
    });

    showToast(`Added "${product.name}" to Cart`);
  };

  // WHY WE USE THIS: Handler for the "Buy" button. Immediately adds default size/color and opens the cart drawer for fast checkout.
  const handleBuyNow = (product) => {
    handleAddToCart(product, product.sizes[0], product.colors[0]);
    setIsCartOpen(true);
  };

  // WHY WE USE THIS: Handler to open the "Select" modal so the user can choose specific size and color before adding.
  const openSelectModal = (product) => {
    setSelectProduct(product);
    setCustomSize(product.sizes[0]);
    setCustomColor(product.colors[0]);
  };

  // WHY WE USE THIS: Confirms variant selection from the "Select" modal and pushes it to the cart.
  const handleConfirmSelect = () => {
    if (selectProduct) {
      handleAddToCart(selectProduct, customSize, customColor);
      setSelectProduct(null);
    }
  };

  // WHY WE USE THIS: Increments or decrements item quantity inside the cart drawer. Removes item if quantity reaches 0.
  const handleUpdateQuantity = (cartItemId, change) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.cartItemId === cartItemId) {
            const nextQty = item.quantity + change;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  return (
    // WHY WE USE THIS: Root application wrapper with pure Roboto font and a clean, modern light background (#F8F9FA)
    <div style={{ fontFamily: 'Roboto, sans-serif', backgroundColor: '#F8F9FA', color: '#1A1A1A', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* =========================================================================
          HEADER: Upper left Georgia brand title + Upper right Cart button
          WHY WE USE THIS: Adheres strictly to the HyunWears brand identity in Georgia font.
         ========================================================================= */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E5E7EB',
        padding: '12px 16px'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* WHY WE USE THIS: Upper Left brand name strictly using Georgia font as requested */}
          <div style={{
            fontFamily: 'Georgia, serif',
            fontSize: '24px',
            fontWeight: 'bold',
            letterSpacing: '-0.5px',
            color: '#111827',
            cursor: 'pointer'
          }}>
            HyunWears
          </div>

          {/* WHY WE USE THIS: Upper Right Cart button with clean rectangular styling and item count badge */}
          <button
            onClick={() => setIsCartOpen(true)}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#111827',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '4px',
              padding: '8px 14px',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span>Cart</span>
            {cartTotalCount > 0 && (
              <span style={{
                backgroundColor: '#EF4444',
                color: '#FFFFFF',
                borderRadius: '9999px',
                padding: '2px 6px',
                fontSize: '11px',
                fontWeight: 'bold',
                marginLeft: '2px'
              }}>
                {cartTotalCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* =========================================================================
          HERO & SEARCH SECTION
          WHY WE USE THIS: Simple and uncluttered mobile header introducing the clean aesthetic
         ========================================================================= */}
      <section style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid #E5E7EB', padding: '24px 16px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '28px', color: '#111827', margin: '0 0 8px 0', fontWeight: 'normal' }}>
            Elevate Your Everyday Wardrobe
          </h1>
          <p style={{ margin: '0 0 20px 0', color: '#6B7280', fontSize: '15px' }}>
            Thoughtfully crafted organic t-shirts engineered for modern simplicity.
          </p>

          {/* WHY WE USE THIS: Search input allowing instant filtering across the t-shirt catalog */}
          <div style={{ maxWidth: '420px', margin: '0 auto' }}>
            <input
              type="text"
              placeholder="Search t-shirts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                border: '1px solid #D1D5DB',
                borderRadius: '4px',
                fontSize: '14px',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* WHY WE USE THIS: Category filter tabs for easy tap-navigation on mobile */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
            {['All', 'Oversized', 'Regular Fit', 'Graphic', 'Relaxed Fit'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  backgroundColor: selectedCategory === cat ? '#111827' : '#F3F4F6',
                  color: selectedCategory === cat ? '#FFFFFF' : '#374151',
                  border: '1px solid',
                  borderColor: selectedCategory === cat ? '#111827' : '#E5E7EB',
                  padding: '6px 14px',
                  borderRadius: '4px',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          PRODUCT GRID
          WHY WE USE THIS: Displays t-shirt cards with title on left, primary price on right,
          and rectangular View, Buy, Select buttons at the bottom.
         ========================================================================= */}
      <main style={{ flex: 1, maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '24px 16px', boxSizing: 'border-box' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '20px'
        }}>
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '6px',
                border: '1px solid #E5E7EB',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transition: 'box-shadow 0.2s ease',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
              }}
            >
              {/* Product Image */}
              <div style={{ position: 'relative', width: '100%', paddingTop: '110%', backgroundColor: '#F3F4F6', overflow: 'hidden' }}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                  loading="lazy"
                />
              </div>

              {/* Card Body: Left side T-shirt name, Right side primary price ONLY */}
              <div style={{ padding: '14px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '14px' }}>
                  {/* Left: T-shirt name */}
                  <h3 style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: '#111827',
                    margin: 0,
                    paddingRight: '8px',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {product.name}
                  </h3>

                  {/* Right: Primary price only. No secondary discounts or strike-through text */}
                  <div style={{ fontSize: '16px', fontWeight: 700, color: '#111827', whiteSpace: 'nowrap' }}>
                    ₹{product.price}
                  </div>
                </div>

                {/* Bottom side: View, Buy, and Select buttons in rectangular layout */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px', marginTop: 'auto' }}>
                  {/* View Button */}
                  <button
                    onClick={() => setViewProduct(product)}
                    style={{
                      backgroundColor: '#FFFFFF',
                      color: '#374151',
                      border: '1px solid #D1D5DB',
                      borderRadius: '3px',
                      padding: '8px 0',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    View
                  </button>

                  {/* Buy Button */}
                  <button
                    onClick={() => handleBuyNow(product)}
                    style={{
                      backgroundColor: '#111827',
                      color: '#FFFFFF',
                      border: '1px solid #111827',
                      borderRadius: '3px',
                      padding: '8px 0',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    Buy
                  </button>

                  {/* Select Button */}
                  <button
                    onClick={() => openSelectModal(product)}
                    style={{
                      backgroundColor: '#F3F4F6',
                      color: '#111827',
                      border: '1px solid #D1D5DB',
                      borderRadius: '3px',
                      padding: '8px 0',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    Select
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* =========================================================================
          MODAL: VIEW DETAILS
          WHY WE USE THIS: Opened when tapping 'View' to inspect description and fabric details.
         ========================================================================= */}
      {viewProduct && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          zIndex: 50
        }}>
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '6px',
            maxWidth: '460px',
            width: '100%',
            overflow: 'hidden',
            boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
          }}>
            <img src={viewProduct.image} alt={viewProduct.name} style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: '#111827' }}>{viewProduct.name}</h3>
                <div style={{ fontSize: '18px', fontWeight: 700, color: '#111827' }}>₹{viewProduct.price}</div>
              </div>
              <p style={{ fontSize: '13px', color: '#4B5563', lineHeight: '1.5', margin: '0 0 16px 0' }}>
                {viewProduct.description}
              </p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setViewProduct(null)}
                  style={{
                    flex: 1,
                    padding: '10px',
                    border: '1px solid #D1D5DB',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '4px',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    handleAddToCart(viewProduct);
                    setViewProduct(null);
                  }}
                  style={{
                    flex: 2,
                    padding: '10px',
                    border: 'none',
                    backgroundColor: '#111827',
                    color: '#FFFFFF',
                    borderRadius: '4px',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: SELECT VARIANT (SIZE & COLOR)
          WHY WE USE THIS: Opened when tapping 'Select' to configure variants before adding to cart.
         ========================================================================= */}
      {selectProduct && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          zIndex: 50
        }}>
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '6px',
            maxWidth: '420px',
            width: '100%',
            padding: '20px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.15)'
          }}>
            <h3 style={{ margin: '0 0 6px 0', fontSize: '17px', fontWeight: 600, color: '#111827' }}>
              Select Options: {selectProduct.name}
            </h3>
            <div style={{ fontSize: '15px', fontWeight: 700, color: '#111827', marginBottom: '16px' }}>
              ₹{selectProduct.price}
            </div>

            {/* Size Chooser */}
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
              Choose Size:
            </label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
              {selectProduct.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setCustomSize(s)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '4px',
                    border: '1px solid',
                    borderColor: customSize === s ? '#111827' : '#D1D5DB',
                    backgroundColor: customSize === s ? '#111827' : '#FFFFFF',
                    color: customSize === s ? '#FFFFFF' : '#111827',
                    fontWeight: 600,
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Color Chooser */}
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
              Choose Color:
            </label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
              {selectProduct.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setCustomColor(c)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '4px',
                    border: '1px solid',
                    borderColor: customColor === c ? '#111827' : '#D1D5DB',
                    backgroundColor: customColor === c ? '#111827' : '#FFFFFF',
                    color: customColor === c ? '#FFFFFF' : '#111827',
                    fontWeight: 600,
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => setSelectProduct(null)}
                style={{
                  flex: 1,
                  padding: '10px',
                  border: '1px solid #D1D5DB',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '4px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
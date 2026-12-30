import { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  ShoppingBag,
  Heart,
  Search,
  Plus,
  X,
  Star,
  ShieldCheck,
  Award,
  Truck,
  Gem,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import { CATEGORIES, INITIAL_PRODUCTS } from './data/products';
import './App.css';

const STORAGE_KEY = 'lumina_crystal_products_v1';

const PRESET_IMAGES = [
  { label: 'Faceted K9 Trophy', url: '/images/crystal-trophy.jpg' },
  { label: '3D Laser Lotus Cube', url: '/images/crystal-cube.jpg' },
  { label: 'Amber Crystal Lotus', url: '/images/crystal-lotus.jpg' },
  { label: 'Obsidian Apex Sculpture', url: '/images/hero-crystal.jpg' },
];

function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function App() {
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [engravingNote, setEngravingNote] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [newItem, setNewItem] = useState({
    name: '',
    category: 'Trophies & Awards',
    price: '',
    dimensions: '8" × 3" × 2"',
    material: 'Grade-A K9 Optical Crystal',
    image: '/images/crystal-trophy.jpg',
    description: '',
    customizable: true,
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch {
      // ignore storage errors
    }
  }, [products]);

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const matchesCat =
        selectedCategory === 'All' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCart = (product, customNote = '') => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.engraving === customNote
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].qty += 1;
        return updated;
      }
      return [...prev, { ...product, qty: 1, engraving: customNote }];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (index, delta) => {
    setCart((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newItem.name.trim() || !newItem.price) return;
    const priceNum = Number(newItem.price);
    const created = {
      id: `cr-${Date.now()}`,
      name: newItem.name.trim(),
      category: newItem.category,
      price: priceNum,
      originalPrice: Math.round(priceNum * 1.2),
      rating: 5.0,
      reviews: 1,
      badge: 'New Arrival',
      dimensions: newItem.dimensions || 'Standard Studio Size',
      material: newItem.material || 'Grade-A K9 Optical Crystal',
      image: newItem.image || '/images/crystal-trophy.jpg',
      description:
        newItem.description.trim() ||
        'Bespoke handcrafted optical crystal piece finished in our studio.',
      customizable: newItem.customizable,
    };
    setProducts((prev) => [created, ...prev]);
    setIsAddModalOpen(false);
    setNewItem({
      name: '',
      category: 'Trophies & Awards',
      price: '',
      dimensions: '8" × 3" × 2"',
      material: 'Grade-A K9 Optical Crystal',
      image: '/images/crystal-trophy.jpg',
      description: '',
      customizable: true,
    });
  };

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      setCart([]);
      setOrderPlaced(false);
      setIsCartOpen(false);
    }, 2400);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <a href="#top" className="brand">
            <div className="brand-icon">
              <Gem size={18} />
            </div>
            <div>
              <span className="brand-name">LUMINA CRYSTAL</span>
              <span className="brand-sub">Bespoke Art &amp; Awards</span>
            </div>
          </a>

          <nav className="nav-links">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`nav-link ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory(cat);
                  document
                    .getElementById('collection')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {cat}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="btn-add-item"
              onClick={() => setIsAddModalOpen(true)}
              title="Add your own crystal item to showcase"
            >
              <Plus size={15} />
              Add Your Item
            </button>

            <button className="icon-btn" aria-label="Wishlist">
              <Heart size={18} />
              {wishlist.length > 0 && (
                <span className="badge-count">{wishlist.length}</span>
              )}
            </button>

            <button
              className="icon-btn"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open Cart"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="top">
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow">
              <Sparkles size={14} />
              Optical K9 Crystal Atelier
            </div>
            <h1 className="hero-title">
              Sculpted Light, Timeless Crystal Art.
            </h1>
            <p className="hero-desc">
              Discover handcrafted K9 optical crystal trophies, subsurface 3D
              laser-engraved cubes, and bespoke corporate &amp; home decor pieces
              designed to capture brilliance from every angle.
            </p>
            <div className="hero-ctas">
              <button
                className="btn-primary"
                onClick={() =>
                  document
                    .getElementById('collection')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Explore Collection
              </button>
              <button
                className="btn-secondary-dark"
                onClick={() => setIsAddModalOpen(true)}
              >
                <Plus size={16} />
                Showcase Your Item
              </button>
            </div>
          </div>

          <div className="hero-image-wrap">
            <img
              src="/images/hero-crystal.jpg"
              alt="Luxury faceted K9 optical crystal trophy and sculpture"
            />
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="trust-bar">
        <div className="trust-inner">
          <div className="trust-item">
            <Gem className="trust-icon" size={22} />
            <div>
              <div className="trust-title">Grade-A K9 Optical Crystal</div>
              <div className="trust-sub">99.9% clarity, zero bubbles</div>
            </div>
          </div>
          <div className="trust-item">
            <Sparkles className="trust-icon" size={22} />
            <div>
              <div className="trust-title">3D Subsurface Laser</div>
              <div className="trust-sub">Custom logos, portraits &amp; text</div>
            </div>
          </div>
          <div className="trust-item">
            <Award className="trust-icon" size={22} />
            <div>
              <div className="trust-title">Velvet Presentation Box</div>
              <div className="trust-sub">Luxury gift packaging included</div>
            </div>
          </div>
          <div className="trust-item">
            <Truck className="trust-icon" size={22} />
            <div>
              <div className="trust-title">Insured Pan-India Delivery</div>
              <div className="trust-sub">Foam-molded safe transit</div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <main className="catalog-section" id="collection">
        <div className="section-header">
          <div>
            <h2 className="section-title">Curated Crystal Collection</h2>
            <p className="section-subtitle">
              Showing {filteredProducts.length} handcrafted pieces ready for
              customization
            </p>
          </div>
        </div>

        <div className="controls-bar">
          <div className="category-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-sort">
            <div className="search-box">
              <Search size={15} />
              <input
                type="text"
                placeholder="Search crystal items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => {
            const isWished = wishlist.includes(product.id);
            return (
              <article key={product.id} className="product-card">
                <div
                  className="product-img-wrap"
                  onClick={() => {
                    setQuickViewProduct(product);
                    setEngravingNote('');
                  }}
                >
                  <img src={product.image} alt={product.name} />
                  {product.badge && (
                    <span className="product-badge">{product.badge}</span>
                  )}
                  <button
                    className={`wishlist-btn ${isWished ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    aria-label="Toggle Wishlist"
                  >
                    <Heart
                      size={16}
                      fill={isWished ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                <div className="product-body">
                  <span className="product-cat">{product.category}</span>
                  <h3
                    className="product-title"
                    onClick={() => {
                      setQuickViewProduct(product);
                      setEngravingNote('');
                    }}
                  >
                    {product.name}
                  </h3>
                  <div className="product-meta">
                    <Star size={14} fill="#c5a059" color="#c5a059" />
                    <span>
                      {product.rating} ({product.reviews} reviews)
                    </span>
                    <span>•</span>
                    <span>{product.dimensions}</span>
                  </div>

                  <div className="product-footer">
                    <div className="price-group">
                      <span className="price-current">
                        {formatINR(product.price)}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="price-original">
                          {formatINR(product.originalPrice)}
                        </span>
                      )}
                    </div>

                    <button
                      className="btn-cart"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingBag size={14} />
                      Add
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <h4>LUMINA CRYSTAL</h4>
            <p style={{ fontSize: '0.9rem', maxWidth: '340px' }}>
              Bespoke optical K9 crystal trophies, 3D laser-engraved keepsakes,
              and luxury home decor crafted for unforgettable milestones.
            </p>
          </div>
          <div>
            <h4>Collections</h4>
            <ul style={{ listStyle: 'none', fontSize: '0.88rem', lineHeight: 2 }}>
              <li>Trophies &amp; Corporate Awards</li>
              <li>3D Subsurface Laser Cubes</li>
              <li>Hand-Cut Home Decor</li>
              <li>Custom Bulk Gifting</li>
            </ul>
          </div>
          <div>
            <h4>Studio &amp; Support</h4>
            <ul style={{ listStyle: 'none', fontSize: '0.88rem', lineHeight: 2 }}>
              <li>Custom Engraving Assistance</li>
              <li>Pan-India Insured Shipping</li>
              <li>concierge@luminacrystal.in</li>
              <li>+91 98200 12345</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Lumina Crystal Art Studio. All rights reserved.</span>
          <span>Crafted with Grade-A K9 Optical Crystal</span>
        </div>
      </footer>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="overlay" onClick={() => setQuickViewProduct(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setQuickViewProduct(null)}
            >
              <X size={18} />
            </button>
            <div className="quickview-grid">
              <img
                className="quickview-img"
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
              />
              <div className="quickview-body">
                <span className="product-cat">{quickViewProduct.category}</span>
                <h2 style={{ fontSize: '1.8rem', lineHeight: 1.2 }}>
                  {quickViewProduct.name}
                </h2>
                <div className="price-group">
                  <span className="price-current" style={{ fontSize: '1.4rem' }}>
                    {formatINR(quickViewProduct.price)}
                  </span>
                  {quickViewProduct.originalPrice > quickViewProduct.price && (
                    <span className="price-original">
                      {formatINR(quickViewProduct.originalPrice)}
                    </span>
                  )}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {quickViewProduct.description}
                </p>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-primary)' }}>
                  <strong>Dimensions:</strong> {quickViewProduct.dimensions}
                  <br />
                  <strong>Material:</strong> {quickViewProduct.material}
                </div>

                {quickViewProduct.customizable && (
                  <div className="form-group">
                    <label>Custom Engraving / Name / Date (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g., Excellence Award 2026 — A. Sharma"
                      value={engravingNote}
                      onChange={(e) => setEngravingNote(e.target.value)}
                    />
                  </div>
                )}

                <button
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
                  onClick={() => {
                    addToCart(quickViewProduct, engravingNote);
                    setQuickViewProduct(null);
                  }}
                >
                  <ShoppingBag size={16} />
                  Add to Cart — {formatINR(quickViewProduct.price)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Your Own Crystal Item Modal */}
      {isAddModalOpen && (
        <div className="overlay" onClick={() => setIsAddModalOpen(false)}>
          <div
            className="modal"
            style={{ maxWidth: '540px', padding: '32px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setIsAddModalOpen(false)}
            >
              <X size={18} />
            </button>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '6px' }}>
              Showcase Your Crystal Item
            </h2>
            <p
              style={{
                fontSize: '0.88rem',
                color: 'var(--text-secondary)',
                marginBottom: '20px',
              }}
            >
              Add a new crystal piece to your live storefront catalog.
            </p>

            <form
              onSubmit={handleAddProduct}
              style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              <div className="form-group">
                <label>Item Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Royal Peacock Crystal Trophy"
                  value={newItem.name}
                  onChange={(e) =>
                    setNewItem({ ...newItem, name: e.target.value })
                  }
                />
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                }}
              >
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={newItem.category}
                    onChange={(e) =>
                      setNewItem({ ...newItem, category: e.target.value })
                    }
                  >
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Price (₹ INR) *</label>
                  <input
                    type="number"
                    required
                    min="100"
                    placeholder="4500"
                    value={newItem.price}
                    onChange={(e) =>
                      setNewItem({ ...newItem, price: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Select Studio Image or Paste Image URL</label>
                <select
                  value={newItem.image}
                  onChange={(e) =>
                    setNewItem({ ...newItem, image: e.target.value })
                  }
                >
                  {PRESET_IMAGES.map((img) => (
                    <option key={img.url} value={img.url}>
                      {img.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Dimensions</label>
                <input
                  type="text"
                  value={newItem.dimensions}
                  onChange={(e) =>
                    setNewItem({ ...newItem, dimensions: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe the crystal cut, base, and ideal occasion..."
                  value={newItem.description}
                  onChange={(e) =>
                    setNewItem({ ...newItem, description: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ justifyContent: 'center', marginTop: '6px' }}
              >
                <Plus size={16} />
                Publish to Storefront
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Shopping Cart Drawer */}
      {isCartOpen && (
        <div className="drawer-backdrop" onClick={() => setIsCartOpen(false)}>
          <div className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3 style={{ fontSize: '1.4rem' }}>Your Cart ({cartCount})</h3>
              <button
                className="icon-btn"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close Cart"
              >
                <X size={18} />
              </button>
            </div>

            <div className="drawer-body">
              {orderPlaced ? (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '48px 16px',
                    color: 'var(--text-primary)',
                  }}
                >
                  <CheckCircle2
                    size={48}
                    color="#2e7d32"
                    style={{ margin: '0 auto 14px' }}
                  />
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
                    Order Confirmed!
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Thank you for choosing Lumina Crystal. Our studio will begin
                    preparing your bespoke pieces.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '48px 16px',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <ShoppingBag
                    size={40}
                    style={{ margin: '0 auto 12px', opacity: 0.4 }}
                  />
                  <p>Your crystal cart is empty.</p>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div key={`${item.id}-${idx}`} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                        {item.name}
                      </div>
                      <div
                        style={{
                          fontSize: '0.82rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {formatINR(item.price)}
                      </div>
                      {item.engraving && (
                        <div
                          style={{
                            fontSize: '0.76rem',
                            color: 'var(--accent-gold-hover)',
                            marginTop: '4px',
                          }}
                        >
                          Engraving: &ldquo;{item.engraving}&rdquo;
                        </div>
                      )}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div className="qty-controls">
                          <button onClick={() => updateCartQty(idx, -1)}>
                            −
                          </button>
                          <span>{item.qty}</span>
                          <button onClick={() => updateCartQty(idx, 1)}>
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(idx)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#999',
                          }}
                          aria-label="Remove item"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && !orderPlaced && (
              <div className="drawer-footer">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '14px',
                    fontWeight: 600,
                    fontSize: '1.05rem',
                  }}
                >
                  <span>Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                <button
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={handleCheckout}
                >
                  <ShieldCheck size={17} />
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

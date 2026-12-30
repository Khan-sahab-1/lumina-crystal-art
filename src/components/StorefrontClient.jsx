'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  Search,
  X,
  Award,
  Truck,
  Gem,
  MessageCircle,
  Layers,
  CheckCircle2,
  Phone,
  Mail,
} from 'lucide-react';
import { CATEGORIES, INITIAL_PRODUCTS } from '../data/products';

export default function StorefrontClient() {
  const [products] = useState(INITIAL_PRODUCTS);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [engravingNote, setEngravingNote] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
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
  }, [products, selectedCategory, searchQuery]);

  return (
    <div className="app">
      {/* Top Utility Bar (Crystal Arc style) */}
      <div
        style={{
          background: '#0d0d10',
          color: '#b8b8c2',
          fontSize: '0.78rem',
          padding: '8px 24px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <span>Bespoke K9 Optical Crystal Manufacturer &amp; 3D Laser Studio</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <a
              href="tel:+919266472817"
              style={{ color: '#fff', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <Phone size={12} color="#c5a059" />
              +91 92664 72817
            </a>
            <a
              href="mailto:glassstudiowork@gmail.com"
              style={{ color: '#fff', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <Mail size={12} color="#c5a059" />
              glassstudiowork@gmail.com
            </a>
          </div>
        </div>
      </div>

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
            <a
              href="tel:+919266472817"
              className="btn-add-item"
              style={{ textDecoration: 'none' }}
            >
              <Phone size={14} />
              +91 92664 72817
            </a>

            <a
              href="https://wa.me/919266472817?text=Hello%20Lumina%20Crystal%2C%20I%20would%20like%20to%20inquire%20about%20your%20crystal%20collection."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cart"
              style={{ background: '#25d366', color: '#fff', textDecoration: 'none' }}
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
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
              We craft museum-grade K9 optical crystal trophies, 3D subsurface
              laser-engraved cubes, corporate mementos, and luxury home decor.
              Every piece is precision-cut, hand-polished, and tailored to your
              vision.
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
              <a
                href="https://wa.me/919266472817?text=Hello%20Lumina%20Crystal%2C%20I%20would%20like%20to%20discuss%20a%20custom%20crystal%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-dark"
                style={{ textDecoration: 'none' }}
              >
                <MessageCircle size={16} />
                Consult on WhatsApp
              </a>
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

      {/* Craftsmanship & Capabilities Bar */}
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

      {/* About / Craftsmanship Section (Crystal Arc style) */}
      <section
        id="about"
        style={{
          background: '#fff',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '64px 24px',
        }}
      >
        <div
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                color: 'var(--accent-gold-hover)',
                fontWeight: 600,
              }}
            >
              Our Craftsmanship
            </span>
            <h2
              style={{
                fontSize: '2.4rem',
                fontWeight: 500,
                lineHeight: 1.15,
                margin: '10px 0 16px',
              }}
            >
              Precision-Cut Optical Crystal, Tailored for Excellence.
            </h2>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.96rem',
                marginBottom: '20px',
              }}
            >
              From corporate recognition awards and architectural 3D laser
              cubes to bespoke home decor sculptures, every piece is crafted
              from Grade-A K9 optical crystal with hand-polished facets and
              velvet presentation packaging.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href="tel:+919266472817"
                className="btn-primary"
                style={{ textDecoration: 'none' }}
              >
                <Phone size={16} />
                Call +91 92664 72817
              </a>
              <a
                href="mailto:glassstudiowork@gmail.com"
                className="btn-add-item"
                style={{ textDecoration: 'none', padding: '12px 22px' }}
              >
                <Mail size={16} />
                Email Studio
              </a>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
            }}
          >
            {[
              { title: '100% K9 Crystal', desc: 'Flawless optical clarity with zero bubbles' },
              { title: '3D Laser Etching', desc: 'Subsurface logos, portraits & architecture' },
              { title: 'Custom Design', desc: 'Bespoke shapes, sizes & metal bases' },
              { title: 'Pan-India Delivery', desc: 'Foam-molded insured safe transit' },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: 'var(--bg-ivory)',
                  padding: '20px',
                  borderRadius: '12px',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '4px' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Informative Showcase Section */}
      <main className="catalog-section" id="collection">
        <div className="section-header">
          <div>
            <h2 className="section-title">Crystal Art &amp; Awards Showcase</h2>
            <p className="section-subtitle">
              Explore {filteredProducts.length} handcrafted pieces — click any
              item to view full specifications, dimensions, and customization
              options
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
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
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
                <p
                  style={{
                    fontSize: '0.84rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '12px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {product.description}
                </p>

                <div className="product-meta">
                  <Layers size={14} color="#c5a059" />
                  <span>{product.dimensions}</span>
                  {product.customizable && (
                    <>
                      <span>•</span>
                      <span>Custom Engraving</span>
                    </>
                  )}
                </div>

                <div className="product-footer">
                  <button
                    className="btn-cart"
                    onClick={() => {
                      setQuickViewProduct(product);
                      setEngravingNote('');
                    }}
                  >
                    View Details
                  </button>

                  <a
                    href={`https://wa.me/919266472817?text=${encodeURIComponent(
                      `Hello! I would like to know more about "${product.name}" (${product.dimensions}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cart"
                    style={{
                      background: '#25d366',
                      color: '#fff',
                      textDecoration: 'none',
                    }}
                  >
                    <MessageCircle size={14} />
                    Inquire
                  </a>
                </div>
              </div>
            </article>
          ))}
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
            <h4>Craftsmanship</h4>
            <ul style={{ listStyle: 'none', fontSize: '0.88rem', lineHeight: 2 }}>
              <li>
                <CheckCircle2
                  size={13}
                  style={{ display: 'inline', marginRight: 6, color: '#c5a059' }}
                />
                Grade-A K9 Optical Crystal
              </li>
              <li>
                <CheckCircle2
                  size={13}
                  style={{ display: 'inline', marginRight: 6, color: '#c5a059' }}
                />
                3D Subsurface Laser Etching
              </li>
              <li>
                <CheckCircle2
                  size={13}
                  style={{ display: 'inline', marginRight: 6, color: '#c5a059' }}
                />
                Hand-Cut &amp; Polished Facets
              </li>
              <li>
                <CheckCircle2
                  size={13}
                  style={{ display: 'inline', marginRight: 6, color: '#c5a059' }}
                />
                Corporate &amp; Bulk Customization
              </li>
            </ul>
          </div>
          <div>
            <h4>Studio &amp; Direct Contact</h4>
            <ul style={{ listStyle: 'none', fontSize: '0.88rem', lineHeight: 2 }}>
              <li>Serving Gachibowli, Financial District, HITEC City, Mokila &amp; Hyderabad</li>
              <li>Pan-India Insured Shipping</li>
              <li>
                <a
                  href="mailto:glassstudiowork@gmail.com"
                  style={{ color: '#b8b8c2', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}
                >
                  <Mail size={14} color="#c5a059" />
                  glassstudiowork@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919266472817"
                  style={{ color: '#b8b8c2', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}
                >
                  <Phone size={14} color="#c5a059" />
                  +91 92664 72817 (Tap to Call)
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919266472817?text=Hello%20Lumina%20Crystal%2C%20I%20would%20like%20to%20inquire%20about%20your%20crystal%20items."
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--accent-gold)', textDecoration: 'none' }}
                >
                  Chat on WhatsApp →
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Lumina Crystal Art Studio. All rights reserved.</span>
          <span>Crafted with Grade-A K9 Optical Crystal</span>
        </div>
      </footer>

      {/* Product Details Modal */}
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
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {quickViewProduct.description}
                </p>
                <div
                  style={{
                    fontSize: '0.86rem',
                    color: 'var(--text-primary)',
                    background: 'var(--bg-ivory)',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <strong>Dimensions:</strong> {quickViewProduct.dimensions}
                  <br />
                  <strong>Material:</strong> {quickViewProduct.material}
                  <br />
                  <strong>Packaging:</strong> Velvet-Lined Presentation Box
                </div>

                {quickViewProduct.customizable && (
                  <div className="form-group">
                    <label>Custom Engraving / Logo Note (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g., Excellence Award 2026 — A. Sharma"
                      value={engravingNote}
                      onChange={(e) => setEngravingNote(e.target.value)}
                    />
                  </div>
                )}

                <a
                  href={`https://wa.me/919266472817?text=${encodeURIComponent(
                    `Hello! I would like to inquire about "${quickViewProduct.name}" (${quickViewProduct.dimensions})${
                      engravingNote ? ` with custom engraving: "${engravingNote}"` : ''
                    }.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                  style={{ marginTop: '6px' }}
                >
                  <MessageCircle size={16} />
                  Inquire on WhatsApp (+91 92664 72817)
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919266472817?text=Hello%20Lumina%20Crystal%2C%20I%20would%20like%20to%20inquire%20about%20your%20crystal%20collection."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={22} />
        <span>WhatsApp Us</span>
      </a>
    </div>
  );
}

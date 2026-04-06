import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, RefreshCw, Zap } from 'lucide-react';
import Aurora from '../components/ui/Aurora';
import BlurText from '../components/ui/BlurText';
import GradientText from '../components/ui/GradientText';
import ScrollReveal from '../components/ui/ScrollReveal';
import ParallaxSection from '../components/ui/ParallaxSection';
import Particles from '../components/ui/Particles';
import ClickSpark from '../components/ui/ClickSpark';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import Magnet from '../components/ui/Magnet';
import GlitchText from '../components/ui/GlitchText';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/ui/Toast';
import './Home.css';

export default function Home() {
  const { addToCart } = useCart();
  const { addToast } = useToast();
  const { products } = useProducts();
  const featured = products.filter(p => p.badge === 'Best Seller' || p.badge === 'Premium');
  const trending = products.filter(p => p.badge === 'Trending' || p.badge === 'New');

  return (
    <ClickSpark sparkColor="#c8a45c">
      <div className="home">
        {/* ===== HERO ===== */}
        <section className="hero">
          <Aurora
            colorStops={["#1a1610", "#17140e", "#120f0a"]}
            speed={0.3}
            blur={100}
            opacity={0.8}
          />
          <Particles count={30} color="#c8a45c" speed={0.15} connectDistance={80} connectOpacity={0.04} />

          <div className="hero-content">
            <div className="hero-badge">
              <Zap size={14} />
              <span>New Collection 2026</span>
            </div>

            <h1 className="hero-title">
              <BlurText text="Discover the" delay={80} as="span" />
              <br />
              <GradientText
                from="#c8a45c"
                via="#d4a574"
                to="#e8d5b0"
                className="hero-gradient"
              >
                Extraordinary
              </GradientText>
            </h1>

            <p className="hero-subtitle">
              Curated drops of premium products. Designed for those who dare to stand out.
            </p>

            <div className="hero-actions">
              <Magnet strength={0.15}>
                <Link to="/products" className="btn btn-primary btn-lg">
                  Shop Now <ArrowRight size={18} />
                </Link>
              </Magnet>
              <Magnet strength={0.15}>
                <Link to="/about" className="btn btn-ghost btn-lg">
                  Our Story
                </Link>
              </Magnet>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-number">
                  <AnimatedCounter end={2500} suffix="+" />
                </span>
                <span className="hero-stat-label">Happy Customers</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <span className="hero-stat-number">
                  <AnimatedCounter end={150} suffix="+" />
                </span>
                <span className="hero-stat-label">Premium Products</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <span className="hero-stat-number">
                  <AnimatedCounter end={50} suffix="+" />
                </span>
                <span className="hero-stat-label">Global Brands</span>
              </div>
            </div>
          </div>

          <div className="hero-scroll-indicator">
            <div className="hero-scroll-line" />
            <span>Scroll</span>
          </div>
        </section>

        {/* ===== MARQUEE ===== */}
        <div className="marquee-section">
          <div className="marquee-track">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="marquee-content">
                <span>FREE SHIPPING OVER $100</span>
                <span className="marquee-dot" />
                <span>30-DAY RETURNS</span>
                <span className="marquee-dot" />
                <span>SECURE CHECKOUT</span>
                <span className="marquee-dot" />
                <span>PREMIUM QUALITY</span>
                <span className="marquee-dot" />
              </div>
            ))}
          </div>
        </div>

        {/* ===== FEATURED PRODUCTS ===== */}
        <section className="section">
          <div className="section-container">
            <ScrollReveal>
              <div className="section-header">
                <span className="section-tag">Curated for you</span>
                <h2 className="section-title">
                  <GradientText from="#c8a45c" via="#a89060" to="#d4a574">
                    Featured Drops
                  </GradientText>
                </h2>
                <p className="section-desc">Hand-picked products that define modern living.</p>
              </div>
            </ScrollReveal>

            <div className="featured-grid">
              {featured.map((product, i) => (
                <ScrollReveal key={product.id} delay={i * 150} direction="up">
                  <Link to={`/product/${product.id}`} className="featured-card">
                    <div className="featured-card-image">
                      <img src={product.image} alt={product.name} loading="lazy" />
                      <div className="featured-card-overlay">
                        <span className="btn btn-primary btn-sm">View Details</span>
                      </div>
                    </div>
                    {product.badge && <span className="product-badge">{product.badge}</span>}
                    <div className="featured-card-info">
                      <h3>{product.name}</h3>
                      <div className="featured-card-meta">
                        <div className="featured-card-rating">
                          <Star size={14} fill="#e8d5b0" stroke="#e8d5b0" />
                          <span>{product.rating}</span>
                          <span className="text-muted">({product.reviews})</span>
                        </div>
                        <div className="featured-card-price">
                          <span className="price-current">${product.price}</span>
                          <span className="price-original">${product.originalPrice}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== PARALLAX BANNER ===== */}
        <ParallaxSection
          backgroundImage="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80"
          speed={0.4}
          overlayColor="linear-gradient(135deg, rgba(10,10,20,0.85), rgba(120,90,30,0.6))"
          height="60vh"
        >
          <div className="parallax-banner-content">
            <ScrollReveal>
              <GlitchText text="ECLYPSE" className="parallax-glitch" as="h2" />
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="parallax-banner-text">
                Where style meets substance. Every product tells a story.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <Magnet strength={0.15}>
                <Link to="/products" className="btn btn-primary btn-lg">
                  Explore Collection <ArrowRight size={18} />
                </Link>
              </Magnet>
            </ScrollReveal>
          </div>
        </ParallaxSection>

        {/* ===== TRENDING ===== */}
        <section className="section">
          <div className="section-container">
            <ScrollReveal>
              <div className="section-header">
                <span className="section-tag">What's hot</span>
                <h2 className="section-title">Trending Now</h2>
                <p className="section-desc">The latest products flying off our shelves.</p>
              </div>
            </ScrollReveal>

            <div className="trending-grid">
              {trending.map((product, i) => (
                <ScrollReveal key={product.id} delay={i * 100} direction={i % 2 === 0 ? "left" : "right"}>
                  <div className="trending-card">
                    <Link to={`/product/${product.id}`} className="trending-card-image">
                      <img src={product.image} alt={product.name} loading="lazy" />
                    </Link>
                    <div className="trending-card-info">
                      {product.badge && <span className="product-badge product-badge-sm">{product.badge}</span>}
                      <h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
                      <p className="trending-card-desc">{product.description.slice(0, 100)}...</p>
                      <div className="trending-card-bottom">
                        <div>
                          <span className="price-current">${product.price}</span>
                          <span className="price-original">${product.originalPrice}</span>
                        </div>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => { addToCart(product); addToast(`${product.name} added to cart`, 'cart'); }}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CATEGORIES ===== */}
        <section className="section section-dark">
          <div className="section-container">
            <ScrollReveal>
              <div className="section-header">
                <span className="section-tag">Browse by</span>
                <h2 className="section-title">Categories</h2>
              </div>
            </ScrollReveal>

            <div className="categories-grid">
              {[
                { name: "Lighting", image: "https://images.unsplash.com/photo-1677029907981-e9a44fb7409a?w=600&q=80", count: 5 },
                { name: "Desk Setup", image: "https://images.unsplash.com/photo-1715078795172-c1636d5bc845?w=600&q=80", count: 5 },
                { name: "Tech", image: "https://images.unsplash.com/photo-1526920929362-5b26677c148c?w=600&q=80", count: 4 },
                { name: "Lifestyle", image: "https://images.unsplash.com/photo-1526385159909-196a9ac0ef64?w=600&q=80", count: 4 },
              ].map((cat, i) => (
                <ScrollReveal key={cat.name} delay={i * 100}>
                  <Link to={`/products?category=${cat.name}`} className="category-card">
                    <img src={cat.image} alt={cat.name} loading="lazy" />
                    <div className="category-card-overlay">
                      <h3>{cat.name}</h3>
                      <span>{cat.count} Products</span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FEATURES ===== */}
        <section className="section">
          <div className="section-container">
            <div className="features-grid">
              {[
                { icon: <Truck size={28} />, title: "Free Shipping", desc: "On orders over $100. Fast & reliable worldwide delivery." },
                { icon: <Shield size={28} />, title: "Secure Payment", desc: "256-bit SSL encryption. Your data is always safe with us." },
                { icon: <RefreshCw size={28} />, title: "30-Day Returns", desc: "Not satisfied? Return within 30 days for a full refund." },
                { icon: <Zap size={28} />, title: "24/7 Support", desc: "Our team is here to help, any time day or night." },
              ].map((feature, i) => (
                <ScrollReveal key={feature.title} delay={i * 100}>
                  <div className="feature-card">
                    <div className="feature-icon">{feature.icon}</div>
                    <h3>{feature.title}</h3>
                    <p>{feature.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <ParallaxSection
          backgroundImage="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1600&q=80"
          speed={0.3}
          overlayColor="linear-gradient(135deg, rgba(10,10,20,0.9), rgba(80,60,20,0.7))"
          height="50vh"
        >
          <div className="cta-content">
            <ScrollReveal>
              <h2 className="cta-title">Ready to Transform Your Style?</h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="cta-desc">Join thousands of satisfied customers who trust ECLYPSE for their premium lifestyle needs.</p>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <div className="cta-actions">
                <Magnet strength={0.15}>
                  <Link to="/signup" className="btn btn-primary btn-lg">
                    Create Account <ArrowRight size={18} />
                  </Link>
                </Magnet>
              </div>
            </ScrollReveal>
          </div>
        </ParallaxSection>
      </div>
    </ClickSpark>
  );
}

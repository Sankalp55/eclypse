import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Heart, ShoppingCart, Minus, Plus, ChevronRight, Truck, Shield, RefreshCw, Check } from 'lucide-react';
import { useProducts, useProduct } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../components/ui/Toast';
import ScrollReveal from '../components/ui/ScrollReveal';
import GradientText from '../components/ui/GradientText';
import Magnet from '../components/ui/Magnet';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading: productLoading } = useProduct(id);
  const { products } = useProducts();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToast } = useToast();

  if (productLoading) {
    return (
      <div className="not-found-page">
        <p style={{ color: 'var(--text-muted)' }}>Loading...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="not-found-page">
        <h2>Product not found</h2>
        <Link to="/products" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    addToast(`${product.name} added to cart (x${quantity})`, 'cart');
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/products">Shop</Link>
          <ChevronRight size={14} />
          <Link to={`/products?category=${product.category}`}>{product.category}</Link>
          <ChevronRight size={14} />
          <span>{product.name}</span>
        </nav>

        <div className="product-detail-grid">
          {/* Images */}
          <ScrollReveal direction="left">
            <div className="product-images">
              <div className="product-main-image">
                <img src={product.images[selectedImage]} alt={product.name} />
                {product.badge && <span className="product-badge product-badge-lg">{product.badge}</span>}
              </div>
              {product.images.length > 1 && (
                <div className="product-thumbnails">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      className={`product-thumbnail ${i === selectedImage ? 'active' : ''}`}
                      onClick={() => setSelectedImage(i)}
                    >
                      <img src={img} alt={`${product.name} ${i + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal direction="right" delay={200}>
            <div className="product-info">
              <span className="product-info-category">{product.category}</span>
              <h1 className="product-info-name">{product.name}</h1>

              <div className="product-info-rating">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < Math.floor(product.rating) ? "#e8d5b0" : "none"}
                      stroke="#e8d5b0"
                    />
                  ))}
                </div>
                <span>{product.rating}</span>
                <span className="text-muted">({product.reviews} reviews)</span>
              </div>

              <div className="product-info-price">
                <span className="price-big">${product.price}</span>
                <span className="price-original-big">${product.originalPrice}</span>
                <span className="price-discount">-{discount}%</span>
              </div>

              <p className="product-info-desc">{product.description}</p>

              <div className="product-features">
                {product.features.map(f => (
                  <div key={f} className="product-feature">
                    <Check size={14} />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <div className="product-quantity">
                <span className="quantity-label">Quantity</span>
                <div className="quantity-control">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button>
                </div>
              </div>

              <div className="product-actions-row">
                <Magnet strength={0.1}>
                  <button
                    className={`btn btn-primary btn-lg btn-flex ${addedToCart ? 'btn-success' : ''}`}
                    onClick={handleAddToCart}
                  >
                    {addedToCart ? (
                      <><Check size={18} /> Added!</>
                    ) : (
                      <><ShoppingCart size={18} /> Add to Cart</>
                    )}
                  </button>
                </Magnet>
                <button
                  className={`btn btn-ghost btn-lg btn-icon ${isInWishlist(product.id) ? 'btn-wishlist-active' : ''}`}
                  onClick={() => { toggleWishlist(product); addToast(isInWishlist(product.id) ? 'Removed from wishlist' : `${product.name} saved to wishlist`, 'wishlist'); }}
                >
                  <Heart size={20} fill={isInWishlist(product.id) ? "#ef4444" : "none"} />
                </button>
              </div>

              <div className="product-guarantees">
                <div className="guarantee">
                  <Truck size={18} />
                  <div>
                    <strong>Free Shipping</strong>
                    <span>On orders over $100</span>
                  </div>
                </div>
                <div className="guarantee">
                  <Shield size={18} />
                  <div>
                    <strong>Secure Payment</strong>
                    <span>256-bit SSL encryption</span>
                  </div>
                </div>
                <div className="guarantee">
                  <RefreshCw size={18} />
                  <div>
                    <strong>30-Day Returns</strong>
                    <span>Hassle-free returns</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="related-section">
            <ScrollReveal>
              <h2 className="section-title">
                <GradientText from="#c8a45c" via="#a89060" to="#d4a574">
                  You May Also Like
                </GradientText>
              </h2>
            </ScrollReveal>
            <div className="related-grid">
              {related.map((p, i) => (
                <ScrollReveal key={p.id} delay={i * 100}>
                  <Link to={`/product/${p.id}`} className="related-card" onClick={() => window.scrollTo(0, 0)}>
                    <div className="related-card-image">
                      <img src={p.image} alt={p.name} loading="lazy" />
                    </div>
                    <div className="related-card-info">
                      <h4>{p.name}</h4>
                      <span className="price-current">${p.price}</span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

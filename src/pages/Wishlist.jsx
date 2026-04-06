import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2, ArrowLeft } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/ui/Toast';
import ScrollReveal from '../components/ui/ScrollReveal';
import GradientText from '../components/ui/GradientText';
import './Wishlist.css';

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleMoveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
    addToast(`${product.name} moved to cart`, 'cart');
  };

  if (items.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="cart-empty">
          <Heart size={64} strokeWidth={1} />
          <h2>Your wishlist is empty</h2>
          <p>Save items you love for later.</p>
          <Link to="/products" className="btn btn-primary btn-lg">
            <ArrowLeft size={18} /> Explore Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="wishlist-container">
        <ScrollReveal>
          <h1 className="wishlist-title">
            <GradientText from="#c8a45c" via="#d4a574" to="#e8d5b0">My Wishlist</GradientText>
            <span className="cart-count">{items.length} items</span>
          </h1>
        </ScrollReveal>

        <div className="wishlist-grid">
          {items.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 80}>
              <div className="wishlist-card">
                <Link to={`/product/${product.id}`} className="wishlist-card-image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                </Link>
                <div className="wishlist-card-info">
                  <Link to={`/product/${product.id}`} className="wishlist-card-name">{product.name}</Link>
                  <span className="wishlist-card-category">{product.category}</span>
                  <div className="wishlist-card-price">
                    <span className="price-current">${product.price}</span>
                    <span className="price-original">${product.originalPrice}</span>
                  </div>
                  <div className="wishlist-card-actions">
                    <button className="btn btn-primary btn-sm" onClick={() => handleMoveToCart(product)}>
                      <ShoppingCart size={14} /> Move to Cart
                    </button>
                    <button className="btn btn-ghost btn-sm btn-danger" onClick={() => removeFromWishlist(product.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}

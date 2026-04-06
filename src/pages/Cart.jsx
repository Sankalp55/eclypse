import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ScrollReveal from '../components/ui/ScrollReveal';
import GradientText from '../components/ui/GradientText';
import './Cart.css';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, subtotal, shipping, tax, total, totalItems } = useCart();

  const cartBg = (
    <div className="cart-bg">
      <img
        className="cart-bg-image"
        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80"
        alt=""
      />
      <div className="cart-bg-overlay" />
    </div>
  );

  if (items.length === 0) {
    return (
      <div className="cart-page">
        {cartBg}
        <div className="cart-empty" style={{ position: 'relative', zIndex: 1 }}>
          <ShoppingBag size={64} strokeWidth={1} />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/products" className="btn btn-primary btn-lg">
            <ArrowLeft size={18} /> Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      {cartBg}
      <div className="cart-container" style={{ position: 'relative', zIndex: 1 }}>
        <ScrollReveal>
          <h1 className="cart-title">
            <GradientText from="#c8a45c" via="#a89060" to="#d4a574">Shopping Cart</GradientText>
            <span className="cart-count">{totalItems} items</span>
          </h1>
        </ScrollReveal>

        <div className="cart-grid">
          <div className="cart-items">
            {items.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 50}>
                <div className="cart-item">
                  <Link to={`/product/${item.id}`} className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </Link>
                  <div className="cart-item-info">
                    <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
                    <span className="cart-item-category">{item.category}</span>
                    <div className="cart-item-bottom">
                      <div className="quantity-control">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                  <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="right" delay={200}>
            <div className="cart-summary">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="free-badge">FREE</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="summary-row">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              {shipping > 0 && (
                <div className="shipping-note">
                  Add ${(100 - subtotal).toFixed(2)} more for free shipping!
                </div>
              )}
              <hr className="summary-divider" />
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <Link to="/checkout" className="btn btn-primary btn-full btn-lg">
                Proceed to Checkout <ArrowRight size={18} />
              </Link>
              <Link to="/products" className="btn btn-ghost btn-full">
                Continue Shopping
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

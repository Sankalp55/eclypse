import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, Lock, Check, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../hooks/useOrders';
import ScrollReveal from '../components/ui/ScrollReveal';
import GradientText from '../components/ui/GradientText';
import './Checkout.css';

export default function Checkout() {
  const { items, subtotal, shipping, tax, total, clearCart } = useCart();
  const { user, rawUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [processing, setProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const [shipping_info, setShippingInfo] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'US'
  });

  const [payment, setPayment] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  });

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="checkout-page">
        <div className="cart-empty">
          <ShoppingBag size={64} strokeWidth={1} />
          <h2>Your cart is empty</h2>
          <Link to="/products" className="btn btn-primary btn-lg">
            <ArrowLeft size={18} /> Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="checkout-page">
        <div className="order-success">
          <div className="success-icon">
            <Check size={48} />
          </div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for your purchase. Your order #ECL-{Date.now().toString().slice(-6)} has been confirmed.</p>
          <p className="success-email">A confirmation email has been sent to <strong>{shipping_info.email}</strong></p>
          <div className="success-actions">
            <Link to="/products" className="btn btn-primary btn-lg">Continue Shopping</Link>
            <Link to="/" className="btn btn-ghost btn-lg">Go Home</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);

    if (rawUser) {
      const result = await createOrder({
        userId: rawUser.id,
        items,
        subtotal,
        shipping,
        tax,
        total,
        shippingInfo: shipping_info,
      });
      if (result.error) {
        setProcessing(false);
        return;
      }
    }

    await clearCart();
    setOrderComplete(true);
    setProcessing(false);
  };

  const formatCardNumber = (val) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 16);
    return cleaned.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (val) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 4);
    if (cleaned.length >= 3) return cleaned.slice(0, 2) + '/' + cleaned.slice(2);
    return cleaned;
  };

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <ScrollReveal>
          <h1 className="checkout-title">
            <GradientText from="#c8a45c" via="#a89060" to="#d4a574">Checkout</GradientText>
          </h1>
        </ScrollReveal>

        {/* Steps */}
        <div className="checkout-steps">
          <div className={`checkout-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
            <div className="step-number">{step > 1 ? <Check size={16} /> : '1'}</div>
            <span>Shipping</span>
          </div>
          <div className="step-line" />
          <div className={`checkout-step ${step >= 2 ? 'active' : ''}`}>
            <div className="step-number">2</div>
            <span>Payment</span>
          </div>
        </div>

        <div className="checkout-grid">
          <div className="checkout-form-area">
            {step === 1 && (
              <ScrollReveal>
                <form onSubmit={handleShippingSubmit} className="checkout-form">
                  <h3>Shipping Information</h3>
                  <div className="form-row">
                    <div className="input-group-vertical">
                      <label>First Name</label>
                      <input
                        type="text" required value={shipping_info.firstName}
                        onChange={(e) => setShippingInfo({ ...shipping_info, firstName: e.target.value })}
                      />
                    </div>
                    <div className="input-group-vertical">
                      <label>Last Name</label>
                      <input
                        type="text" required value={shipping_info.lastName}
                        onChange={(e) => setShippingInfo({ ...shipping_info, lastName: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="input-group-vertical">
                    <label>Email</label>
                    <input
                      type="email" required value={shipping_info.email}
                      onChange={(e) => setShippingInfo({ ...shipping_info, email: e.target.value })}
                    />
                  </div>
                  <div className="input-group-vertical">
                    <label>Address</label>
                    <input
                      type="text" required placeholder="Street address" value={shipping_info.address}
                      onChange={(e) => setShippingInfo({ ...shipping_info, address: e.target.value })}
                    />
                  </div>
                  <div className="form-row form-row-3">
                    <div className="input-group-vertical">
                      <label>City</label>
                      <input
                        type="text" required value={shipping_info.city}
                        onChange={(e) => setShippingInfo({ ...shipping_info, city: e.target.value })}
                      />
                    </div>
                    <div className="input-group-vertical">
                      <label>State</label>
                      <input
                        type="text" required value={shipping_info.state}
                        onChange={(e) => setShippingInfo({ ...shipping_info, state: e.target.value })}
                      />
                    </div>
                    <div className="input-group-vertical">
                      <label>ZIP Code</label>
                      <input
                        type="text" required value={shipping_info.zip}
                        onChange={(e) => setShippingInfo({ ...shipping_info, zip: e.target.value })}
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary btn-full btn-lg">
                    Continue to Payment
                  </button>
                </form>
              </ScrollReveal>
            )}

            {step === 2 && (
              <ScrollReveal>
                <form onSubmit={handlePaymentSubmit} className="checkout-form">
                  <div className="form-header">
                    <h3><CreditCard size={20} /> Payment Details</h3>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStep(1)}>
                      <ArrowLeft size={14} /> Back
                    </button>
                  </div>
                  <div className="secure-badge">
                    <Lock size={14} />
                    <span>Your payment information is encrypted and secure</span>
                  </div>
                  <div className="input-group-vertical">
                    <label>Card Number</label>
                    <input
                      type="text" required placeholder="1234 5678 9012 3456"
                      value={payment.cardNumber}
                      onChange={(e) => setPayment({ ...payment, cardNumber: formatCardNumber(e.target.value) })}
                      maxLength={19}
                    />
                  </div>
                  <div className="input-group-vertical">
                    <label>Cardholder Name</label>
                    <input
                      type="text" required placeholder="Name on card"
                      value={payment.cardName}
                      onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                    />
                  </div>
                  <div className="form-row">
                    <div className="input-group-vertical">
                      <label>Expiry Date</label>
                      <input
                        type="text" required placeholder="MM/YY"
                        value={payment.expiry}
                        onChange={(e) => setPayment({ ...payment, expiry: formatExpiry(e.target.value) })}
                        maxLength={5}
                      />
                    </div>
                    <div className="input-group-vertical">
                      <label>CVV</label>
                      <input
                        type="text" required placeholder="123"
                        value={payment.cvv}
                        onChange={(e) => setPayment({ ...payment, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                        maxLength={4}
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={processing}>
                    {processing ? (
                      <><span className="btn-loader" /> Processing...</>
                    ) : (
                      <>Pay ${total.toFixed(2)}</>
                    )}
                  </button>
                </form>
              </ScrollReveal>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <ScrollReveal direction="right" delay={200}>
            <div className="checkout-summary">
              <h3>Order Summary</h3>
              <div className="checkout-items">
                {items.map(item => (
                  <div key={item.id} className="checkout-item">
                    <div className="checkout-item-image">
                      <img src={item.image} alt={item.name} />
                      <span className="checkout-item-qty">{item.quantity}</span>
                    </div>
                    <div className="checkout-item-info">
                      <span className="checkout-item-name">{item.name}</span>
                      <span className="checkout-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
              <hr className="summary-divider" />
              <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
              <div className="summary-row"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
              <hr className="summary-divider" />
              <div className="summary-row summary-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

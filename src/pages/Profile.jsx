import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, LogOut, Save, Heart, ShoppingCart, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ScrollReveal from '../components/ui/ScrollReveal';
import GradientText from '../components/ui/GradientText';
import './Profile.css';

export default function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [saved, setSaved] = useState(false);

  if (!user) {
    return (
      <div className="profile-page">
        <div className="cart-empty">
          <User size={64} strokeWidth={1} />
          <h2>You're not logged in</h2>
          <p>Sign in to view your profile.</p>
          <Link to="/login" className="btn btn-primary btn-lg">Sign In</Link>
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    await updateProfile({ name });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <ScrollReveal>
          <h1 className="profile-title">
            <GradientText from="#c8a45c" via="#a89060" to="#d4a574">My Profile</GradientText>
          </h1>
        </ScrollReveal>

        <div className="profile-grid">
          <ScrollReveal direction="left">
            <div className="profile-card">
              <div className="profile-avatar-lg">
                {user.avatar || user.name?.charAt(0)}
              </div>
              <h2 className="profile-name">{user.name}</h2>
              <p className="profile-email">{user.email}</p>

              <div className="profile-quick-stats">
                <Link to="/cart" className="profile-quick-stat">
                  <ShoppingCart size={18} />
                  <span>{totalItems}</span>
                  <small>Cart Items</small>
                </Link>
                <Link to="/wishlist" className="profile-quick-stat">
                  <Heart size={18} />
                  <span>{wishlistItems.length}</span>
                  <small>Wishlist</small>
                </Link>
                <div className="profile-quick-stat">
                  <Package size={18} />
                  <span>0</span>
                  <small>Orders</small>
                </div>
              </div>

              <button className="btn btn-ghost btn-full btn-logout" onClick={handleLogout}>
                <LogOut size={18} /> Log Out
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={200}>
            <div className="profile-details">
              <div className="profile-section">
                <div className="profile-section-header">
                  <h3>Personal Information</h3>
                  {!editing && (
                    <button className="btn btn-ghost btn-sm" onClick={() => setEditing(true)}>
                      Edit
                    </button>
                  )}
                </div>

                {saved && (
                  <div className="profile-saved">Profile updated successfully!</div>
                )}

                <div className="profile-fields">
                  <div className="profile-field">
                    <label><User size={14} /> Full Name</label>
                    {editing ? (
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="profile-input"
                      />
                    ) : (
                      <span>{user.name}</span>
                    )}
                  </div>
                  <div className="profile-field">
                    <label><Mail size={14} /> Email</label>
                    <span>{user.email}</span>
                  </div>
                </div>

                {editing && (
                  <div className="profile-edit-actions">
                    <button className="btn btn-primary btn-sm" onClick={handleSave}>
                      <Save size={14} /> Save Changes
                    </button>
                    <button className="btn btn-ghost btn-sm" onClick={() => { setEditing(false); setName(user.name); }}>
                      Cancel
                    </button>
                  </div>
                )}
              </div>

              <div className="profile-section">
                <h3>Quick Links</h3>
                <div className="profile-links">
                  <Link to="/cart" className="profile-link">
                    <ShoppingCart size={18} />
                    <div>
                      <strong>Shopping Cart</strong>
                      <span>{totalItems} items</span>
                    </div>
                  </Link>
                  <Link to="/wishlist" className="profile-link">
                    <Heart size={18} />
                    <div>
                      <strong>Wishlist</strong>
                      <span>{wishlistItems.length} saved items</span>
                    </div>
                  </Link>
                  <Link to="/products" className="profile-link">
                    <Package size={18} />
                    <div>
                      <strong>Browse Products</strong>
                      <span>Explore our collection</span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

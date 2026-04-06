import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, User, Menu, X, Search, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import Logo from './Logo';
import Magnet from '../ui/Magnet';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setProfileOpen(false);
  }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Shop' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <Logo size="small" />
        </Link>

        <div className={`navbar-links ${mobileOpen ? 'navbar-links-open' : ''}`}>
          <button className="navbar-close-mobile" onClick={() => setMobileOpen(false)}>
            <X size={24} />
          </button>
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar-link ${location.pathname === link.to ? 'navbar-link-active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="navbar-actions">
          <button className="navbar-icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
            <Search size={20} />
          </button>

          <Magnet strength={0.2}>
            <Link to="/wishlist" className="navbar-icon-btn" aria-label="Wishlist">
              <Heart size={20} />
              {wishlistItems.length > 0 && <span className="navbar-badge">{wishlistItems.length}</span>}
            </Link>
          </Magnet>

          <Magnet strength={0.2}>
            <Link to="/cart" className="navbar-icon-btn" aria-label="Cart">
              <ShoppingCart size={20} />
              {totalItems > 0 && <span className="navbar-badge">{totalItems}</span>}
            </Link>
          </Magnet>

          {user ? (
            <div className="navbar-profile-wrapper">
              <button className="navbar-avatar-btn" onClick={() => setProfileOpen(!profileOpen)}>
                <div className="navbar-avatar">{user.avatar || user.name?.charAt(0)}</div>
              </button>
              {profileOpen && (
                <div className="navbar-profile-dropdown">
                  <div className="navbar-profile-header">
                    <div className="navbar-avatar-lg">{user.avatar || user.name?.charAt(0)}</div>
                    <div>
                      <div className="navbar-profile-name">{user.name}</div>
                      <div className="navbar-profile-email">{user.email}</div>
                    </div>
                  </div>
                  <hr className="navbar-divider" />
                  <Link to="/profile" className="navbar-dropdown-item">
                    <User size={16} /> My Profile
                  </Link>
                  <Link to="/wishlist" className="navbar-dropdown-item">
                    <Heart size={16} /> Wishlist
                  </Link>
                  <Link to="/cart" className="navbar-dropdown-item">
                    <ShoppingCart size={16} /> Cart
                  </Link>
                  <Link to="/admin" className="navbar-dropdown-item">
                    <Settings size={16} /> Manage Products
                  </Link>
                  <hr className="navbar-divider" />
                  <button className="navbar-dropdown-item navbar-logout" onClick={handleLogout}>
                    <LogOut size={16} /> Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="navbar-icon-btn" aria-label="Account">
              <User size={20} />
            </Link>
          )}

          <button className="navbar-hamburger" onClick={() => setMobileOpen(true)} aria-label="Menu">
            <Menu size={24} />
          </button>
        </div>
      </div>

      <div className={`navbar-search ${searchOpen ? 'navbar-search-open' : ''}`}>
        <form onSubmit={handleSearch} className="navbar-search-form">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus={searchOpen}
          />
          <button type="button" onClick={() => setSearchOpen(false)}>
            <X size={18} />
          </button>
        </form>
      </div>
    </nav>
  );
}

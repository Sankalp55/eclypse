import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Star, Heart, ShoppingCart, Grid, List, X } from 'lucide-react';
import { useProducts, categories } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ScrollReveal from '../components/ui/ScrollReveal';
import GradientText from '../components/ui/GradientText';
import { useToast } from '../components/ui/Toast';
import './Products.css';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 300]);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { products } = useProducts();
  const { addToast } = useToast();

  const activeCategory = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('search') || '';

  const setCategory = (cat) => {
    const params = new URLSearchParams(searchParams);
    if (cat === 'All') {
      params.delete('category');
    } else {
      params.set('category', cat);
    }
    setSearchParams(params);
  };

  const setSearch = (q) => {
    const params = new URLSearchParams(searchParams);
    if (q) {
      params.set('search', q);
    } else {
      params.delete('search');
    }
    setSearchParams(params);
  };

  const filtered = useMemo(() => {
    let result = [...products];

    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: break;
    }

    return result;
  }, [activeCategory, searchQuery, sortBy, priceRange]);

  return (
    <div className="products-page">
      <div className="products-hero">
        <h1>
          <GradientText from="#c8a45c" via="#a89060" to="#d4a574">
            {activeCategory === 'All' ? 'All Products' : activeCategory}
          </GradientText>
        </h1>
        <p>{filtered.length} products found</p>
      </div>

      <div className="products-container">
        <div className="products-toolbar">
          <div className="products-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearch(e.target.value)}
            />
            {searchQuery && (
              <button onClick={() => setSearch('')} className="search-clear"><X size={16} /></button>
            )}
          </div>

          <div className="products-toolbar-actions">
            <button
              className={`toolbar-btn ${filtersOpen ? 'active' : ''}`}
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              <SlidersHorizontal size={18} /> Filters
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="toolbar-select"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name: A-Z</option>
            </select>

            <div className="view-toggle">
              <button
                className={viewMode === 'grid' ? 'active' : ''}
                onClick={() => setViewMode('grid')}
              >
                <Grid size={18} />
              </button>
              <button
                className={viewMode === 'list' ? 'active' : ''}
                onClick={() => setViewMode('list')}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        {filtersOpen && (
          <div className="products-filters">
            <div className="filter-section">
              <h4>Category</h4>
              <div className="filter-chips">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`filter-chip ${activeCategory === cat ? 'active' : ''}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="filter-section">
              <h4>Price Range: ${priceRange[0]} - ${priceRange[1]}</h4>
              <input
                type="range"
                min="0"
                max="300"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="price-slider"
              />
            </div>
          </div>
        )}

        <div className="products-categories">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-chip ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="products-empty">
            <h3>No products found</h3>
            <p>Try adjusting your filters or search query.</p>
            <button className="btn btn-primary" onClick={() => { setSearch(''); setCategory('All'); }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div className={`products-grid ${viewMode === 'list' ? 'products-list' : ''}`}>
            {filtered.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 50} direction="up">
                <div className={`product-card ${viewMode === 'list' ? 'product-card-list' : ''}`}>
                  <Link to={`/product/${product.id}`} className="product-card-image">
                    <img src={product.image} alt={product.name} loading="lazy" />
                    {product.badge && <span className="product-badge">{product.badge}</span>}
                    <div className="product-card-actions">
                      <button
                        className={`product-action-btn ${isInWishlist(product.id) ? 'active' : ''}`}
                        onClick={(e) => { e.preventDefault(); toggleWishlist(product); addToast(isInWishlist(product.id) ? 'Removed from wishlist' : `${product.name} added to wishlist`, 'wishlist'); }}
                      >
                        <Heart size={18} fill={isInWishlist(product.id) ? "#ef4444" : "none"} />
                      </button>
                    </div>
                  </Link>
                  <div className="product-card-info">
                    <span className="product-card-category">{product.category}</span>
                    <h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
                    {viewMode === 'list' && (
                      <p className="product-card-desc">{product.description}</p>
                    )}
                    <div className="product-card-rating">
                      <Star size={14} fill="#e8d5b0" stroke="#e8d5b0" />
                      <span>{product.rating}</span>
                      <span className="text-muted">({product.reviews})</span>
                    </div>
                    <div className="product-card-bottom">
                      <div className="product-card-price">
                        <span className="price-current">${product.price}</span>
                        <span className="price-original">${product.originalPrice}</span>
                      </div>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => { addToCart(product); addToast(`${product.name} added to cart`, 'cart'); }}
                      >
                        <ShoppingCart size={14} /> Add
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

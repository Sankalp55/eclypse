import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Pencil, Trash2, Save, X, Image, Package } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import ScrollReveal from '../components/ui/ScrollReveal';
import GradientText from '../components/ui/GradientText';
import './Admin.css';

const emptyProduct = {
  name: '', price: '', original_price: '', category: 'Electronics',
  image: '', images: '', description: '', features: '',
  in_stock: true, badge: '',
};

export default function Admin() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // product id or 'new'
  const [form, setForm] = useState(emptyProduct);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    if (!user) navigate('/login');
    fetchProducts();
  }, [user]);

  const fetchProducts = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    setProducts(data || []);
    setLoading(false);
  };

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleEdit = (product) => {
    setEditing(product.id);
    setForm({
      name: product.name,
      price: product.price,
      original_price: product.original_price || '',
      category: product.category,
      image: product.image,
      images: (product.images || []).join('\n'),
      description: product.description || '',
      features: (product.features || []).join(', '),
      in_stock: product.in_stock,
      badge: product.badge || '',
    });
  };

  const handleNew = () => {
    setEditing('new');
    setForm(emptyProduct);
  };

  const handleCancel = () => {
    setEditing(null);
    setForm(emptyProduct);
  };

  const handleSave = async () => {
    if (!form.name || !form.price || !form.image) {
      showMessage('Name, price, and image URL are required');
      return;
    }

    setSaving(true);
    const productData = {
      name: form.name,
      price: parseFloat(form.price),
      original_price: form.original_price ? parseFloat(form.original_price) : null,
      category: form.category,
      image: form.image.trim(),
      images: form.images ? form.images.split('\n').map(u => u.trim()).filter(Boolean) : [form.image.trim()],
      description: form.description,
      features: form.features ? form.features.split(',').map(f => f.trim()).filter(Boolean) : [],
      in_stock: form.in_stock,
      badge: form.badge || null,
    };

    if (editing === 'new') {
      const { error } = await supabase.from('products').insert(productData);
      if (error) {
        showMessage('Error: ' + error.message);
      } else {
        showMessage('Product added successfully!');
      }
    } else {
      const { error } = await supabase.from('products').update(productData).eq('id', editing);
      if (error) {
        showMessage('Error: ' + error.message);
      } else {
        showMessage('Product updated successfully!');
      }
    }

    setSaving(false);
    setEditing(null);
    setForm(emptyProduct);
    fetchProducts();
  };

  const handleDelete = async (id) => {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (!error) {
      showMessage('Product deleted');
      setDeleteConfirm(null);
      fetchProducts();
    }
  };

  const categories = ['Electronics', 'Fashion', 'Home', 'Accessories', 'Bags', 'Beauty', 'Sports', 'Other'];
  const badges = ['', 'Best Seller', 'New', 'Trending', 'Premium', 'Sale', 'Limited'];

  return (
    <div className="admin-page">
      <div className="admin-container">
        <ScrollReveal>
          <div className="admin-header">
            <div>
              <h1>
                <GradientText from="#c8a45c" via="#a89060" to="#d4a574">Product Manager</GradientText>
              </h1>
              <p className="admin-subtitle">{products.length} products in store</p>
            </div>
            <button className="btn btn-primary" onClick={handleNew}>
              <Plus size={18} /> Add Product
            </button>
          </div>
        </ScrollReveal>

        {message && (
          <div className={`admin-message ${message.startsWith('Error') ? 'admin-message-error' : ''}`}>
            {message}
          </div>
        )}

        {/* ===== ADD / EDIT FORM ===== */}
        {editing !== null && (
          <div className="admin-form-card">
            <div className="admin-form-header">
              <h3>{editing === 'new' ? 'Add New Product' : 'Edit Product'}</h3>
              <button className="btn btn-ghost btn-sm" onClick={handleCancel}><X size={16} /></button>
            </div>

            <div className="admin-form">
              <div className="admin-form-row">
                <div className="admin-field">
                  <label>Product Name *</label>
                  <input
                    type="text" value={form.name} placeholder="e.g. Wireless Earbuds Pro"
                    onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>Category</label>
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="admin-form-row admin-form-row-3">
                <div className="admin-field">
                  <label>Selling Price * ($)</label>
                  <input
                    type="number" step="0.01" value={form.price} placeholder="29.99"
                    onChange={e => setForm({ ...form, price: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>Original Price ($)</label>
                  <input
                    type="number" step="0.01" value={form.original_price} placeholder="49.99"
                    onChange={e => setForm({ ...form, original_price: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>Badge</label>
                  <select value={form.badge} onChange={e => setForm({ ...form, badge: e.target.value })}>
                    {badges.map(b => <option key={b} value={b}>{b || 'None'}</option>)}
                  </select>
                </div>
              </div>

              <div className="admin-field">
                <label>Main Image URL *</label>
                <input
                  type="url" value={form.image} placeholder="https://images.unsplash.com/..."
                  onChange={e => setForm({ ...form, image: e.target.value })}
                />
                {form.image && (
                  <div className="admin-image-preview">
                    <img src={form.image} alt="Preview" onError={e => e.target.style.display = 'none'} />
                  </div>
                )}
              </div>

              <div className="admin-field">
                <label>Additional Image URLs (one per line)</label>
                <textarea
                  value={form.images} rows={3} placeholder={"https://image1.com/photo.jpg\nhttps://image2.com/photo.jpg"}
                  onChange={e => setForm({ ...form, images: e.target.value })}
                />
              </div>

              <div className="admin-field">
                <label>Description</label>
                <textarea
                  value={form.description} rows={3}
                  placeholder="Premium quality product with amazing features..."
                  onChange={e => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div className="admin-form-row">
                <div className="admin-field">
                  <label>Features (comma separated)</label>
                  <input
                    type="text" value={form.features}
                    placeholder="Wireless, Waterproof, 20hr Battery"
                    onChange={e => setForm({ ...form, features: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>In Stock</label>
                  <select
                    value={form.in_stock ? 'true' : 'false'}
                    onChange={e => setForm({ ...form, in_stock: e.target.value === 'true' })}
                  >
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                </div>
              </div>

              <div className="admin-form-actions">
                <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                  {saving ? <span className="btn-loader" /> : <><Save size={16} /> {editing === 'new' ? 'Add Product' : 'Save Changes'}</>}
                </button>
                <button className="btn btn-ghost" onClick={handleCancel}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* ===== PRODUCT LIST ===== */}
        {loading ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem' }}>Loading products...</p>
        ) : products.length === 0 ? (
          <div className="admin-empty">
            <Package size={48} strokeWidth={1} />
            <h3>No products yet</h3>
            <p>Click "Add Product" to add your first dropshipping product.</p>
          </div>
        ) : (
          <div className="admin-products">
            {products.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 30}>
                <div className="admin-product-row">
                  <div className="admin-product-image">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="admin-product-info">
                    <h4>{product.name}</h4>
                    <div className="admin-product-meta">
                      <span className="admin-product-category">{product.category}</span>
                      {product.badge && <span className="admin-product-badge">{product.badge}</span>}
                      <span className={product.in_stock ? 'admin-stock' : 'admin-out-stock'}>
                        {product.in_stock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                  <div className="admin-product-price">
                    <span className="price-current">${Number(product.price).toFixed(2)}</span>
                    {product.original_price && (
                      <span className="price-original">${Number(product.original_price).toFixed(2)}</span>
                    )}
                  </div>
                  <div className="admin-product-actions">
                    <button className="btn btn-ghost btn-sm" onClick={() => handleEdit(product)}>
                      <Pencil size={14} />
                    </button>
                    {deleteConfirm === product.id ? (
                      <div className="admin-delete-confirm">
                        <button className="btn btn-sm admin-btn-danger" onClick={() => handleDelete(product.id)}>Delete</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => setDeleteConfirm(null)}>No</button>
                      </div>
                    ) : (
                      <button className="btn btn-ghost btn-sm" onClick={() => setDeleteConfirm(product.id)}>
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}

        {/* ===== TIPS ===== */}
        <div className="admin-tips">
          <h4>Dropshipping Tips</h4>
          <ul>
            <li>Copy product images from <strong>AliExpress</strong>, <strong>CJ Dropshipping</strong>, or <strong>Spocket</strong></li>
            <li>Set your selling price 2-3x the supplier price for healthy margins</li>
            <li>Use the original price field to show a "was $XX" crossed-out price</li>
            <li>Add badges like "Best Seller" or "Trending" to boost conversions</li>
            <li>Use high-quality product images — they make or break sales</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

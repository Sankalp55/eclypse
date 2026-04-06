-- =============================================
-- ECLYPSE DATABASE SCHEMA
-- Run this in Supabase SQL Editor (supabase.com/dashboard > SQL Editor)
-- =============================================

-- 1. PRODUCTS TABLE
CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2),
  category TEXT NOT NULL,
  image TEXT NOT NULL,
  images TEXT[] DEFAULT '{}',
  rating DECIMAL(2,1) DEFAULT 0,
  reviews_count INTEGER DEFAULT 0,
  description TEXT,
  features TEXT[] DEFAULT '{}',
  in_stock BOOLEAN DEFAULT true,
  badge TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. USER PROFILES TABLE (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  email TEXT,
  avatar_url TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. CART ITEMS TABLE
CREATE TABLE cart_items (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- 4. WISHLIST TABLE
CREATE TABLE wishlist_items (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- 5. ORDERS TABLE
CREATE TABLE orders (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending',
  subtotal DECIMAL(10,2) NOT NULL,
  shipping DECIMAL(10,2) NOT NULL DEFAULT 0,
  tax DECIMAL(10,2) NOT NULL DEFAULT 0,
  total DECIMAL(10,2) NOT NULL,
  shipping_name TEXT,
  shipping_email TEXT,
  shipping_address TEXT,
  shipping_city TEXT,
  shipping_state TEXT,
  shipping_zip TEXT,
  shipping_country TEXT DEFAULT 'US',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. ORDER ITEMS TABLE
CREATE TABLE order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id),
  product_name TEXT NOT NULL,
  product_image TEXT,
  price DECIMAL(10,2) NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1
);

-- 7. REVIEWS TABLE
CREATE TABLE reviews (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- =============================================
-- ROW LEVEL SECURITY POLICIES
-- =============================================

-- Products: everyone can read
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Products viewable by everyone" ON products FOR SELECT USING (true);

-- Profiles: users can read all, update own
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Profiles viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Cart: users manage own cart
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own cart" ON cart_items FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can add to own cart" ON cart_items FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own cart" ON cart_items FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete from own cart" ON cart_items FOR DELETE USING (auth.uid() = user_id);

-- Wishlist: users manage own wishlist
ALTER TABLE wishlist_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own wishlist" ON wishlist_items FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can add to own wishlist" ON wishlist_items FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete from own wishlist" ON wishlist_items FOR DELETE USING (auth.uid() = user_id);

-- Orders: users view own orders
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own orders" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own orders" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Order items: users view own order items
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own order items" ON order_items FOR SELECT
  USING (EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()));
CREATE POLICY "Users can insert own order items" ON order_items FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()));

-- Reviews: everyone reads, users manage own
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Reviews viewable by everyone" ON reviews FOR SELECT USING (true);
CREATE POLICY "Users can create own reviews" ON reviews FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own reviews" ON reviews FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own reviews" ON reviews FOR DELETE USING (auth.uid() = user_id);

-- =============================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- =============================================
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.email
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- =============================================
-- SEED PRODUCTS
-- =============================================
INSERT INTO products (name, price, original_price, category, image, images, rating, reviews_count, description, features, in_stock, badge) VALUES
('Noir Wireless Headphones', 89.99, 129.99, 'Electronics',
 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80','https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80','https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600&q=80'],
 4.8, 234, 'Premium wireless headphones with active noise cancellation, 40-hour battery life, and crystal-clear audio.',
 ARRAY['Active Noise Cancellation','40hr Battery','Bluetooth 5.3','Hi-Res Audio'], true, 'Best Seller'),

('Minimalist Canvas Backpack', 54.99, 79.99, 'Bags',
 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80','https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&q=80'],
 4.6, 189, 'Handcrafted canvas backpack with leather accents. Water-resistant, spacious, and perfect for urban exploration.',
 ARRAY['Water Resistant','Laptop Sleeve','Leather Accents','25L Capacity'], true, 'New'),

('Ceramic Aroma Diffuser', 39.99, 59.99, 'Home',
 'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1602928321679-560bb453f190?w=600&q=80'],
 4.7, 312, 'Elegant ceramic diffuser with LED mood lighting. Whisper-quiet operation, auto shut-off.',
 ARRAY['LED Mood Light','Auto Shut-off','400 sq ft Coverage','Whisper Quiet'], true, 'Trending'),

('Titanium Smart Watch', 199.99, 299.99, 'Electronics',
 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80','https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600&q=80'],
 4.9, 567, 'Premium titanium smartwatch with AMOLED display, health monitoring, GPS, and 7-day battery life.',
 ARRAY['AMOLED Display','Heart Rate Monitor','GPS Built-in','7-Day Battery'], true, 'Premium'),

('Handmade Leather Wallet', 34.99, 49.99, 'Accessories',
 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80'],
 4.5, 145, 'Full-grain leather wallet with RFID blocking. Slim profile fits 8 cards, cash, and coins.',
 ARRAY['RFID Blocking','Full-Grain Leather','Slim Profile','8 Card Slots'], true, NULL),

('Botanical Glass Terrarium', 44.99, 64.99, 'Home',
 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80'],
 4.4, 98, 'Geometric glass terrarium for succulents and air plants. Hand-soldered brass frame.',
 ARRAY['Hand-Soldered','Brass Frame','Crystal Clear Glass','Open Top Design'], true, NULL),

('Ultralight Running Shoes', 119.99, 159.99, 'Fashion',
 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80','https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80'],
 4.7, 421, 'Engineered mesh running shoes with responsive cushioning. Only 7.2oz per shoe.',
 ARRAY['7.2oz Ultralight','Responsive Cushion','Breathable Mesh','Carbon Plate'], true, 'Best Seller'),

('Portable Bluetooth Speaker', 59.99, 89.99, 'Electronics',
 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80'],
 4.6, 278, 'Waterproof portable speaker with 360-degree sound. 20-hour battery, deep bass.',
 ARRAY['IPX7 Waterproof','20hr Battery','360 Sound','Deep Bass'], true, NULL),

('Scandinavian Desk Lamp', 67.99, 94.99, 'Home',
 'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=600&q=80'],
 4.8, 156, 'Minimalist wooden desk lamp with adjustable arm and warm LED. Touch-dimming control.',
 ARRAY['Touch Dimming','USB Charging','Warm LED','Adjustable Arm'], true, 'New'),

('Premium Sunglasses', 79.99, 119.99, 'Accessories',
 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80'],
 4.5, 203, 'Polarized UV400 sunglasses with titanium frame. Ultra-lightweight at 22g.',
 ARRAY['Polarized UV400','Titanium Frame','22g Ultralight','Scratch Resistant'], true, NULL),

('Organic Cotton Hoodie', 64.99, 89.99, 'Fashion',
 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80'],
 4.6, 334, 'Heavyweight organic cotton hoodie with brushed fleece interior. Relaxed fit.',
 ARRAY['Organic Cotton','Brushed Fleece','Relaxed Fit','Reinforced Seams'], true, 'Trending'),

('Travel Duffel Bag', 74.99, 109.99, 'Bags',
 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80'],
 4.7, 187, 'Versatile duffel with shoe compartment, waterproof pocket, and padded shoulder strap.',
 ARRAY['Shoe Compartment','Waterproof Pocket','Expandable 35-45L','Padded Strap'], true, NULL);

-- =============================================
-- ECLYPSE NICHE PRODUCTS: Aesthetic Desk & Lifestyle Tech
-- Run AFTER migration.sql in Supabase SQL Editor
-- =============================================

DELETE FROM products;

INSERT INTO products (name, price, original_price, category, image, images, rating, reviews_count, description, features, in_stock, badge) VALUES

('Aurora Sunset Lamp', 29.99, 49.99, 'Lighting',
 'https://images.unsplash.com/photo-1756474215831-4e5f8309c6bc?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1756474215831-4e5f8309c6bc?w=600&q=80'],
 4.8, 1247, 'Transform any room into a golden-hour paradise. USB-powered sunset projection lamp creates the viral warm glow you see everywhere on TikTok.',
 ARRAY['180° Rotation Head','USB Powered','Golden Hour Glow','TikTok Viral'], true, 'Best Seller'),

('Galaxy Star Projector', 44.99, 79.99, 'Lighting',
 'https://images.unsplash.com/photo-1677029907981-e9a44fb7409a?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1677029907981-e9a44fb7409a?w=600&q=80'],
 4.9, 2103, 'Turn your ceiling into a galaxy. Nebula projector with laser stars, Bluetooth speaker, remote control, and timer mode.',
 ARRAY['Bluetooth Speaker','Remote Control','Timer Mode','16 Color Modes'], true, 'Trending'),

('Minimalist LED Desk Lamp', 34.99, 59.99, 'Lighting',
 'https://images.unsplash.com/photo-1551380701-5dd33d5b5d06?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1551380701-5dd33d5b5d06?w=600&q=80'],
 4.7, 891, 'Sleek wooden desk lamp with touch-sensitive dimming and 3 color temperatures. USB-C charging port built into the base.',
 ARRAY['Touch Dimming','3 Color Temps','USB-C Port','Wooden Base'], true, 'New'),

('RGB LED Strip Kit (5m)', 19.99, 34.99, 'Lighting',
 'https://images.unsplash.com/photo-1579790368487-58ced0672b96?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1579790368487-58ced0672b96?w=600&q=80'],
 4.6, 3412, 'App-controlled RGB LED strips with music sync. 16 million colors, smart home compatible.',
 ARRAY['App Control','Music Sync','16M Colors','Smart Home Ready'], true, NULL),

('Crystal LED Table Lamp', 39.99, 64.99, 'Lighting',
 'https://images.unsplash.com/photo-1617512483966-bcbfa69e94ee?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1617512483966-bcbfa69e94ee?w=600&q=80'],
 4.7, 567, 'Acrylic crystal-effect touch lamp with 16 RGB colors. Rechargeable, cordless. Diamond-cut design.',
 ARRAY['Touch Control','16 Colors','Rechargeable','Diamond Cut Design'], true, 'Premium'),

('Monitor Light Bar Pro', 42.99, 69.99, 'Desk Setup',
 'https://images.unsplash.com/photo-1715078795172-c1636d5bc845?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1715078795172-c1636d5bc845?w=600&q=80'],
 4.9, 1876, 'Screen-mounted LED light bar that eliminates glare and reduces eye strain. Auto-dimming sensor.',
 ARRAY['Auto Dimming','No Screen Glare','Touch Controls','USB-C Powered'], true, 'Best Seller'),

('Premium Felt Desk Mat', 24.99, 44.99, 'Desk Setup',
 'https://images.unsplash.com/photo-1596347909509-5ea01fb4b278?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1596347909509-5ea01fb4b278?w=600&q=80'],
 4.6, 2341, 'Oversized 80x40cm felt desk mat. Anti-slip rubber base, smooth mouse-friendly surface.',
 ARRAY['80x40cm XL Size','Anti-Slip Base','Spill Resistant','Mouse Optimized'], true, NULL),

('Magnetic Cable Organizer (3-Pack)', 14.99, 24.99, 'Desk Setup',
 'https://images.unsplash.com/photo-1644463589256-02679b9c0767?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1644463589256-02679b9c0767?w=600&q=80'],
 4.5, 4523, 'Silicone magnetic cable clips that keep charging cables organized and tangle-free.',
 ARRAY['Magnetic Hold','Fits All Cables','Adhesive Mount','3-Pack Value'], true, NULL),

('Aluminum Laptop Stand', 32.99, 54.99, 'Desk Setup',
 'https://images.unsplash.com/photo-1615983276036-8dd65aa005a3?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1615983276036-8dd65aa005a3?w=600&q=80'],
 4.8, 1654, 'Ergonomic aluminum laptop riser. Ventilated design keeps laptop cool. Fits 10-17 inches.',
 ARRAY['Ergonomic Height','Heat Ventilation','Fits 10-17"','Foldable Design'], true, 'Trending'),

('Desk Shelf Monitor Riser', 49.99, 84.99, 'Desk Setup',
 'https://images.unsplash.com/photo-1677100091694-a09a1e468a7b?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1677100091694-a09a1e468a7b?w=600&q=80'],
 4.7, 987, 'Bamboo monitor riser with built-in storage drawer and phone slot. Raises monitor 4 inches.',
 ARRAY['Storage Drawer','Phone Slot','Bamboo Material','4" Height Boost'], true, NULL),

('3-in-1 Wireless Charging Pad', 29.99, 49.99, 'Tech',
 'https://images.unsplash.com/photo-1698314440355-eaf5ff14899c?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1698314440355-eaf5ff14899c?w=600&q=80'],
 4.7, 1543, 'Charge phone, earbuds, and watch simultaneously. 15W fast charging, Qi compatible.',
 ARRAY['15W Fast Charge','3 Devices At Once','Qi Compatible','LED Indicator'], true, 'New'),

('Noise Cancelling Earbuds', 39.99, 69.99, 'Tech',
 'https://images.unsplash.com/photo-1512221472476-7e439affc029?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1512221472476-7e439affc029?w=600&q=80'],
 4.8, 2876, 'True wireless earbuds with hybrid ANC. 32-hour total battery, touch controls, IPX5 waterproof.',
 ARRAY['Active Noise Cancel','32hr Battery','IPX5 Waterproof','Touch Controls'], true, 'Best Seller'),

('Retro Mechanical Keyboard', 54.99, 89.99, 'Tech',
 'https://images.unsplash.com/photo-1526920929362-5b26677c148c?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1526920929362-5b26677c148c?w=600&q=80'],
 4.9, 1234, 'Compact 75% mechanical keyboard with vintage typewriter keycaps. Hot-swappable, RGB, Bluetooth + USB-C.',
 ARRAY['Hot-Swap Switches','Bluetooth + USB-C','RGB Backlit','Retro Keycaps'], true, 'Premium'),

('Portable Mini Speaker', 24.99, 39.99, 'Tech',
 'https://images.unsplash.com/photo-1594501432907-91214bfdd928?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1594501432907-91214bfdd928?w=600&q=80'],
 4.6, 1876, 'Ultra-compact Bluetooth speaker with 360° sound. IPX7 waterproof, 12-hour battery.',
 ARRAY['360° Sound','IPX7 Waterproof','12hr Battery','Carabiner Clip'], true, NULL),

('Smart Mug Warmer', 32.99, 54.99, 'Lifestyle',
 'https://images.unsplash.com/photo-1526385159909-196a9ac0ef64?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1526385159909-196a9ac0ef64?w=600&q=80'],
 4.7, 2156, 'Keep your coffee at the perfect temperature all day. USB-powered with 3 heat settings.',
 ARRAY['3 Heat Settings','Auto Shut-off','USB Powered','Universal Mug Fit'], true, 'Trending'),

('Aesthetic Insulated Bottle', 22.99, 37.99, 'Lifestyle',
 'https://images.unsplash.com/photo-1544003484-3cd181d17917?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1544003484-3cd181d17917?w=600&q=80'],
 4.5, 3245, 'Matte stainless steel bottle. Keeps drinks cold 24hrs or hot 12hrs. Leak-proof.',
 ARRAY['24hr Cold / 12hr Hot','Leak-Proof Lid','Wide Mouth','Matte Finish'], true, NULL),

('Portable Aroma Diffuser', 27.99, 44.99, 'Lifestyle',
 'https://images.unsplash.com/photo-1608571702346-bf078a741b19?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1608571702346-bf078a741b19?w=600&q=80'],
 4.8, 1432, 'Ceramic mini diffuser with color-changing LED. USB rechargeable, auto shut-off.',
 ARRAY['Color LED Light','USB Rechargeable','Auto Shut-off','Whisper Quiet'], true, NULL),

('Blue Light Blocking Glasses', 19.99, 34.99, 'Lifestyle',
 'https://images.unsplash.com/photo-1639789975707-965add2cf0e0?w=600&q=80',
 ARRAY['https://images.unsplash.com/photo-1639789975707-965add2cf0e0?w=600&q=80'],
 4.6, 5678, 'Protect your eyes during long screen sessions. Ultra-lightweight TR90 frame, anti-glare coating.',
 ARRAY['Blue Light Filter','Anti-Glare Coat','TR90 Frame (12g)','Unisex Style'], true, 'Best Seller');

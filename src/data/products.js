const products = [
  {
    id: 1, name: "Aurora Sunset Lamp", price: 29.99, originalPrice: 49.99, category: "Lighting",
    image: "https://images.unsplash.com/photo-1756474215831-4e5f8309c6bc?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1756474215831-4e5f8309c6bc?w=600&q=80"],
    rating: 4.8, reviews: 1247,
    description: "Transform any room into a golden-hour paradise. USB-powered sunset projection lamp creates the viral warm glow you see everywhere on TikTok.",
    features: ["180° Rotation Head", "USB Powered", "Golden Hour Glow", "TikTok Viral"], inStock: true, badge: "Best Seller"
  },
  {
    id: 2, name: "Galaxy Star Projector", price: 44.99, originalPrice: 79.99, category: "Lighting",
    image: "https://images.unsplash.com/photo-1677029907981-e9a44fb7409a?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1677029907981-e9a44fb7409a?w=600&q=80"],
    rating: 4.9, reviews: 2103,
    description: "Turn your ceiling into a galaxy. Nebula projector with laser stars, Bluetooth speaker, remote control, and timer mode for sleep.",
    features: ["Bluetooth Speaker", "Remote Control", "Timer Mode", "16 Color Modes"], inStock: true, badge: "Trending"
  },
  {
    id: 3, name: "Minimalist LED Desk Lamp", price: 34.99, originalPrice: 59.99, category: "Lighting",
    image: "https://images.unsplash.com/photo-1551380701-5dd33d5b5d06?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1551380701-5dd33d5b5d06?w=600&q=80"],
    rating: 4.7, reviews: 891,
    description: "Sleek wooden desk lamp with touch-sensitive dimming and 3 color temperatures. USB-C charging port built into the base.",
    features: ["Touch Dimming", "3 Color Temps", "USB-C Port", "Wooden Base"], inStock: true, badge: "New"
  },
  {
    id: 4, name: "RGB LED Strip Kit (5m)", price: 19.99, originalPrice: 34.99, category: "Lighting",
    image: "https://images.unsplash.com/photo-1579790368487-58ced0672b96?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1579790368487-58ced0672b96?w=600&q=80"],
    rating: 4.6, reviews: 3412,
    description: "App-controlled RGB LED strips with music sync. 16 million colors, smart home compatible. Adhesive backing for desks, shelves, TV backlighting.",
    features: ["App Control", "Music Sync", "16M Colors", "Smart Home Ready"], inStock: true, badge: null
  },
  {
    id: 5, name: "Crystal LED Table Lamp", price: 39.99, originalPrice: 64.99, category: "Lighting",
    image: "https://images.unsplash.com/photo-1617512483966-bcbfa69e94ee?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1617512483966-bcbfa69e94ee?w=600&q=80"],
    rating: 4.7, reviews: 567,
    description: "Acrylic crystal-effect touch lamp with 16 RGB colors. Rechargeable, cordless. Diamond-cut design throws beautiful light patterns.",
    features: ["Touch Control", "16 Colors", "Rechargeable", "Diamond Cut Design"], inStock: true, badge: "Premium"
  },
  {
    id: 6, name: "Monitor Light Bar Pro", price: 42.99, originalPrice: 69.99, category: "Desk Setup",
    image: "https://images.unsplash.com/photo-1715078795172-c1636d5bc845?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1715078795172-c1636d5bc845?w=600&q=80"],
    rating: 4.9, reviews: 1876,
    description: "Screen-mounted LED light bar that eliminates glare and reduces eye strain. Auto-dimming sensor, asymmetric design lights desk without screen reflection.",
    features: ["Auto Dimming", "No Screen Glare", "Touch Controls", "USB-C Powered"], inStock: true, badge: "Best Seller"
  },
  {
    id: 7, name: "Premium Felt Desk Mat", price: 24.99, originalPrice: 44.99, category: "Desk Setup",
    image: "https://images.unsplash.com/photo-1596347909509-5ea01fb4b278?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1596347909509-5ea01fb4b278?w=600&q=80"],
    rating: 4.6, reviews: 2341,
    description: "Oversized 80x40cm felt desk mat. Anti-slip rubber base, smooth mouse-friendly surface, and spill-resistant coating.",
    features: ["80x40cm XL Size", "Anti-Slip Base", "Spill Resistant", "Mouse Optimized"], inStock: true, badge: null
  },
  {
    id: 8, name: "Magnetic Cable Organizer (3-Pack)", price: 14.99, originalPrice: 24.99, category: "Desk Setup",
    image: "https://images.unsplash.com/photo-1644463589256-02679b9c0767?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1644463589256-02679b9c0767?w=600&q=80"],
    rating: 4.5, reviews: 4523,
    description: "Silicone magnetic cable clips that keep charging cables organized and tangle-free. Adhesive base sticks to any desk edge.",
    features: ["Magnetic Hold", "Fits All Cables", "Adhesive Mount", "3-Pack Value"], inStock: true, badge: null
  },
  {
    id: 9, name: "Aluminum Laptop Stand", price: 32.99, originalPrice: 54.99, category: "Desk Setup",
    image: "https://images.unsplash.com/photo-1615983276036-8dd65aa005a3?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1615983276036-8dd65aa005a3?w=600&q=80"],
    rating: 4.8, reviews: 1654,
    description: "Ergonomic aluminum laptop riser. Ventilated design keeps laptop cool. Fits 10-17 inches. Foldable for portability.",
    features: ["Ergonomic Height", "Heat Ventilation", "Fits 10-17\"", "Foldable Design"], inStock: true, badge: "Trending"
  },
  {
    id: 10, name: "3-in-1 Wireless Charging Pad", price: 29.99, originalPrice: 49.99, category: "Tech",
    image: "https://images.unsplash.com/photo-1698314440355-eaf5ff14899c?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1698314440355-eaf5ff14899c?w=600&q=80"],
    rating: 4.7, reviews: 1543,
    description: "Charge phone, earbuds, and watch simultaneously. 15W fast charging, Qi compatible, soft-touch fabric finish.",
    features: ["15W Fast Charge", "3 Devices At Once", "Qi Compatible", "LED Indicator"], inStock: true, badge: "New"
  },
  {
    id: 11, name: "Noise Cancelling Earbuds", price: 39.99, originalPrice: 69.99, category: "Tech",
    image: "https://images.unsplash.com/photo-1512221472476-7e439affc029?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1512221472476-7e439affc029?w=600&q=80"],
    rating: 4.8, reviews: 2876,
    description: "True wireless earbuds with hybrid ANC. 32-hour total battery, touch controls, IPX5 waterproof. Deep bass, zero latency.",
    features: ["Active Noise Cancel", "32hr Battery", "IPX5 Waterproof", "Touch Controls"], inStock: true, badge: "Best Seller"
  },
  {
    id: 12, name: "Retro Mechanical Keyboard", price: 54.99, originalPrice: 89.99, category: "Tech",
    image: "https://images.unsplash.com/photo-1526920929362-5b26677c148c?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1526920929362-5b26677c148c?w=600&q=80"],
    rating: 4.9, reviews: 1234,
    description: "Compact 75% mechanical keyboard with vintage typewriter keycaps. Hot-swappable, RGB backlighting, Bluetooth + USB-C.",
    features: ["Hot-Swap Switches", "Bluetooth + USB-C", "RGB Backlit", "Retro Keycaps"], inStock: true, badge: "Premium"
  },
  {
    id: 13, name: "Portable Mini Speaker", price: 24.99, originalPrice: 39.99, category: "Tech",
    image: "https://images.unsplash.com/photo-1594501432907-91214bfdd928?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1594501432907-91214bfdd928?w=600&q=80"],
    rating: 4.6, reviews: 1876,
    description: "Ultra-compact Bluetooth speaker with surprisingly loud 360° sound. IPX7 waterproof, 12-hour battery, built-in carabiner.",
    features: ["360° Sound", "IPX7 Waterproof", "12hr Battery", "Carabiner Clip"], inStock: true, badge: null
  },
  {
    id: 14, name: "Smart Mug Warmer", price: 32.99, originalPrice: 54.99, category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1526385159909-196a9ac0ef64?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1526385159909-196a9ac0ef64?w=600&q=80"],
    rating: 4.7, reviews: 2156,
    description: "Keep your coffee at the perfect temperature all day. USB-powered with 3 heat settings and auto shut-off. Sleek metallic finish.",
    features: ["3 Heat Settings", "Auto Shut-off", "USB Powered", "Universal Mug Fit"], inStock: true, badge: "Trending"
  },
  {
    id: 15, name: "Aesthetic Insulated Bottle", price: 22.99, originalPrice: 37.99, category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1544003484-3cd181d17917?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1544003484-3cd181d17917?w=600&q=80"],
    rating: 4.5, reviews: 3245,
    description: "Matte stainless steel bottle. Keeps drinks cold 24hrs or hot 12hrs. Leak-proof, wide mouth for ice, fits all cup holders.",
    features: ["24hr Cold / 12hr Hot", "Leak-Proof Lid", "Wide Mouth", "Matte Finish"], inStock: true, badge: null
  },
  {
    id: 16, name: "Portable Aroma Diffuser", price: 27.99, originalPrice: 44.99, category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1608571702346-bf078a741b19?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1608571702346-bf078a741b19?w=600&q=80"],
    rating: 4.8, reviews: 1432,
    description: "Ceramic mini diffuser with color-changing LED. USB rechargeable, auto shut-off. Elevate your workspace with calming mist.",
    features: ["Color LED Light", "USB Rechargeable", "Auto Shut-off", "Whisper Quiet"], inStock: true, badge: null
  },
  {
    id: 17, name: "Blue Light Blocking Glasses", price: 19.99, originalPrice: 34.99, category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1639789975707-965add2cf0e0?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1639789975707-965add2cf0e0?w=600&q=80"],
    rating: 4.6, reviews: 5678,
    description: "Protect your eyes during long screen sessions. Ultra-lightweight TR90 frame, anti-glare coating, and premium blue light filter.",
    features: ["Blue Light Filter", "Anti-Glare Coat", "TR90 Frame (12g)", "Unisex Style"], inStock: true, badge: "Best Seller"
  },
  {
    id: 18, name: "Desk Shelf Monitor Riser", price: 49.99, originalPrice: 84.99, category: "Desk Setup",
    image: "https://images.unsplash.com/photo-1677100091694-a09a1e468a7b?w=600&q=80",
    images: ["https://images.unsplash.com/photo-1677100091694-a09a1e468a7b?w=600&q=80"],
    rating: 4.7, reviews: 987,
    description: "Bamboo monitor riser with built-in storage drawer and phone slot. Raises monitor 4 inches for better posture.",
    features: ["Storage Drawer", "Phone Slot", "Bamboo Material", "4\" Height Boost"], inStock: true, badge: null
  },
];

export const categories = ["All", "Lighting", "Desk Setup", "Tech", "Lifestyle"];

export default products;

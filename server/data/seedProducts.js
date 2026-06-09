import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

// Load environmental variables
dotenv.config();

const products = [
  // --- ELECTRONICS (6) ---
  {
    name: "Sony WH-1000XM5 Wireless Headphones",
    price: 24999,
    originalPrice: 34999,
    images: [
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&q=80"
    ],
    description: "Industry-leading noise canceling wireless headphones. 30-hour battery life, multipoint connection, crystal clear calls.",
    category: "Electronics",
    subcategory: "Audio",
    brand: "Sony",
    stock: 20,
    rating: 4.8,
    reviewCount: 342,
    orders: 890,
    freeShipping: true,
    badge: "-29%"
  },
  {
    name: "Apple Watch Series 9 GPS 45mm",
    price: 41999,
    originalPrice: 49999,
    images: [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80"
    ],
    description: "Advanced health tracking, ECG, blood oxygen monitor, crash detection, always-on Retina display.",
    category: "Electronics",
    subcategory: "Wearables",
    brand: "Apple",
    stock: 15,
    rating: 4.9,
    reviewCount: 523,
    orders: 1200,
    freeShipping: true,
    badge: "-16%"
  },
  {
    name: "Canon EOS R50 Mirrorless Camera",
    price: 62999,
    originalPrice: 79999,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80"
    ],
    description: "24.2MP APS-C sensor, 4K video, dual pixel autofocus, ideal for content creators and vloggers.",
    category: "Electronics",
    subcategory: "Cameras",
    brand: "Canon",
    stock: 12,
    rating: 4.6,
    reviewCount: 156,
    orders: 320,
    freeShipping: true,
    badge: "-21%"
  },
  {
    name: "Gaming Headset RGB 7.1 Surround",
    price: 8999,
    originalPrice: 14999,
    images: [
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80"
    ],
    description: "7.1 surround sound, noise-canceling microphone, RGB lighting, compatible with PC, PS5, Xbox.",
    category: "Electronics",
    subcategory: "Gaming",
    brand: "HyperX",
    stock: 35,
    rating: 4.4,
    reviewCount: 289,
    orders: 670,
    freeShipping: true,
    badge: "-40%"
  },
  {
    name: "JBL Charge 5 Portable Speaker",
    price: 15999,
    originalPrice: 19999,
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80"
    ],
    description: "IP67 waterproof dustproof portable bluetooth speaker with deep bass and built-in powerbank.",
    category: "Electronics",
    subcategory: "Audio",
    brand: "JBL",
    stock: 22,
    rating: 4.7,
    reviewCount: 188,
    orders: 410,
    freeShipping: true,
    badge: "-20%"
  },
  {
    name: "Logitech MX Keys S Keyboard",
    price: 11999,
    originalPrice: 14999,
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80"
    ],
    description: "Sleek wireless illuminated office keyboard, fluid typing keys, smart backlighting.",
    category: "Electronics",
    subcategory: "Peripherals",
    brand: "Logitech",
    stock: 40,
    rating: 4.8,
    reviewCount: 224,
    orders: 610,
    freeShipping: true,
    badge: "-20%"
  },

  // --- SMARTPHONES (6) ---
  {
    name: "Samsung Galaxy S24 Ultra",
    price: 89999,
    originalPrice: 109999,
    images: [
      "https://images.unsplash.com/photo-1709744722656-9b850470293f?w=600&q=80"
    ],
    description: "200MP camera, built-in S Pen, 5000mAh battery, Snapdragon 8 Gen 3, titanium frame.",
    category: "Smartphones",
    subcategory: "Samsung",
    brand: "Samsung",
    stock: 25,
    rating: 4.7,
    reviewCount: 445,
    orders: 980,
    freeShipping: true,
    badge: "-18%"
  },
  {
    name: "Apple iPhone 15 Pro Max",
    price: 139999,
    originalPrice: 159999,
    images: [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&q=80"
    ],
    description: "A17 Pro chip, Titanium design, advanced zoom camera, always-on Retina technology.",
    category: "Smartphones",
    subcategory: "Apple",
    brand: "Apple",
    stock: 18,
    rating: 4.9,
    reviewCount: 310,
    orders: 850,
    freeShipping: true,
    badge: "-12%"
  },
  {
    name: "Google Pixel 8 Pro",
    price: 79999,
    originalPrice: 94999,
    images: [
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&q=80"
    ],
    description: "Google Tensor G3 chip, advanced AI photography, 120Hz LTPO display, secure Face Unlock.",
    category: "Smartphones",
    subcategory: "Google",
    brand: "Google",
    stock: 20,
    rating: 4.6,
    reviewCount: 195,
    orders: 410,
    freeShipping: true,
    badge: "-15%"
  },
  {
    name: "OnePlus 12 Dual SIM",
    price: 64999,
    originalPrice: 69999,
    images: [
      "https://images.unsplash.com/photo-1573148195900-7845dcb9b127?w=600&q=80"
    ],
    description: "Snapdragon 8 Gen 3, 100W SuperVOOC charging, Hasselblad camera system, 5400mAh battery.",
    category: "Smartphones",
    subcategory: "OnePlus",
    brand: "OnePlus",
    stock: 30,
    rating: 4.5,
    reviewCount: 172,
    orders: 390,
    freeShipping: true,
    badge: "-7%"
  },
  {
    name: "Xiaomi Redmi Note 13 Pro",
    price: 29999,
    originalPrice: 34999,
    images: [
      "https://images.unsplash.com/photo-1655356392708-c675781f1748?w=600&q=80"
    ],
    description: "200MP camera with OIS, 1.5K AMOLED display, 67W turbo charging, ultra-slim bezel design.",
    category: "Smartphones",
    subcategory: "Xiaomi",
    brand: "Xiaomi",
    stock: 50,
    rating: 4.4,
    reviewCount: 204,
    orders: 780,
    freeShipping: true,
    badge: "-14%"
  },
  {
    name: "Motorola Edge 50 Ultra",
    price: 54999,
    originalPrice: 59999,
    images: [
      "https://images.unsplash.com/photo-1779006396329-849db434331e?w=600&q=80"
    ],
    description: "Pantone certified screen and camera, wooden back finish, IP68 water resistance, 125W fast charge.",
    category: "Smartphones",
    subcategory: "Motorola",
    brand: "Motorola",
    stock: 15,
    rating: 4.3,
    reviewCount: 92,
    orders: 150,
    freeShipping: true,
    badge: "-8%"
  },

  // --- COMPUTERS (6) ---
  {
    name: "MacBook Pro 16-inch M3 Pro",
    price: 189999,
    originalPrice: 229999,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80"
    ],
    description: "M3 Pro chip, 18GB unified memory, 512GB SSD. Stunning Liquid Retina XDR display, 22-hour battery.",
    category: "Computers",
    subcategory: "Laptops",
    brand: "Apple",
    stock: 8,
    rating: 4.9,
    reviewCount: 198,
    orders: 450,
    freeShipping: true,
    badge: "-17%"
  },
  {
    name: "Dell XPS 15 9530 Laptop",
    price: 149999,
    originalPrice: 169999,
    images: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&q=80"
    ],
    description: "Intel Core i7 13th Gen, 16GB RAM, 1TB SSD, NVIDIA RTX 4050, 15.6-inch FHD+ infinity screen.",
    category: "Computers",
    subcategory: "Laptops",
    brand: "Dell",
    stock: 10,
    rating: 4.6,
    reviewCount: 110,
    orders: 220,
    freeShipping: true,
    badge: "-11%"
  },
  {
    name: "ASUS ROG Zephyrus G14 Laptop",
    price: 124999,
    originalPrice: 139999,
    images: [
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&q=80"
    ],
    description: "AMD Ryzen 9, 16GB DDR5, 1TB Gen4 SSD, RTX 4060, ROG Nebula 165Hz display, AniMe Matrix back lid.",
    category: "Computers",
    subcategory: "Laptops",
    brand: "ASUS",
    stock: 7,
    rating: 4.7,
    reviewCount: 143,
    orders: 280,
    freeShipping: true,
    badge: "-10%"
  },
  {
    name: "Lenovo ThinkPad X1 Carbon Gen 11",
    price: 169999,
    originalPrice: 189999,
    images: [
      "https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?w=600&q=80"
    ],
    description: "Core i7 Intel Evo certified, 32GB RAM, 1TB SSD, classic carbon fiber layout, signature trackpoint.",
    category: "Computers",
    subcategory: "Laptops",
    brand: "Lenovo",
    stock: 12,
    rating: 4.8,
    reviewCount: 88,
    orders: 190,
    freeShipping: true,
    badge: "-10%"
  },
  {
    name: "Apple Mac Mini M2 Desktop",
    price: 59999,
    originalPrice: 69999,
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80"
    ],
    description: "M2 system-on-chip, 8GB RAM, 256GB SSD, super compact workstation desktop, dual Thunderbolt ports.",
    category: "Computers",
    subcategory: "Desktops",
    brand: "Apple",
    stock: 15,
    rating: 4.8,
    reviewCount: 134,
    orders: 310,
    freeShipping: true,
    badge: "-14%"
  },
  {
    name: "HP Spectre x360 Laptop",
    price: 134999,
    originalPrice: 149999,
    images: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80"
    ],
    description: "Intel Evo Core i7, 16GB RAM, 512GB SSD, convertible 2-in-1 touchscreen with stylus pen included.",
    category: "Computers",
    subcategory: "Laptops",
    brand: "HP",
    stock: 8,
    rating: 4.5,
    reviewCount: 76,
    orders: 140,
    freeShipping: true,
    badge: "-10%"
  },

  // --- FASHION (6) ---
  {
    name: "Levi's 501 Original Fit Jeans",
    price: 5999,
    originalPrice: 9999,
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80"
    ],
    description: "Classic straight fit, 100% cotton denim. Iconic 5-pocket styling, button fly, available in multiple washes.",
    category: "Fashion",
    subcategory: "Men",
    brand: "Levi's",
    stock: 60,
    rating: 4.3,
    reviewCount: 891,
    orders: 2100,
    freeShipping: false,
    badge: "-40%"
  },
  {
    name: "Men's Premium Cotton T-Shirt",
    price: 1499,
    originalPrice: 2999,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80"
    ],
    description: "100% combed cotton, preshrunk, tagless comfort. Available in 12 colors. Perfect for everyday wear.",
    category: "Fashion",
    subcategory: "Men",
    brand: "Uniqlo",
    stock: 150,
    rating: 4.2,
    reviewCount: 1203,
    orders: 4500,
    freeShipping: false,
    badge: "-50%"
  },
  {
    name: "The North Face Hiking Backpack 30L",
    price: 9999,
    originalPrice: 16999,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80"
    ],
    description: "30L capacity, laptop sleeve, ergonomic back panel, water-resistant, multiple organization pockets.",
    category: "Fashion",
    subcategory: "Bags",
    brand: "The North Face",
    stock: 28,
    rating: 4.4,
    reviewCount: 198,
    orders: 430,
    freeShipping: true,
    badge: "-41%"
  },
  {
    name: "Zara Wool Blend Blazer Jacket",
    price: 11999,
    originalPrice: 14999,
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80"
    ],
    description: "Premium tailor-cut business smart blazer, formal notched collar with dual side pockets.",
    category: "Fashion",
    subcategory: "Men",
    brand: "Zara",
    stock: 25,
    rating: 4.5,
    reviewCount: 112,
    orders: 310,
    freeShipping: true,
    badge: "-20%"
  },
  {
    name: "Nike Air Max 270 Running Shoes",
    price: 12999,
    originalPrice: 18999,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"
    ],
    description: "Max Air 270 unit for all-day comfort. Lightweight mesh upper, foam midsole, rubber outsole for durability.",
    category: "Fashion",
    subcategory: "Footwear",
    brand: "Nike",
    stock: 45,
    rating: 4.6,
    reviewCount: 567,
    orders: 1890,
    freeShipping: true,
    badge: "-32%"
  },
  {
    name: "Coach Heritage Leather Handbag",
    price: 24999,
    originalPrice: 34999,
    images: [
      "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=600&q=80"
    ],
    description: "Pebbled calfskin handbag with structured double handle design, magnetic top flap closure, adjustable strap.",
    category: "Fashion",
    subcategory: "Bags",
    brand: "Coach",
    stock: 12,
    rating: 4.7,
    reviewCount: 88,
    orders: 190,
    freeShipping: true,
    badge: "-29%"
  },

  // --- SPORTS (6) ---
  {
    name: "Manduka PRO Yoga Mat 6mm",
    price: 8999,
    originalPrice: 13999,
    images: [
      "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600&q=80"
    ],
    description: "Professional-grade 6mm thick mat. Lifetime guarantee, eco-certified, superior grip, non-slip surface.",
    category: "Sports",
    subcategory: "Yoga",
    brand: "Manduka",
    stock: 30,
    rating: 4.7,
    reviewCount: 234,
    orders: 560,
    freeShipping: true,
    badge: "-36%"
  },
  {
    name: "Spalding TF-1000 Basketball",
    price: 4999,
    originalPrice: 6999,
    images: [
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80"
    ],
    description: "Indoor composite leather basketball with deep channels, official weight and size 7 layout.",
    category: "Sports",
    subcategory: "Basketball",
    brand: "Spalding",
    stock: 40,
    rating: 4.5,
    reviewCount: 124,
    orders: 390,
    freeShipping: false,
    badge: "-28%"
  },
  {
    name: "Wilson US Open Tennis Racket",
    price: 7999,
    originalPrice: 10999,
    images: [
      "https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=600&q=80"
    ],
    description: "Graphite composite tennis racket, pre-strung with high durability strings, optimized sweet spot.",
    category: "Sports",
    subcategory: "Tennis",
    brand: "Wilson",
    stock: 25,
    rating: 4.6,
    reviewCount: 96,
    orders: 200,
    freeShipping: true,
    badge: "-27%"
  },
  {
    name: "Bowflex SelectTech Dumbbells",
    price: 29999,
    originalPrice: 39999,
    images: [
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&q=80"
    ],
    description: "Adjustable heavy dumbbells replacement (5 to 52.5 lbs), dial mechanism settings for weight increment.",
    category: "Sports",
    subcategory: "Dumbbells",
    brand: "Bowflex",
    stock: 15,
    rating: 4.8,
    reviewCount: 310,
    orders: 840,
    freeShipping: true,
    badge: "-25%"
  },
  {
    name: "Trek FX 3 Hybrid Bicycle",
    price: 69999,
    originalPrice: 79999,
    images: [
      "https://images.unsplash.com/photo-1618762044398-ec1e7e048bbd?w=600&q=80"
    ],
    description: "Lightweight aluminum hybrid commuter bicycle, Shimano 18-speed drivetrain, hydraulic disc brakes.",
    category: "Sports",
    subcategory: "Bicycle",
    brand: "Trek",
    stock: 8,
    rating: 4.7,
    reviewCount: 68,
    orders: 120,
    freeShipping: true,
    badge: "-12%"
  },
  {
    name: "Speedo Vanquisher Goggles",
    price: 2499,
    originalPrice: 3499,
    images: [
      "https://images.unsplash.com/photo-1654283531500-03207ca7f89c?w=600&q=80"
    ],
    description: "Anti-fog panoramic lens swimming goggles, soft silicone seals, interchangeable nose pieces.",
    category: "Sports",
    subcategory: "Swimming",
    brand: "Speedo",
    stock: 100,
    rating: 4.4,
    reviewCount: 412,
    orders: 1450,
    freeShipping: false,
    badge: "-28%"
  },

  // --- HOME & KITCHEN (6) ---
  {
    name: "Nespresso Vertuo Coffee Maker",
    price: 15999,
    originalPrice: 24999,
    images: [
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80"
    ],
    description: "Centrifugal extraction technology, 5 cup sizes, 54oz water tank, automatic capsule ejection.",
    category: "Home",
    subcategory: "Kitchen",
    brand: "Nespresso",
    stock: 18,
    rating: 4.5,
    reviewCount: 312,
    orders: 780,
    freeShipping: true,
    badge: "-36%"
  },
  {
    name: "Philips Hue Smart LED Bulb Pack",
    price: 4999,
    originalPrice: 7999,
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"
    ],
    description: "16 million colors, voice control via Alexa/Google, schedule & timer, energy-efficient LED, pack of 4.",
    category: "Home",
    subcategory: "Smart Home",
    brand: "Philips",
    stock: 50,
    rating: 4.3,
    reviewCount: 445,
    orders: 1100,
    freeShipping: false,
    badge: "-38%"
  },
  {
    name: "Dyson V15 Cordless Vacuum",
    price: 49999,
    originalPrice: 59999,
    images: [
      "https://images.unsplash.com/photo-1765970101654-337b573142fb?w=600&q=80"
    ],
    description: "Intelligent cordless vacuum cleaner with laser dust detection, adjusts suction power dynamically.",
    category: "Home",
    subcategory: "Home Appliance",
    brand: "Dyson",
    stock: 15,
    rating: 4.7,
    reviewCount: 224,
    orders: 540,
    freeShipping: true,
    badge: "-16%"
  },
  {
    name: "KitchenAid Stand Mixer 4.8L",
    price: 34999,
    originalPrice: 39999,
    images: [
      "https://images.unsplash.com/photo-1587560555774-4063ddc3fe25?w=600&q=80"
    ],
    description: "Heavy-duty countertop planetary stand mixer, includes dough hook, wire whip, and flat beater.",
    category: "Home",
    subcategory: "Kitchen",
    brand: "KitchenAid",
    stock: 12,
    rating: 4.8,
    reviewCount: 318,
    orders: 690,
    freeShipping: true,
    badge: "-12%"
  },
  {
    name: "Vitamix E310 Explorian Blender",
    price: 27999,
    originalPrice: 32999,
    images: [
      "https://images.unsplash.com/photo-1593421970636-570fcb157915?w=600&q=80"
    ],
    description: "Professional grade blender with ten variable speeds, pulse control, 48-ounce container box.",
    category: "Home",
    subcategory: "Kitchen",
    brand: "Vitamix",
    stock: 20,
    rating: 4.6,
    reviewCount: 154,
    orders: 380,
    freeShipping: true,
    badge: "-15%"
  },
  {
    name: "IKEA Retro Accent Sofa",
    price: 39999,
    originalPrice: 49999,
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80"
    ],
    description: "Retro 3-seater upholstered sofa, wooden frame structures with high resilient foam cushions.",
    category: "Home",
    subcategory: "Furniture",
    brand: "IKEA",
    stock: 10,
    rating: 4.4,
    reviewCount: 86,
    orders: 220,
    freeShipping: true,
    badge: "-20%"
  },

  // --- BEAUTY (6) ---
  {
    name: "CeraVe Moisturizing Cream 340g",
    price: 2999,
    originalPrice: 4999,
    images: [
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80"
    ],
    description: "24-hour hydration with ceramides and hyaluronic acid. Dermatologist recommended, fragrance-free, non-comedogenic.",
    category: "Beauty",
    subcategory: "Skincare",
    brand: "CeraVe",
    stock: 100,
    rating: 4.9,
    reviewCount: 2541,
    orders: 6700,
    freeShipping: false,
    badge: "-40%"
  },
  {
    name: "Chanel No. 5 Eau de Parfum",
    price: 18999,
    originalPrice: 22999,
    images: [
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80"
    ],
    description: "Classic luxury female fragrance spray with complex notes of aldehydes, ylang-ylang, iris, jasmine.",
    category: "Beauty",
    subcategory: "Perfume",
    brand: "Chanel",
    stock: 30,
    rating: 4.8,
    reviewCount: 224,
    orders: 610,
    freeShipping: true,
    badge: "-17%"
  },
  {
    name: "Dior Rouge Satin Lipstick",
    price: 4999,
    originalPrice: 5999,
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&q=80"
    ],
    description: "Highly pigmented couture color satin lipstick, enriched with floral lip care, longwear comfort.",
    category: "Beauty",
    subcategory: "Makeup",
    brand: "Dior",
    stock: 80,
    rating: 4.6,
    reviewCount: 156,
    orders: 890,
    freeShipping: false,
    badge: "-16%"
  },
  {
    name: "Estée Lauder Skincare Set",
    price: 14999,
    originalPrice: 19999,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80"
    ],
    description: "Premium skin renewal gift pack containing Advanced Night Repair serum, complex cream and treatment lotion.",
    category: "Beauty",
    subcategory: "Skincare",
    brand: "Estee Lauder",
    stock: 20,
    rating: 4.7,
    reviewCount: 142,
    orders: 340,
    freeShipping: true,
    badge: "-25%"
  },
  {
    name: "Olaplex No. 4 Repair Shampoo",
    price: 3499,
    originalPrice: 4499,
    images: [
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=600&q=80"
    ],
    description: "Bond maintenance daily clarifying and repairing shampoo, restores strength and moisture to colored hair.",
    category: "Beauty",
    subcategory: "Hair Care",
    brand: "Olaplex",
    stock: 120,
    rating: 4.8,
    reviewCount: 932,
    orders: 3200,
    freeShipping: false,
    badge: "-22%"
  },
  {
    name: "Real Techniques Brush Set",
    price: 2499,
    originalPrice: 3499,
    images: [
      "https://images.unsplash.com/photo-1600228390270-970186129936?w=600&q=80"
    ],
    description: "Everyday essentials makeup application brush kit, synthetic bristles, includes blush, crease, and highlighting tools.",
    category: "Beauty",
    subcategory: "Makeup Tools",
    brand: "Real Techniques",
    stock: 90,
    rating: 4.5,
    reviewCount: 188,
    orders: 540,
    freeShipping: false,
    badge: "-28%"
  },

  // --- BOOKS (6) ---
  {
    name: "Atomic Habits by James Clear",
    price: 1299,
    originalPrice: 2499,
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80"
    ],
    description: "The #1 New York Times bestseller. Practical strategies for building good habits and breaking bad ones.",
    category: "Books",
    subcategory: "Self-Help",
    brand: "Penguin",
    stock: 75,
    rating: 4.8,
    reviewCount: 8921,
    orders: 15000,
    freeShipping: false,
    badge: "-48%"
  },
  {
    name: "The Hobbit by J.R.R. Tolkien",
    price: 1499,
    originalPrice: 1999,
    images: [
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&q=80"
    ],
    description: "Deluxe pocket paperback edition of the classic fantasy adventure prelude to Lord of the Rings.",
    category: "Books",
    subcategory: "Fantasy",
    brand: "HarperCollins",
    stock: 40,
    rating: 4.9,
    reviewCount: 2341,
    orders: 5400,
    freeShipping: false,
    badge: "-25%"
  },
  {
    name: "MCAT Complete 7-Book Study Set",
    price: 12999,
    originalPrice: 19999,
    images: [
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80"
    ],
    description: "Comprehensive medical college admission test test-prep handbook bundle, includes biology, physics, chemistry guides.",
    category: "Books",
    subcategory: "Education",
    brand: "Kaplan",
    stock: 15,
    rating: 4.7,
    reviewCount: 98,
    orders: 190,
    freeShipping: true,
    badge: "-35%"
  },
  {
    name: "Moleskine Classic Dotted Notebook",
    price: 1999,
    originalPrice: 2499,
    images: [
      "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&q=80"
    ],
    description: "Hardcover black leather journal notebook, thick cream paper, elastic closure straps, expandable inner pocket.",
    category: "Books",
    subcategory: "Stationery",
    brand: "Moleskine",
    stock: 120,
    rating: 4.6,
    reviewCount: 512,
    orders: 2100,
    freeShipping: false,
    badge: "-20%"
  },
  {
    name: "Thinking, Fast and Slow",
    price: 1599,
    originalPrice: 2499,
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80"
    ],
    description: "Fascinating journey through the human mind, explaining the two systems that drive our choices.",
    category: "Books",
    subcategory: "Psychology",
    brand: "Farrar Straus",
    stock: 60,
    rating: 4.7,
    reviewCount: 1230,
    orders: 3400,
    freeShipping: false,
    badge: "-36%"
  },
  {
    name: "Clean Code Handbook",
    price: 3499,
    originalPrice: 4999,
    images: [
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80"
    ],
    description: "A handbook of agile software craftsmanship, best practices for refactoring and writing robust programming code.",
    category: "Books",
    subcategory: "Technology",
    brand: "Prentice Hall",
    stock: 35,
    rating: 4.8,
    reviewCount: 310,
    orders: 890,
    freeShipping: true,
    badge: "-30%"
  }
];

const seedProducts = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/bazario';
    if (!mongoUri || mongoUri.includes('your_mongodb_atlas_uri_here')) {
      console.error('❌ Error: MONGO_URI is not set in server/.env file.');
      process.exit(1);
    }

    await mongoose.connect(mongoUri);
    console.log('💚 Connected to MongoDB for seeding.');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Existing products cleared.');

    // Format products to match schema fields
    const formattedProducts = products.map((p) => {
      return {
        ...p,
        specifications: {
          'Brand Name': p.brand,
          'Model Series': p.subcategory || 'Standard Edition',
          'Condition': 'Brand New',
          'Warranty Period': '1 Year Manufacturer Warranty'
        },
        isActive: true
      };
    });

    await Product.insertMany(formattedProducts);
    console.log('🌱 Successfully seeded 48 products (6 per category).');

    await mongoose.connection.close();
    console.log('🔌 DB connection closed. Seeding process complete.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

// Load environmental variables
dotenv.config();

const dummyProducts = [
  { id: 1, name: "Sony WH-1000XM5 Headphones", price: 57.70, originalPrice: 128.00, image: "https://via.placeholder.com/300/E8F5F0/1A1A1A?text=Headphones", category: "Electronics", subcategory: "Audio", rating: 4.5, reviewCount: 154, orders: 154, stock: 20, badge: "-25%", freeShipping: true, description: "Industry-leading noise canceling wireless headphones with 30hr battery life." },
  { id: 2, name: "GoPro HERO6 4K Action Camera - Black", price: 998.00, originalPrice: 1128.00, image: "https://via.placeholder.com/300/FFF0E8/1A1A1A?text=Camera", category: "Electronics", subcategory: "Cameras", rating: 3.5, reviewCount: 154, orders: 154, stock: 15, badge: "-15%", freeShipping: true, description: "4K60 video and 12MP photos, waterproof to 60m, voice control." },
  { id: 3, name: "Apple iPhone 12 Pro Max", price: 998.00, originalPrice: 1128.00, image: "https://via.placeholder.com/300/E8EEFF/1A1A1A?text=iPhone", category: "Smartphones", subcategory: "Apple", rating: 4.5, reviewCount: 154, orders: 154, stock: 30, badge: "-40%", freeShipping: true, description: "6.7-inch Super Retina XDR display, Pro camera system." },
  { id: 4, name: "Samsung Galaxy S21 Ultra", price: 998.00, originalPrice: 1128.00, image: "https://via.placeholder.com/300/E8FFE8/1A1A1A?text=Samsung", category: "Smartphones", subcategory: "Samsung", rating: 4.0, reviewCount: 154, orders: 154, stock: 25, badge: "-25%", freeShipping: true, description: "108MP camera, 5000mAh battery, S Pen included." },
  { id: 5, name: "Xiaomi Redmi 8 Original", price: 57.70, originalPrice: 99.50, image: "https://via.placeholder.com/300/FFF8E8/1A1A1A?text=Redmi", category: "Smartphones", subcategory: "Xiaomi", rating: 4.5, reviewCount: 154, orders: 154, stock: 40, badge: "-20%", freeShipping: true, description: "6.22-inch HD+ display, 5000mAh battery, Snapdragon 439." },
  { id: 6, name: "MacBook Pro 16 inch M2", price: 998.00, originalPrice: 1128.00, image: "https://via.placeholder.com/300/E8F0FF/1A1A1A?text=MacBook", category: "Computers", subcategory: "Laptops", rating: 4.5, reviewCount: 154, orders: 154, stock: 10, badge: "-15%", freeShipping: true, description: "M2 Pro chip, 16GB RAM, 512GB SSD, 16-inch Liquid Retina XDR." },
  { id: 7, name: "T-shirts with multiple colors, for men", price: 10.30, originalPrice: 19.99, image: "https://via.placeholder.com/300/E8F5F0/1A1A1A?text=TShirt", category: "Fashion", subcategory: "Men", rating: 4.2, reviewCount: 89, orders: 220, stock: 100, badge: "-48%", freeShipping: false, description: "100% cotton, comfortable fit, available in multiple colors." },
  { id: 8, name: "Jeans shorts for men blue color", price: 9.99, originalPrice: 24.99, image: "https://via.placeholder.com/300/E8EEFF/1A1A1A?text=Jeans", category: "Fashion", subcategory: "Men", rating: 4.0, reviewCount: 67, orders: 180, stock: 60, badge: "-60%", freeShipping: false, description: "Denim shorts with classic 5-pocket design." },
  { id: 9, name: "Solid Backpack blue jeans large size", price: 10.30, originalPrice: 34.00, image: "https://via.placeholder.com/300/FFF0E8/1A1A1A?text=Backpack", category: "Fashion", subcategory: "Bags", rating: 4.1, reviewCount: 102, orders: 310, stock: 45, badge: "-70%", freeShipping: true, description: "Large capacity 30L backpack, water resistant, laptop compartment." },
  { id: 10, name: "Leather wallet for men travel", price: 34.00, originalPrice: 65.00, image: "https://via.placeholder.com/300/F5F5F5/1A1A1A?text=Wallet", category: "Fashion", subcategory: "Accessories", rating: 4.3, reviewCount: 55, orders: 125, stock: 80, badge: "-48%", freeShipping: false, description: "Genuine leather, RFID blocking, 12 card slots." },
  { id: 11, name: "Apple Watch Series 9 GPS 45mm", price: 10.30, originalPrice: 19.99, image: "https://via.placeholder.com/300/E8F0FF/1A1A1A?text=AppleWatch", category: "Electronics", subcategory: "Wearables", rating: 4.8, reviewCount: 523, orders: 890, stock: 20, badge: "-48%", freeShipping: true, description: "Always-on Retina display, health monitoring, crash detection." },
  { id: 12, name: "Headset for gaming with mic", price: 8.99, originalPrice: 24.99, image: "https://via.placeholder.com/300/E8EEFF/1A1A1A?text=Headset", category: "Electronics", subcategory: "Gaming", rating: 4.4, reviewCount: 301, orders: 445, stock: 35, badge: "-64%", freeShipping: true, description: "7.1 surround sound, noise-canceling mic, RGB lighting." },
  { id: 13, name: "Blue wallet for men leather metarfial", price: 10.30, originalPrice: 29.99, image: "https://via.placeholder.com/300/E8F5FF/1A1A1A?text=BlueWallet", category: "Fashion", subcategory: "Accessories", rating: 4.0, reviewCount: 44, orders: 98, stock: 55, badge: "-66%", freeShipping: false, description: "Slim minimalist wallet, genuine leather, 8 card slots." },
  { id: 14, name: "Brown winter coat for men medium size", price: 10.30, originalPrice: 89.99, image: "https://via.placeholder.com/300/F5EEE8/1A1A1A?text=Coat", category: "Fashion", subcategory: "Men", rating: 4.2, reviewCount: 78, orders: 145, stock: 25, badge: "-89%", freeShipping: true, description: "Wool blend, warm lining, classic cut, 3 colors." },
  { id: 15, name: "Water boiler black for kitchen 1200W", price: 80.95, originalPrice: 120.00, image: "https://via.placeholder.com/300/F5F5F5/1A1A1A?text=Boiler", category: "Home", subcategory: "Kitchen", rating: 4.3, reviewCount: 211, orders: 560, stock: 30, badge: "-33%", freeShipping: true, description: "1.7L capacity, auto shut-off, 360° base, BPA free." }
];

const seedProducts = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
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
    const formattedProducts = dummyProducts.map((p) => {
      // Remove placeholder id from client dummy data
      const { id, image, ...rest } = p;
      return {
        ...rest,
        // Map single image string to images array of strings
        images: [image],
        // Set brand based on details (e.g. Sony for Sony WH-1000XM5)
        brand: p.name.split(' ')[0],
        features: [
          'High durability and high-grade materials',
          'Top rated performance in its class',
          'Sleek modern aesthetics and design'
        ],
        specifications: {
          'Brand Name': p.name.split(' ')[0],
          'Model Series': p.subcategory || 'Standard Edition',
          'Condition': 'Brand New',
          'Warranty Period': '1 Year Manufacturer Warranty'
        },
        isActive: true
      };
    });

    await Product.insertMany(formattedProducts);
    console.log('🌱 Successfully seeded 15 products.');

    await mongoose.connection.close();
    console.log('🔌 DB connection closed. Seeding process complete.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

// Load env variables
dotenv.config();

const pakistaniAddresses = [
  { fullName: "Ahmed Khan", phone: "0312-3456789", addressLine1: "House 45, Block B", city: "Karachi", state: "Sindh", zipCode: "74200", country: "Pakistan" },
  { fullName: "Fatima Ali", phone: "0333-1234567", addressLine1: "Flat 12-A, Silver Heights, Gulberg", city: "Lahore", state: "Punjab", zipCode: "54000", country: "Pakistan" },
  { fullName: "Zainab Bibi", phone: "0321-9876543", addressLine1: "Street 5, Sector F-11/1", city: "Islamabad", state: "ICT", zipCode: "44000", country: "Pakistan" },
  { fullName: "Muhammad Bilal", phone: "0300-8765432", addressLine1: "P-102, Montgomery Road", city: "Faisalabad", state: "Punjab", zipCode: "38000", country: "Pakistan" },
  { fullName: "Aisha Rehman", phone: "0345-5556666", addressLine1: "House 234, Lane 4, Peshawar Cantt", city: "Peshawar", state: "KPK", zipCode: "25000", country: "Pakistan" }
];

const seedOrders = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/bazario';
    await mongoose.connect(mongoUri);
    console.log('💚 Connected to MongoDB for seeding orders.');

    // 1. Clear existing orders
    await Order.deleteMany({});
    console.log('🗑️ Existing orders cleared.');

    // 2. Find or create a user to associate orders with
    let buyer = await User.findOne({ role: 'user' });
    if (!buyer) {
      console.log('👤 No regular user found. Creating a default buyer...');
      buyer = await User.create({
        name: 'Buyer User',
        email: 'user@bazario.com',
        password: 'user123',
        role: 'user',
        isActive: true
      });
      console.log('🌱 Default buyer user created (user@bazario.com / user123).');
    }

    // 3. Find products to add to orders
    const products = await Product.find({ isActive: true });
    if (products.length === 0) {
      console.error('❌ Error: No active products found in the database. Please run seed:products first!');
      process.exit(1);
    }
    console.log(`📦 Found ${products.length} active products to compile order items.`);

    // 4. Generate 10 orders with distinct statuses
    // 2 pending, 2 confirmed, 2 processing, 1 shipped, 2 delivered, 1 cancelled
    const statuses = [
      'pending', 'pending',
      'confirmed', 'confirmed',
      'processing', 'processing',
      'shipped',
      'delivered', 'delivered',
      'cancelled'
    ];

    const ordersData = [];

    for (let idx = 0; idx < 10; idx++) {
      const status = statuses[idx];
      
      // Randomly select 1 to 3 items
      const numItems = Math.floor(Math.random() * 3) + 1;
      const orderItems = [];
      let subtotal = 0;

      // Select unique random products for this order
      const selectedProducts = [];
      while (selectedProducts.length < numItems) {
        const prod = products[Math.floor(Math.random() * products.length)];
        if (!selectedProducts.find((p) => p._id.toString() === prod._id.toString())) {
          selectedProducts.push(prod);
        }
      }

      for (const prod of selectedProducts) {
        const qty = Math.floor(Math.random() * 2) + 1; // qty 1 or 2
        subtotal += prod.price * qty;

        orderItems.push({
          product: prod._id,
          name: prod.name,
          image: prod.images[0] || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400&q=80',
          price: prod.price,
          originalPrice: prod.originalPrice || prod.price,
          quantity: qty,
          category: prod.category
        });
      }

      // Calculations
      const discount = subtotal > 100 ? 10 : 0;
      const couponCode = discount > 0 ? 'BAZARIO10' : '';
      const shipping = subtotal > 50 ? 0 : 15;
      const tax = parseFloat((subtotal * 0.01).toFixed(2));
      const total = parseFloat((subtotal + shipping + tax - discount).toFixed(2));

      // Pakistani address selection
      const shippingAddress = pakistaniAddresses[idx % pakistaniAddresses.length];
      const paymentMethod = idx % 2 === 0 ? 'cod' : 'card';
      const paymentStatus = status === 'delivered' ? 'paid' : (idx % 3 === 0 ? 'paid' : 'pending');

      // Timeline History builder
      const history = [];
      const now = new Date();
      
      // All orders start as pending
      history.push({
        status: 'pending',
        timestamp: new Date(now.getTime() - 4 * 3600000), // 4 hours ago
        note: 'Order placed successfully'
      });

      if (status !== 'pending' && status !== 'cancelled') {
        history.push({
          status: 'confirmed',
          timestamp: new Date(now.getTime() - 3 * 3600000),
          note: 'Order details and payment method verified'
        });
      }
      if (status === 'processing' || status === 'shipped' || status === 'delivered') {
        history.push({
          status: 'processing',
          timestamp: new Date(now.getTime() - 2 * 3600000),
          note: 'Packaging items and preparing documentation'
        });
      }
      if (status === 'shipped' || status === 'delivered') {
        history.push({
          status: 'shipped',
          timestamp: new Date(now.getTime() - 1 * 3600000),
          note: 'Shipped via leopards courier. Tracking: LEP-182736154'
        });
      }
      if (status === 'delivered') {
        history.push({
          status: 'delivered',
          timestamp: now,
          note: 'Package handed over and cash received'
        });
      }
      if (status === 'cancelled') {
        history.push({
          status: 'cancelled',
          timestamp: now,
          note: 'Cancelled by customer'
        });
      }

      // Create Order fields
      const orderNumber = `BAZ-${Math.floor((now.getTime() - idx * 10000) / 1000)}-${Math.floor(1000 + Math.random() * 9000)}`;

      ordersData.push({
        orderNumber,
        user: buyer._id,
        items: orderItems,
        shippingAddress,
        paymentMethod,
        paymentStatus,
        orderStatus: status,
        statusHistory: history,
        pricing: {
          subtotal,
          shipping,
          tax,
          discount,
          couponCode,
          total
        },
        notes: idx % 3 === 0 ? 'Please deliver in the afternoon.' : '',
        isActive: true,
        createdAt: new Date(now.getTime() - idx * 7200000) // spread orders out in time
      });
    }

    await Order.insertMany(ordersData);
    console.log('🌱 Successfully seeded 10 sample orders.');

    await mongoose.connection.close();
    console.log('🔌 DB connection closed. Seeding process complete.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding orders:', err);
    process.exit(1);
  }
};

seedOrders();

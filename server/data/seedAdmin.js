import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

// Load environmental variables
dotenv.config();

const seedAdmin = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri || mongoUri.includes('your_mongodb_atlas_uri_here')) {
      console.error('❌ Error: MONGO_URI is not set in server/.env file.');
      process.exit(1);
    }

    await mongoose.connect(mongoUri);
    console.log('💚 Connected to MongoDB for seeding admin.');

    // Seed admin credentials
    const adminData = {
      name: 'Admin',
      email: 'admin@bazario.com',
      password: 'admin123',
      role: 'admin',
      isActive: true
    };

    // Check if the user already exists to avoid duplicate key error
    const existingAdmin = await User.findOne({ email: adminData.email });

    if (existingAdmin) {
      console.log('👑 Admin user already exists. Overwriting/updating password...');
      existingAdmin.name = adminData.name;
      existingAdmin.password = adminData.password; // The User model pre-save hook will hash this
      existingAdmin.role = adminData.role;
      existingAdmin.isActive = adminData.isActive;
      await existingAdmin.save();
      console.log('🌱 Admin user updated successfully.');
    } else {
      await User.create(adminData);
      console.log('🌱 Admin user created successfully.');
    }

    await mongoose.connection.close();
    console.log('🔌 DB connection closed. Admin seeding process complete.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();

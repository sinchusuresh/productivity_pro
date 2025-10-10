import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from './models/User.js';

// Load env variables
dotenv.config();

// Admin credentials
const ADMIN_CREDENTIALS = {
  name: 'Admin User',
  email: 'admin@productivityapp.com',
  password: 'Admin@123456',
  role: 'admin'
};

const seedAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: ADMIN_CREDENTIALS.email });

    if (existingAdmin) {
      console.log('⚠️  Admin user already exists!');
      console.log('\n📧 Admin Login Credentials:');
      console.log('================================');
      console.log(`Email:    ${ADMIN_CREDENTIALS.email}`);
      console.log(`Password: ${ADMIN_CREDENTIALS.password}`);
      console.log('================================\n');
    } else {
      // Create admin user
      const admin = await User.create(ADMIN_CREDENTIALS);
      console.log('✅ Admin user created successfully!');
      console.log('\n📧 Admin Login Credentials:');
      console.log('================================');
      console.log(`Email:    ${ADMIN_CREDENTIALS.email}`);
      console.log(`Password: ${ADMIN_CREDENTIALS.password}`);
      console.log('================================\n');
      console.log('🎉 Admin can now login at: http://localhost:5173/login');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding admin:', error.message);
    process.exit(1);
  }
};

seedAdmin();


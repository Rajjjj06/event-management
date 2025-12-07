const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/database');
require('dotenv').config();

const createSuperAdmin = async () => {
  try {
    // Connect to database
    await connectDB();

    // Check if superadmin already exists
    const existingSuperAdmin = await User.findOne({ email: 'admin@campus.com' });
    
    if (existingSuperAdmin) {
      console.log('Super admin already exists!');
      console.log('Email: admin@campus.com');
      console.log('Password: admin123');
      process.exit(0);
    }

    // Create superadmin
    const superAdmin = await User.create({
      name: 'Super Admin',
      email: 'admin@campus.com',
      password: 'admin123',
      role: 'superadmin',
    });

    console.log('✅ Super Admin created successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Email: admin@campus.com');
    console.log('Password: admin123');
    console.log('Role: superadmin');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('⚠️  Please change the password after first login!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating super admin:', error.message);
    process.exit(1);
  }
};

createSuperAdmin();


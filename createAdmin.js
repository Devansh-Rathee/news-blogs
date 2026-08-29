require('dotenv').config();

const mongoose = require('mongoose');
const User = require('./models/User');

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const existingAdmin = await User.findOne({
      username: 'adminuser'
    });

    if (existingAdmin) {
      console.log('Admin user already exists');
      process.exit(0);
    }

    const admin = new User({
      fullname: 'Admin User',
      username: 'adminuser',
      password: 'admin123',
      role: 'admin'
    });

    await admin.save();

    console.log('Admin user created successfully');
    console.log('Username: adminuser');
    console.log('Password: admin123');

    process.exit(0);

  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
};

createAdmin();
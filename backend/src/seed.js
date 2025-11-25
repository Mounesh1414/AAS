import mongoose from 'mongoose';
import User from './models/User.model.js';
import Department from './models/Department.model.js';
import connectDB from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB');

    // Clear existing data (optional)
    await User.deleteMany({});
    await Department.deleteMany({});

    // Create departments
    const depts = await Department.insertMany([
      {
        name: 'IT',
        description: 'Information Technology Department',
      },
      {
        name: 'HR',
        description: 'Human Resources Department',
      },
      {
        name: 'Sales',
        description: 'Sales Department',
      },
    ]);

    console.log('✓ Departments created:', depts.map((d) => d.name).join(', '));

    // Create test users
    const users = await User.insertMany([
      {
        name: 'Admin User',
        email: 'admin@test.com',
        password: 'admin@123',
        role: 'admin',
        department: depts[0]._id,
      },
      {
        name: 'Manager User',
        email: 'manager@test.com',
        password: 'manager@123',
        role: 'manager',
        department: depts[0]._id,
      },
      {
        name: 'Employee 1',
        email: 'emp1@test.com',
        password: 'emp@123',
        role: 'employee',
        department: depts[0]._id,
      },
      {
        name: 'Employee 2',
        email: 'emp2@test.com',
        password: 'emp@123',
        role: 'employee',
        department: depts[1]._id,
      },
    ]);

    console.log('✓ Users created:');
    users.forEach((u) => {
      console.log(`  - ${u.name} (${u.email}) - Role: ${u.role}`);
    });

    console.log('\n✓ Database seeded successfully!');
    console.log('\nTest credentials:');
    console.log('  Admin: admin@test.com / admin@123');
    console.log('  Manager: manager@test.com / manager@123');
    console.log('  Employee: emp1@test.com / emp@123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

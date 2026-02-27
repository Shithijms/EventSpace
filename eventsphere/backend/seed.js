/**
 * seed.js — Run once to populate DB with admin + sample events
 * Usage: node seed.js
 */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const Admin = require('./models/Admin');
const Event = require('./models/Event');

const sampleEvents = [
  {
    title: 'Tech Symposium 2025',
    description: 'A full-day symposium featuring talks on AI, Cloud Computing, and Web Development by industry experts and faculty.',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    venue: 'Main Auditorium, Block A',
    totalSeats: 200,
    category: 'technical',
  },
  {
    title: 'Annual Cultural Fest — Rhythm 2025',
    description: 'Celebrate music, dance, drama and art at our biggest cultural event of the year. Open to all students.',
    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    venue: 'College Grounds',
    totalSeats: 500,
    category: 'cultural',
  },
  {
    title: 'Inter-College Basketball Tournament',
    description: 'Compete against 8 colleges in a 2-day knockout basketball tournament. Register your team today.',
    date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    venue: 'Sports Complex, Court 1',
    totalSeats: 60,
    category: 'sports',
  },
  {
    title: 'Guest Lecture: Machine Learning in Healthcare',
    description: 'Dr. Priya Mehta from IIT Bombay will speak on applications of ML in medical diagnostics and patient care.',
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    venue: 'Seminar Hall, Block C',
    totalSeats: 80,
    category: 'academic',
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Admin.deleteMany({});
    await Event.deleteMany({});

    // Create admin
    const admin = await Admin.create({
      username: 'admin',
      password: 'admin123',
      email: 'admin@college.edu',
    });
    console.log(`✅ Admin created — username: admin | password: admin123`);

    // Create events
    await Event.insertMany(sampleEvents);
    console.log(`✅ ${sampleEvents.length} sample events created`);

    console.log('\n🎉 Seed complete! You can now login at /admin/login');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();

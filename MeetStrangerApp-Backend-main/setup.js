const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up MeetStranger Backend...\n');

require('dotenv').config();

if (!process.env.DATABASE_URL) {
  console.error('❌ DATABASE_URL is not configured.');
  console.error('Please create a .env file and add your PostgreSQL connection string.');
  console.error('Example:');
  console.error('DATABASE_URL=postgresql://user:password@localhost:5432/meetstranger');

  process.exit(1);
}

console.log('✅ DATABASE_URL found.');
console.log('🐘 PostgreSQL configuration ready.');

// Check if .env exists
if (!fs.existsSync('.env')) {
  console.log('📝 Creating .env file...');
  fs.copyFileSync('.env.example', '.env');
  console.log('✅ .env file created\n');
} else {
  console.log('✅ .env file already exists\n');
}

// Initialize database
console.log('🗄️ Initializing SQLite database...');
require('dotenv').config();
const database = require('./src/database/database');

database.connect()
  .then(() => {
    console.log('✅ Database initialized successfully\n');
    console.log('🎉 Setup completed! You can now run:');
    console.log('   npm run dev    - Start development server');
    console.log('   npm start      - Start production server');
    console.log('   npm test       - Run tests\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Database initialization failed:', error.message);
    process.exit(1);
  });
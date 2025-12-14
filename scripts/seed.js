// Script to run the seed function
require('dotenv').config({ path: '.env' });

// Import the seed function - we need to use ts-node or compile TypeScript
const { execSync } = require('child_process');

console.log('🌱 Starting database seeding...');
console.log('This will populate your database with sample menu items.\n');

try {
  // Run using tsx (TypeScript executor)
  execSync('npx tsx lib/seed.ts', { 
    stdio: 'inherit',
    cwd: process.cwd()
  });
} catch (error) {
  console.error('❌ Seeding failed:', error.message);
  process.exit(1);
}

import seed from '../lib/seed';

console.log('🌱 Starting database seeding...');
console.log('This will populate your database with sample menu items.\n');

seed()
  .then(() => {
    console.log('\n✅ Database seeding completed successfully!');
    console.log('Refresh your app to see the menu items.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Seeding failed:', error);
    process.exit(1);
  });

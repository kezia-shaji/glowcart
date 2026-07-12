import prisma from '../src/config/db.js';

async function main() {
  console.log('🌱 Starting database seeding placeholder...');
  console.log('Database seeding will be fully implemented in later phases.');
  console.log('🌱 Seeding placeholder complete.');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

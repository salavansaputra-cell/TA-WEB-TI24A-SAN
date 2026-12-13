import 'dotenv/config';

import bcrypt from 'bcrypt';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Memulai seeder SANFLIX...');

  // Membuat akun Admin
  const adminPassword = await bcrypt.hash(
    'AdminSanflix123!',
    10,
  );

  await prisma.user.upsert({
    where: {
      email: 'admin@gmail.com',
    },
    update: {},
    create: {
      name: 'Administrator SANFLIX',
      email: 'admin@gmail.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // Membuat akun Customer
  const customerPassword = await bcrypt.hash(
    'CustomerSanflix123!',
    10,
  );

  await prisma.user.upsert({
    where: {
      email: 'customer@gmail.com',
    },
    update: {},
    create: {
      name: 'Customer SANFLIX',
      email: 'customer@gmail.com',
      password: customerPassword,
      role: 'CUSTOMER',
    },
  });

  // Membuat genre awal
  const genres = [
    'Action',
    'Adventure',
    'Animation',
    'Comedy',
    'Drama',
    'Horror',
    'Romance',
    'Science Fiction',
    'Thriller',
  ];

  for (const name of genres) {
    await prisma.genre.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  console.log('Seeder SANFLIX berhasil dijalankan.');
}

main()
  .catch((error) => {
    console.error('Seeder SANFLIX gagal:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
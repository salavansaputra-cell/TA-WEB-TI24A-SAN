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
      email: 'admin@sanflix.com',
    },
    update: {},
    create: {
      name: 'Administrator SANFLIX',
      email: 'admin@sanflix.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  });
import { prisma } from '../src/prisma.js';
import bcrypt from 'bcryptjs';

async function main() {
  const adminPass = await bcrypt.hash('Admin@1234', 10);
  await prisma.user.upsert({
    where: { email: 'admin@sweet.shop' },
    update: {},
    create: { email: 'admin@sweet.shop', password: adminPass, role: 'ADMIN' }
  });

  const sweets = [
    { name: 'Ladoo', category: 'Indian', price: 20.0, quantity: 50 },
    { name: 'Gulab Jamun', category: 'Indian', price: 25.0, quantity: 30 },
    { name: 'Rasgulla', category: 'Bengali', price: 22.0, quantity: 40 }
  ];
  for (const s of sweets) {
    await prisma.sweet.create({ data: s as any });
  }
}
main().then(() => prisma.$disconnect());
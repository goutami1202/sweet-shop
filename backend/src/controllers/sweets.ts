import { prisma } from '../prisma.js';
import { Request, Response } from 'express';
import { z } from 'zod';

const sweetSchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  price: z.number().positive(),
  quantity: z.number().int().nonnegative()
});

export async function listSweets(req: Request, res: Response) {
  const { name, category, minPrice, maxPrice } = req.query;
  const filters: any = {};
  if (name) filters.name = { contains: String(name), mode: 'insensitive' };
  if (category) filters.category = { contains: String(category), mode: 'insensitive' };
  if (minPrice || maxPrice) {
    filters.price = {};
    if (minPrice) filters.price.gte = Number(minPrice);
    if (maxPrice) filters.price.lte = Number(maxPrice);
  }
  const sweets = await prisma.sweet.findMany({ where: filters, orderBy: { id: 'asc' } });
  res.json(sweets);
}

export async function createSweet(req: Request, res: Response) {
  const parsed = sweetSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const user = (req as any).user as { userId: number };
  const sweet = await prisma.sweet.create({ data: { ...parsed.data, createdBy: user.userId } });
  res.status(201).json(sweet);
}

export async function updateSweet(req: Request, res: Response) {
  const id = Number(req.params.id);
  const parsed = sweetSchema.partial().safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const sweet = await prisma.sweet.update({ where: { id }, data: parsed.data });
  res.json(sweet);
}

export async function deleteSweet(req: Request, res: Response) {
  const id = Number(req.params.id);
  await prisma.sweet.delete({ where: { id } });
  res.status(204).send();
}

export async function purchaseSweet(req: Request, res: Response) {
  const id = Number(req.params.id);
  const sweet = await prisma.$transaction(async (tx) => {
    const s = await tx.sweet.findUnique({ where: { id } });
    if (!s || s.quantity <= 0) throw new Error('Out of stock');
    return tx.sweet.update({ where: { id }, data: { quantity: { decrement: 1 } } });
  }).catch(() => null);

  if (!sweet) return res.status(400).json({ error: 'Out of stock' });
  res.json(sweet);
}

export async function restockSweet(req: Request, res: Response) {
  const id = Number(req.params.id);
  const qty = Number(req.body.quantity ?? 1);
  if (!Number.isInteger(qty) || qty <= 0) return res.status(400).json({ error: 'quantity must be positive int' });
  const sweet = await prisma.sweet.update({ where: { id }, data: { quantity: { increment: qty } } });
  res.json(sweet);
}
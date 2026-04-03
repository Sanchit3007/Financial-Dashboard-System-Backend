// src/routes/dashboard.ts
import { Router, Response } from 'express';
import { prisma } from '../db';
import { authenticate, authorize, AuthRequest } from '../middleware/auth';

const router = Router();

router.use(authenticate);
router.use(authorize(['ADMIN', 'ANALYST']));

// GET /api/dashboard/summary
router.get('/summary', async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    const income = await prisma.record.aggregate({ _sum: { amount: true }, where: { type: 'INCOME' } });
    const expense = await prisma.record.aggregate({ _sum: { amount: true }, where: { type: 'EXPENSE' } });

    const totalIncome = income._sum.amount || 0;
    const totalExpenses = expense._sum.amount || 0;

    res.json({ totalIncome, totalExpenses, netBalance: totalIncome - totalExpenses });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate summary.' });
  }
});

// GET /api/dashboard/category-totals
router.get('/category-totals', async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    const grouped = await prisma.record.groupBy({
      by: ['category', 'type'],
      _sum: { amount: true },
    });
    
    res.json(grouped.map(item => ({
      category: item.category,
      type: item.type,
      total: item._sum.amount || 0
    })));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch category totals.' });
  }
});

export default router;
// src/routes/records.ts
import { Router, Response } from 'express';
import { prisma } from '../db';
import { authenticate, authorize, AuthRequest } from '../middleware/auth';

const router = Router();

router.use(authenticate);

// POST /api/records -> Create (ADMIN ONLY)
router.post('/', authorize(['ADMIN']), async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    const { amount, type, category, date, notes } = req.body;
    const newRecord = await prisma.record.create({
      data: {
        amount: parseFloat(amount),
        type,      
        category,  
        date: new Date(date),
        notes,
        userId: req.user!.userId,
      },
    });
    res.status(201).json(newRecord);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create record.' });
  }
});

// GET /api/records -> Read (ADMIN & ANALYST)
router.get('/', authorize(['ADMIN', 'ANALYST']), async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    const records = await prisma.record.findMany({ orderBy: { date: 'desc' } });
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch records.' });
  }
});

// PUT /api/records/:id -> Update (ADMIN ONLY)
router.put('/:id', authorize(['ADMIN']), async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    const { id } = req.params;
    const updatedRecord = await prisma.record.update({
      where: { id },
      data: req.body,
    });
    res.json(updatedRecord);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update record.' });
  }
});

// DELETE /api/records/:id -> Delete (ADMIN ONLY)
router.delete('/:id', authorize(['ADMIN']), async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    const { id } = req.params;
    await prisma.record.delete({ where: { id } });
    res.json({ message: 'Record deleted.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete record.' });
  }
});

export default router;
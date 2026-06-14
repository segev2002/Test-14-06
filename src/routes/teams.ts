import { Router, Request, Response } from 'express';
import pool from '../db';

const router = Router();

// GET /teams - החזרת כל קבוצות הפיתוח
router.get('/', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query('SELECT * FROM development_teams');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

export default router;

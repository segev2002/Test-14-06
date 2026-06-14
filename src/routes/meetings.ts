import { Router, Request, Response } from 'express';
import pool from '../db';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

const router = Router();

// GET /meetings/team/:teamId - כל הפגישות של קבוצה ספציפית
router.get('/team/:teamId', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM meetings WHERE team_id = ?',
      [req.params['teamId']]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

// GET /meetings/:id - פרטי פגישה אחת
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM meetings WHERE id = ?',
      [req.params['id']]
    );
    if (rows.length === 0) {
      res.status(404).json({ error: 'Meeting not found' });
      return;
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

// POST /meetings - הוספת פגישה חדשה
router.post('/', async (req: Request, res: Response) => {
  const { team_id, start_time, end_time, description, room } = req.body;
  try {
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO meetings (team_id, start_time, end_time, description, room) VALUES (?, ?, ?, ?, ?)',
      [team_id, start_time, end_time, description, room]
    );
    res.status(201).json({ message: 'Meeting created', id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

// PUT /meetings/:id - עדכון פגישה קיימת
router.put('/:id', async (req: Request, res: Response) => {
  const { team_id, start_time, end_time, description, room } = req.body;
  try {
    await pool.query<ResultSetHeader>(
      'UPDATE meetings SET team_id = ?, start_time = ?, end_time = ?, description = ?, room = ? WHERE id = ?',
      [team_id, start_time, end_time, description, room, req.params['id']]
    );
    res.json({ message: 'Meeting updated' });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

// DELETE /meetings/:id - מחיקת פגישה קיימת
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await pool.query<ResultSetHeader>(
      'DELETE FROM meetings WHERE id = ?',
      [req.params['id']]
    );
    res.json({ message: 'Meeting deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

export default router;

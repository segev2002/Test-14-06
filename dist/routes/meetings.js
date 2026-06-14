"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = __importDefault(require("../db"));
const router = (0, express_1.Router)();
// GET /meetings/team/:teamId - כל הפגישות של קבוצה ספציפית
router.get('/team/:teamId', async (req, res) => {
    try {
        const [rows] = await db_1.default.query('SELECT * FROM meetings WHERE team_id = ?', [req.params['teamId']]);
        res.json(rows);
    }
    catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});
// GET /meetings/:id - פרטי פגישה אחת
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db_1.default.query('SELECT * FROM meetings WHERE id = ?', [req.params['id']]);
        if (rows.length === 0) {
            res.status(404).json({ error: 'Meeting not found' });
            return;
        }
        res.json(rows[0]);
    }
    catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});
// POST /meetings - הוספת פגישה חדשה
router.post('/', async (req, res) => {
    const { team_id, start_time, end_time, description, room } = req.body;
    try {
        const [result] = await db_1.default.query('INSERT INTO meetings (team_id, start_time, end_time, description, room) VALUES (?, ?, ?, ?, ?)', [team_id, start_time, end_time, description, room]);
        res.status(201).json({ message: 'Meeting created', id: result.insertId });
    }
    catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});
// PUT /meetings/:id - עדכון פגישה קיימת
router.put('/:id', async (req, res) => {
    const { team_id, start_time, end_time, description, room } = req.body;
    try {
        await db_1.default.query('UPDATE meetings SET team_id = ?, start_time = ?, end_time = ?, description = ?, room = ? WHERE id = ?', [team_id, start_time, end_time, description, room, req.params['id']]);
        res.json({ message: 'Meeting updated' });
    }
    catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});
// DELETE /meetings/:id - מחיקת פגישה קיימת
router.delete('/:id', async (req, res) => {
    try {
        await db_1.default.query('DELETE FROM meetings WHERE id = ?', [req.params['id']]);
        res.json({ message: 'Meeting deleted' });
    }
    catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});
exports.default = router;
//# sourceMappingURL=meetings.js.map
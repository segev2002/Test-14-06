"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = __importDefault(require("../db"));
const router = (0, express_1.Router)();
// GET /teams - החזרת כל קבוצות הפיתוח
router.get('/', async (req, res) => {
    try {
        const [rows] = await db_1.default.query('SELECT * FROM development_teams');
        res.json(rows);
    }
    catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});
exports.default = router;
//# sourceMappingURL=teams.js.map
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const promise_1 = __importDefault(require("mysql2/promise"));
const pool = promise_1.default.createPool({
    host: 'localhost',
    port: 3306,
    user: 'appuser',
    password: 'apppassword',
    database: 'appdb',
    waitForConnections: true,
    connectionLimit: 10,
});
exports.default = pool;
//# sourceMappingURL=db.js.map
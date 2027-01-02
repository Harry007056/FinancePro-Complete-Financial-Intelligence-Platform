"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = exports.query = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const pg_1 = require("pg");
const connectionString = process.env.SUPABASE_DB_URL;
if (!connectionString) {
    throw new Error("SUPABASE_DB_URL is missing. Check your backend/.env file.");
}
const pool = new pg_1.Pool({
    connectionString,
    max: 5,
    ssl: {
        rejectUnauthorized: false,
    },
});
pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL pool error:", error);
});
const query = (text, params) => {
    return pool.query(text, params);
};
exports.query = query;
const connectDB = async () => {
    const client = await pool.connect();
    try {
        await client.query("SELECT 1");
        console.log("Supabase PostgreSQL connected successfully");
    }
    finally {
        client.release();
    }
};
exports.connectDB = connectDB;
exports.default = pool;

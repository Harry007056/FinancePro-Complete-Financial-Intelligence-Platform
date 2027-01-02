
import dotenv from "dotenv";

dotenv.config();

import { Pool } from "pg";

const connectionString = process.env.SUPABASE_DB_URL;

if (!connectionString) {
  throw new Error(
    "SUPABASE_DB_URL is missing. Check your backend/.env file."
  );
}

const pool = new Pool({
  connectionString,
  max: 5,
  ssl: {
    rejectUnauthorized: false,
  },
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error);
});

export const query = (text: string, params?: unknown[]) => {
  return pool.query(text, params);
};

export const connectDB = async (): Promise<void> => {
  const client = await pool.connect();

  try {
    await client.query("SELECT 1");
    console.log("Supabase PostgreSQL connected successfully");
  } finally {
    client.release();
  }
};

export default pool;

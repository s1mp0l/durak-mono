import { Pool } from 'pg';
import dotenv from 'dotenv';
import { logger } from '../utils/logger';

dotenv.config();

export const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'durak_web3',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'root',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
};

export const pool = new Pool(dbConfig);

export async function connectDB(): Promise<void> {
  try {
    const client = await pool.connect();
    logger.info('✅ Connected to PostgreSQL database');
    client.release();
  } catch (error) {
    logger.warn('⚠️ Failed to connect to database, running without persistence:', error);
    // Don't exit in development mode, allow server to run without DB
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
}

export async function closeDB(): Promise<void> {
  try {
    await pool.end();
    logger.info('🔌 Database connection closed');
  } catch (error) {
    logger.warn('⚠️ Error closing database connection:', error);
  }
} 
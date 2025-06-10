#!/usr/bin/env node

import { Client } from 'pg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

// Database configuration
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'durak_web3',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'root'
};

const MIGRATIONS_DIR = path.join(__dirname, 'migrations');

async function runMigrations() {
    const client = new Client(dbConfig);
    
    try {
        await client.connect();
        console.log('🔌 Database connection established');

        // Create migrations table if it doesn't exist
        await client.query(`
            CREATE TABLE IF NOT EXISTS schema_migrations (
                version VARCHAR(255) PRIMARY KEY,
                applied_at TIMESTAMP DEFAULT NOW()
            );
        `);

        // Get list of migration files
        const migrationFiles = fs.readdirSync(MIGRATIONS_DIR)
            .filter(file => file.endsWith('.sql'))
            .sort();

        console.log(`📁 Found ${migrationFiles.length} migration files`);

        for (const file of migrationFiles) {
            const version = path.basename(file, '.sql');
            
            // Check if migration has already been applied
            const result = await client.query(
                'SELECT version FROM schema_migrations WHERE version = $1',
                [version]
            );

            if (result.rows.length > 0) {
                console.log(`⏭️  Migration ${version} already applied`);
                continue;
            }

            // Apply migration
            console.log(`🔄 Applying migration: ${version}`);
            
            const migrationSQL = fs.readFileSync(
                path.join(MIGRATIONS_DIR, file), 
                'utf8'
            );

            await client.query('BEGIN');
            
            try {
                await client.query(migrationSQL);
                await client.query(
                    'INSERT INTO schema_migrations (version) VALUES ($1)',
                    [version]
                );
                await client.query('COMMIT');
                console.log(`✅ Migration ${version} applied successfully`);
            } catch (error) {
                await client.query('ROLLBACK');
                throw new Error(`Error applying migration ${version}: ${error.message}`);
            }
        }

        console.log('🎉 All migrations applied successfully!');

    } catch (error) {
        console.error('❌ Error running migrations:', error.message);
        process.exit(1);
    } finally {
        await client.end();
    }
}

// Run migrations
runMigrations(); 
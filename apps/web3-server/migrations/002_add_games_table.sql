-- Migration: 002_add_games_table.sql
-- Description: Add games table for game state persistence

-- Active games (for persistence)
CREATE TABLE IF NOT EXISTS games (
    id SERIAL PRIMARY KEY,
    lobby_id INTEGER REFERENCES lobbies(id) ON DELETE CASCADE,
    game_state JSONB NOT NULL,
    history JSONB DEFAULT '[]'::jsonb,
    current_player VARCHAR(50),
    current_action VARCHAR(30) DEFAULT 'waiting-attacker',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

 
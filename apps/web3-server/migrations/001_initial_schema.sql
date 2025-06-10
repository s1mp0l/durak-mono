-- Migration: 001_initial_schema.sql
-- Description: Create initial schema for lobbies and players

-- Lobbies
CREATE TABLE IF NOT EXISTS lobbies (
    id SERIAL PRIMARY KEY,
    pin VARCHAR(6) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    max_players INTEGER DEFAULT 8 CHECK (max_players > 0 AND max_players <= 8),
    status VARCHAR(20) DEFAULT 'waiting' CHECK (status IN ('waiting', 'playing', 'finished')),
    settings JSONB DEFAULT '{"randomisePlayerOrder": true, "shortGameDeck": false, "freeForAll": true}'::jsonb
);

-- Players in lobby
CREATE TABLE IF NOT EXISTS lobby_players (
    id SERIAL PRIMARY KEY,
    lobby_id INTEGER REFERENCES lobbies(id) ON DELETE CASCADE,
    player_id VARCHAR(12) UNIQUE NOT NULL,
    name VARCHAR(50) NOT NULL,
    socket_id VARCHAR(100),
    joined_at TIMESTAMP DEFAULT NOW(),
    is_connected BOOLEAN DEFAULT true,
    UNIQUE(lobby_id, name) -- Unique names within lobby
);

 
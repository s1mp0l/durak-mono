-- Migration: 003_add_indexes_and_functions.sql
-- Description: Add indexes and utility functions

-- Indexes for optimization
CREATE INDEX IF NOT EXISTS idx_lobbies_pin ON lobbies(pin);
CREATE INDEX IF NOT EXISTS idx_lobbies_status ON lobbies(status);
CREATE INDEX IF NOT EXISTS idx_lobby_players_lobby_id ON lobby_players(lobby_id);
CREATE INDEX IF NOT EXISTS idx_lobby_players_socket_id ON lobby_players(socket_id);
CREATE INDEX IF NOT EXISTS idx_games_lobby_id ON games(lobby_id);

-- Function to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at in games table
CREATE TRIGGER update_games_updated_at 
    BEFORE UPDATE ON games 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Function to clean up old lobbies (can be called periodically)
CREATE OR REPLACE FUNCTION cleanup_old_lobbies(hours_old INTEGER DEFAULT 24)
RETURNS INTEGER AS $$
DECLARE
    deleted_count INTEGER;
BEGIN
    DELETE FROM lobbies 
    WHERE created_at < NOW() - INTERVAL '1 hour' * hours_old
    AND status = 'finished';
    
    GET DIAGNOSTICS deleted_count = ROW_COUNT;
    RETURN deleted_count;
END;
$$ LANGUAGE plpgsql;

 
import { pool } from '../config/database';
import { Lobby, LobbyPlayer, GameStatus, GameSettings } from 'durak-transport';
import { createLobbyPin } from '../utils/helpers';
import { logger } from '../utils/logger';

export class LobbyService {
  /**
   * Create new lobby
   */
  async createLobby(
    maxPlayers: number = 8,
    settings: GameSettings = {
      randomisePlayerOrder: true,
      shortGameDeck: false,
      freeForAll: true
    }
  ): Promise<Lobby> {
    try {
      // Generate unique PIN
      const pin = this.generatePin();
      
      const query = `
        INSERT INTO lobbies (pin, max_players, settings)
        VALUES ($1, $2, $3)
        RETURNING id, pin, created_at, max_players, status, settings
      `;
      
      const result = await pool.query(query, [pin, maxPlayers, JSON.stringify(settings)]);
      const lobbyRow = result.rows[0];
      
      const lobby: Lobby = {
        id: lobbyRow.id.toString(),
        pin: lobbyRow.pin,
        players: [],
        maxPlayers: lobbyRow.max_players,
        status: lobbyRow.status as GameStatus,
        createdAt: lobbyRow.created_at
      };
      
      logger.info(`✅ Created lobby ${lobby.id} with PIN: ${lobby.pin}`);
      return lobby;
      
    } catch (error) {
      logger.error('❌ Error creating lobby:', error);
      throw new Error('Failed to create lobby');
    }
  }

  /**
   * Find lobby by PIN
   */
  async findLobbyByPin(pin: string): Promise<Lobby | null> {
    try {
      const query = `
        SELECT l.id, l.pin, l.created_at, l.max_players, l.status, l.settings,
               lp.player_id, lp.name, lp.socket_id, lp.joined_at, lp.is_connected
        FROM lobbies l
        LEFT JOIN lobby_players lp ON l.id = lp.lobby_id
        WHERE l.pin = $1
        ORDER BY lp.joined_at ASC
      `;
      
      const result = await pool.query(query, [pin]);
      
      if (result.rows.length === 0) {
        return null;
      }
      
      const firstRow = result.rows[0];
      const players: LobbyPlayer[] = result.rows
        .filter(row => row.player_id) // Exclude rows without players
        .map(row => ({
          id: row.player_id,
          name: row.name,
          socketId: row.socket_id,
          joinedAt: row.joined_at
        }));
      
      const lobby: Lobby = {
        id: firstRow.id.toString(),
        pin: firstRow.pin,
        players,
        maxPlayers: firstRow.max_players,
        status: firstRow.status as GameStatus,
        createdAt: firstRow.created_at
      };
      
      return lobby;
      
    } catch (error) {
      logger.error('❌ Error finding lobby by PIN:', error);
      throw new Error('Failed to find lobby');
    }
  }

  /**
   * Находит лобби по ID
   */
  async findLobbyById(id: string): Promise<Lobby | null> {
    try {
      const query = `
        SELECT l.id, l.pin, l.created_at, l.max_players, l.status, l.settings,
               lp.player_id, lp.name, lp.socket_id, lp.joined_at, lp.is_connected
        FROM lobbies l
        LEFT JOIN lobby_players lp ON l.id = lp.lobby_id
        WHERE l.id = $1
        ORDER BY lp.joined_at ASC
      `;
      
      const result = await pool.query(query, [parseInt(id)]);
      
      if (result.rows.length === 0) {
        return null;
      }
      
      const firstRow = result.rows[0];
      const players: LobbyPlayer[] = result.rows
        .filter(row => row.player_id)
        .map(row => ({
          id: row.player_id,
          name: row.name,
          socketId: row.socket_id,
          joinedAt: row.joined_at
        }));
      
      const lobby: Lobby = {
        id: firstRow.id.toString(),
        pin: firstRow.pin,
        players,
        maxPlayers: firstRow.max_players,
        status: firstRow.status as GameStatus,
        createdAt: firstRow.created_at
      };
      
      return lobby;
      
    } catch (error) {
      logger.error('❌ Error finding lobby by ID:', error);
      throw new Error('Failed to find lobby');
    }
  }

  /**
   * Get list of all active lobbies
   */
  async getActiveLobbies(): Promise<Lobby[]> {
    try {
      const query = `
        SELECT l.id, l.pin, l.created_at, l.max_players, l.status, l.settings,
               COUNT(lp.player_id) as player_count
        FROM lobbies l
        LEFT JOIN lobby_players lp ON l.id = lp.lobby_id AND lp.is_connected = true
        WHERE l.status IN ('waiting', 'playing')
        GROUP BY l.id, l.pin, l.created_at, l.max_players, l.status, l.settings
        ORDER BY l.created_at DESC
      `;
      
      const result = await pool.query(query);
      
      const lobbies: Lobby[] = result.rows.map(row => ({
        id: row.id.toString(),
        pin: row.pin,
        players: [], // Для списка лобби не загружаем всех игроков
        maxPlayers: row.max_players,
        status: row.status as GameStatus,
        createdAt: row.created_at
      }));
      
      return lobbies;
      
    } catch (error) {
      logger.error('❌ Error getting active lobbies:', error);
      throw new Error('Failed to get active lobbies');
    }
  }

  /**
   * Add player to lobby
   */
  async addPlayerToLobby(lobbyId: string, player: LobbyPlayer): Promise<boolean> {
    try {
      // Check if lobby exists and is not full
      const lobby = await this.findLobbyById(lobbyId);
      if (!lobby) {
        throw new Error('Lobby not found');
      }
      
      if (lobby.players.length >= lobby.maxPlayers) {
        throw new Error('Lobby is full');
      }
      
      if (lobby.status !== 'waiting') {
        throw new Error('Cannot join lobby that is not waiting');
      }
      
      const query = `
        INSERT INTO lobby_players (lobby_id, player_id, name, socket_id, is_connected)
        VALUES ($1, $2, $3, $4, true)
        ON CONFLICT (player_id) 
        DO UPDATE SET 
          socket_id = EXCLUDED.socket_id,
          is_connected = true,
          joined_at = NOW()
      `;
      
      await pool.query(query, [parseInt(lobbyId), player.id, player.name, player.socketId]);
      
      logger.info(`✅ Player ${player.name} joined lobby ${lobbyId}`);
      return true;
      
    } catch (error) {
      logger.error('❌ Error adding player to lobby:', error);
      throw error;
    }
  }

  /**
   * Remove player from lobby
   */
  async removePlayerFromLobby(lobbyId: string, playerId: string): Promise<boolean> {
    try {
      const query = `
        UPDATE lobby_players 
        SET is_connected = false 
        WHERE lobby_id = $1 AND player_id = $2
      `;
      
      const result = await pool.query(query, [parseInt(lobbyId), playerId]);
      
      if (result.rowCount === 0) {
        return false;
      }
      
      logger.info(`✅ Player ${playerId} left lobby ${lobbyId}`);
      return true;
      
    } catch (error) {
      logger.error('❌ Error removing player from lobby:', error);
      throw new Error('Failed to remove player from lobby');
    }
  }

  /**
   * Update lobby status
   */
  async updateLobbyStatus(lobbyId: string, status: GameStatus): Promise<boolean> {
    try {
      const query = `
        UPDATE lobbies 
        SET status = $1 
        WHERE id = $2
      `;
      
      const result = await pool.query(query, [status, parseInt(lobbyId)]);
      
      if (result.rowCount === 0) {
        return false;
      }
      
      logger.info(`✅ Updated lobby ${lobbyId} status to ${status}`);
      return true;
      
    } catch (error) {
      logger.error('❌ Error updating lobby status:', error);
      throw new Error('Failed to update lobby status');
    }
  }

  /**
   * Remove inactive lobbies (older than 24 hours without players)
   */
  async cleanupInactiveLobbies(): Promise<number> {
    try {
      const query = `
        DELETE FROM lobbies 
        WHERE id IN (
          SELECT l.id 
          FROM lobbies l
          LEFT JOIN lobby_players lp ON l.id = lp.lobby_id AND lp.is_connected = true
          WHERE l.created_at < NOW() - INTERVAL '24 hours'
            AND lp.player_id IS NULL
        )
      `;
      
      const result = await pool.query(query);
      const deletedCount = result.rowCount || 0;
      
      if (deletedCount > 0) {
        logger.info(`🧹 Cleaned up ${deletedCount} inactive lobbies`);
      }
      
      return deletedCount;
      
    } catch (error) {
      logger.error('❌ Error cleaning up inactive lobbies:', error);
      return 0;
    }
  }

  /**
   * Generate unique 6-digit PIN for lobby
   */
  private generatePin(): string {
    return createLobbyPin();
  }
} 
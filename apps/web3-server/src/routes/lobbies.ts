import { Router, Request, Response } from 'express';
import { LobbyService } from '../services/LobbyService';
import { logger } from '../utils/logger';
import { GameSettings } from 'durak-transport';

const router = Router();
const lobbyService = new LobbyService();

/**
 * POST /api/lobbies
 * Create new lobby
 */
router.post('/', async (req: Request, res: Response) => {
  try {
    const { maxPlayers = 8, settings } = req.body;
    
    // Validate maxPlayers
    if (maxPlayers < 2 || maxPlayers > 8) {
      return res.status(400).json({
        error: 'maxPlayers must be between 2 and 8'
      });
    }
    
    const defaultSettings: GameSettings = {
      randomisePlayerOrder: true,
      shortGameDeck: false,
      freeForAll: true
    };
    
    const lobby = await lobbyService.createLobby(
      maxPlayers,
      settings || defaultSettings
    );
    
    return res.status(201).json({
      success: true,
      data: lobby
    });
    
  } catch (error) {
    logger.error('Error creating lobby:', error);
    return res.status(500).json({
      error: 'Failed to create lobby'
    });
  }
});

/**
 * GET /api/lobbies
 * Get list of active lobbies
 */
router.get('/', async (req: Request, res: Response) => {
  try {
    const lobbies = await lobbyService.getActiveLobbies();
    
    return res.json({
      success: true,
      data: lobbies
    });
    
  } catch (error) {
    logger.error('Error getting lobbies:', error);
    return res.status(500).json({
      error: 'Failed to get lobbies'
    });
  }
});

/**
 * GET /api/lobbies/:pin
 * Get lobby by PIN
 */
router.get('/:pin', async (req: Request, res: Response) => {
  try {
    const { pin } = req.params;
    
    if (!pin || pin.length !== 6) {
      return res.status(400).json({
        error: 'PIN must be 6 characters long'
      });
    }
    
    const lobby = await lobbyService.findLobbyByPin(pin.toUpperCase());
    
    if (!lobby) {
      return res.status(404).json({
        error: 'Lobby not found'
      });
    }
    
    return res.json({
      success: true,
      data: lobby
    });
    
  } catch (error) {
    logger.error('Error getting lobby by PIN:', error);
    return res.status(500).json({
      error: 'Failed to get lobby'
    });
  }
});

/**
 * POST /api/lobbies/:pin/join
 * Join lobby
 */
router.post('/:pin/join', async (req: Request, res: Response) => {
  try {
    const { pin } = req.params;
    const { playerName, playerId } = req.body;
    
    if (!pin || pin.length !== 6) {
      return res.status(400).json({
        error: 'PIN must be 6 characters long'
      });
    }
    
    if (!playerName || !playerId) {
      return res.status(400).json({
        error: 'playerName and playerId are required'
      });
    }
    
    // Find lobby
    const lobby = await lobbyService.findLobbyByPin(pin.toUpperCase());
    if (!lobby) {
      return res.status(404).json({
        error: 'Lobby not found'
      });
    }
    
    // Add player
    const player = {
      id: playerId,
      name: playerName,
      joinedAt: new Date()
    };
    
    await lobbyService.addPlayerToLobby(lobby.id, player);
    
    // Return updated lobby
    const updatedLobby = await lobbyService.findLobbyById(lobby.id);
    
    return res.json({
      success: true,
      data: updatedLobby
    });
    
  } catch (error) {
    logger.error('Error joining lobby:', error);
    
    if (error instanceof Error) {
      if (error.message === 'Lobby is full') {
        return res.status(400).json({ error: 'Lobby is full' });
      }
      if (error.message === 'Cannot join lobby that is not waiting') {
        return res.status(400).json({ error: 'Game has already started' });
      }
    }
    
    return res.status(500).json({
      error: 'Failed to join lobby'
    });
  }
});

/**
 * POST /api/lobbies/:pin/leave
 * Leave lobby
 */
router.post('/:pin/leave', async (req: Request, res: Response) => {
  try {
    const { pin } = req.params;
    const { playerId } = req.body;
    
    if (!pin || pin.length !== 6) {
      return res.status(400).json({
        error: 'PIN must be 6 characters long'
      });
    }
    
    if (!playerId) {
      return res.status(400).json({
        error: 'playerId is required'
      });
    }
    
    // Find lobby
    const lobby = await lobbyService.findLobbyByPin(pin.toUpperCase());
    if (!lobby) {
      return res.status(404).json({
        error: 'Lobby not found'
      });
    }
    
    // Remove player
    const success = await lobbyService.removePlayerFromLobby(lobby.id, playerId);
    
    if (!success) {
      return res.status(404).json({
        error: 'Player not found in lobby'
      });
    }
    
    return res.json({
      success: true,
      message: 'Successfully left lobby'
    });
    
  } catch (error) {
    logger.error('Error leaving lobby:', error);
    return res.status(500).json({
      error: 'Failed to leave lobby'
    });
  }
});

/**
 * PUT /api/lobbies/:pin/status
 * Update lobby status
 */
router.put('/:pin/status', async (req: Request, res: Response) => {
  try {
    const { pin } = req.params;
    const { status } = req.body;
    
    if (!pin || pin.length !== 6) {
      return res.status(400).json({
        error: 'PIN must be 6 characters long'
      });
    }
    
    if (!status || !['waiting', 'playing', 'finished'].includes(status)) {
      return res.status(400).json({
        error: 'Status must be one of: waiting, playing, finished'
      });
    }
    
    // Find lobby
    const lobby = await lobbyService.findLobbyByPin(pin.toUpperCase());
    if (!lobby) {
      return res.status(404).json({
        error: 'Lobby not found'
      });
    }
    
    // Update status
    const success = await lobbyService.updateLobbyStatus(lobby.id, status);
    
    if (!success) {
      return res.status(500).json({
        error: 'Failed to update lobby status'
      });
    }
    
    return res.json({
      success: true,
      message: `Lobby status updated to ${status}`
    });
    
  } catch (error) {
    logger.error('Error updating lobby status:', error);
    return res.status(500).json({
      error: 'Failed to update lobby status'
    });
  }
});

export default router; 
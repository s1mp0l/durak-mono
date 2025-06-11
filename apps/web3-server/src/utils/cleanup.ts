import { LobbyService } from '../services/LobbyService';
import { logger } from './logger';

export class CleanupService {
  private lobbyService: LobbyService;
  private intervalId: NodeJS.Timeout | null = null;
  private readonly CLEANUP_INTERVAL = 60 * 60 * 1000; // 1 hour

  constructor() {
    this.lobbyService = new LobbyService();
  }

  /**
   * Start periodic lobby cleanup
   */
  start(): void {
    if (this.intervalId) {
      logger.warn('Cleanup service is already running');
      return;
    }

    logger.info('🧹 Starting lobby cleanup service');
    
    // Start first cleanup immediately
    this.performCleanup();
    
    // Set interval for periodic cleanup
    this.intervalId = setInterval(() => {
      this.performCleanup();
    }, this.CLEANUP_INTERVAL);
  }

  /**
   * Stop periodic cleanup
   */
  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      logger.info('🛑 Stopped lobby cleanup service');
    }
  }

  /**
   * Perform cleanup of inactive lobbies
   */
  private async performCleanup(): Promise<void> {
    try {
      const deletedCount = await this.lobbyService.cleanupInactiveLobbies();
      
      if (deletedCount > 0) {
        logger.info(`🧹 Cleaned up ${deletedCount} inactive lobbies`);
      } else {
        logger.debug('🧹 No inactive lobbies to clean up');
      }
    } catch (error) {
      logger.error('❌ Error during lobby cleanup:', error);
    }
  }
} 
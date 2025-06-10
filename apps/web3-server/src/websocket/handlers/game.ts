import { AuthenticatedWebSocket, ClientEvent } from '../../models/events';
import { logger } from '../../utils/logger';
import { WebSocketHandler } from '../WebSocketServer';

export class GameHandler {
  private wsHandler: WebSocketHandler;

  constructor(wsHandler: WebSocketHandler) {
    this.wsHandler = wsHandler;
  }

  handleEvent(ws: AuthenticatedWebSocket, event: ClientEvent): void {
    logger.debug(`🎮 Handling game event: ${event.type}`);

    switch (event.type) {
      case 'game:move':
        this.handleMove(ws, event);
        break;
      case 'game:resign':
        this.handleResign(ws, event);
        break;
      case 'game:pass':
        this.handlePass(ws, event);
        break;
      default:
        this.wsHandler.sendError(ws, 'UNKNOWN_GAME_EVENT', `Unknown game event: ${event.type}`);
    }
  }

  private handleMove(ws: AuthenticatedWebSocket, event: any): void {
    // TODO: Implement handling player move
    logger.debug('🎯 Player move:', event.data);
    this.wsHandler.sendError(ws, 'NOT_IMPLEMENTED', 'Function not implemented');
  }

  private handleResign(ws: AuthenticatedWebSocket, event: any): void {
    // TODO: Implement player resignation
    logger.debug('🏳️ Player resignation:', event.data);
    this.wsHandler.sendError(ws, 'NOT_IMPLEMENTED', 'Function not implemented');
  }

  private handlePass(ws: AuthenticatedWebSocket, event: any): void {
    // TODO: Implement player pass
    logger.debug('⏭️ Player pass:', event.data);
    this.wsHandler.sendError(ws, 'NOT_IMPLEMENTED', 'Function not implemented');
  }
} 
import { AuthenticatedWebSocket, ClientEvent } from '../../models/events';
import { logger } from '../../utils/logger';
import { WebSocketHandler } from '../WebSocketServer';

export class LobbyHandler {
  private wsHandler: WebSocketHandler;

  constructor(wsHandler: WebSocketHandler) {
    this.wsHandler = wsHandler;
  }

  handleEvent(ws: AuthenticatedWebSocket, event: ClientEvent): void {
    logger.debug(`🏠 Processing lobby event: ${event.type}`);

    switch (event.type) {
      case 'lobby:join':
        this.handleJoin(ws, event);
        break;
      case 'lobby:leave':
        this.handleLeave(ws, event);
        break;
      case 'lobby:message':
        this.handleMessage(ws, event);
        break;
      case 'lobby:start':
        this.handleStart(ws, event);
        break;
      default:
        this.wsHandler.sendError(ws, 'UNKNOWN_LOBBY_EVENT', `Unknown lobby event: ${event.type}`);
    }
  }

  private handleJoin(ws: AuthenticatedWebSocket, event: any): void {
    // TODO: Implement joining lobby
    logger.debug('🚪 Joining lobby:', event.data);
    this.wsHandler.sendError(ws, 'NOT_IMPLEMENTED', 'Function not implemented');
  }

  private handleLeave(ws: AuthenticatedWebSocket, event: any): void {
    // TODO: Implement leaving lobby
    logger.debug('🚪 Leaving lobby:', event.data);
    this.wsHandler.sendError(ws, 'NOT_IMPLEMENTED', 'Function not implemented');
  }

  private handleMessage(ws: AuthenticatedWebSocket, event: any): void {
    // TODO: Implement sending message to lobby
    logger.debug('💬 Message to lobby:', event.data);
    this.wsHandler.sendError(ws, 'NOT_IMPLEMENTED', 'Function not implemented');
  }

  private handleStart(ws: AuthenticatedWebSocket, event: any): void {
    // TODO: Implement starting game
    logger.debug('🎮 Starting game:', event.data);
    this.wsHandler.sendError(ws, 'NOT_IMPLEMENTED', 'Function not implemented');
  }

  handlePlayerDisconnect(ws: AuthenticatedWebSocket): void {
    // TODO: Implement handling player disconnection
    logger.debug('👋 Disconnection of player from lobby:', ws.id);
  }
} 
import { WebSocketServer, WebSocket } from 'ws';
import { IncomingMessage } from 'http';
import { ClientEvent, ServerEvent, WebSocketMessage } from 'durak-transport';

import { logger } from '../utils/logger';
import { safeJsonParse, createWebSocketMessage } from '../utils/helpers';
import { LobbyHandler } from './handlers/lobby';
import { GameHandler } from './handlers/game';

// Extended WebSocket interface
export interface AuthenticatedWebSocket extends WebSocket {
  id?: string;
  playerId?: string;
  lobbyPin?: string;
}

export class WebSocketHandler {
  private wss: WebSocketServer;
  private clients: Map<string, AuthenticatedWebSocket> = new Map();
  private lobbyHandler: LobbyHandler;
  private gameHandler: GameHandler;

  constructor(wss: WebSocketServer) {
    this.wss = wss;
    this.lobbyHandler = new LobbyHandler(this);
    this.gameHandler = new GameHandler(this);
  }

  initialize(): void {
    this.wss.on('connection', this.handleConnection.bind(this));
    logger.info('🔌 WebSocket server initialized');
  }

  private handleConnection(ws: AuthenticatedWebSocket, request: IncomingMessage): void {
    const clientId = this.generateClientId();
    ws.id = clientId;
    this.clients.set(clientId, ws);

    logger.debug(`👤 New connection: ${clientId}`);

    ws.on('message', (data: Buffer) => {
      this.handleMessage(ws, data);
    });

    ws.on('close', (code: number, reason: Buffer) => {
      this.handleDisconnection(ws, code, reason);
    });

    ws.on('error', (error: Error) => {
      logger.error(`❌ WebSocket error for client ${clientId}:`, error);
    });

    // Send welcome message
    this.sendToClient(ws, 'connection:established', { clientId });
  }

  private handleMessage(ws: AuthenticatedWebSocket, data: Buffer): void {
    try {
      const message = safeJsonParse<WebSocketMessage<any>>(data.toString());
      
      if (!message || !message.type) {
        this.sendError(ws, 'INVALID_MESSAGE', 'Invalid message format');
        return;
      }

      logger.debug(`📨 Received message from ${ws.id}:`, message.type);

      // Event routing
      this.routeEvent(ws, message as ClientEvent);

    } catch (error) {
      logger.error(`❌ Error processing message from ${ws.id}:`, error);
      this.sendError(ws, 'MESSAGE_PROCESSING_ERROR', 'Error processing message');
    }
  }

  private routeEvent(ws: AuthenticatedWebSocket, event: ClientEvent): void {
    const { type } = event;

    // Lobby events
    if (type.startsWith('lobby:')) {
      this.lobbyHandler.handleEvent(ws, event);
      return;
    }

    // Game events
    if (type.startsWith('game:')) {
      this.gameHandler.handleEvent(ws, event);
      return;
    }

    // Unknown event
    this.sendError(ws, 'UNKNOWN_EVENT', `Unknown event type: ${type}`);
  }

  private handleDisconnection(ws: AuthenticatedWebSocket, code: number, reason: Buffer): void {
    const clientId = ws.id;
    logger.debug(`👋 Disconnection of client ${clientId}, code: ${code}`);

    // Remove client from active connections
    if (clientId) {
      this.clients.delete(clientId);
    }

    // Handle disconnection in lobby
    if (ws.lobbyPin) {
      this.lobbyHandler.handlePlayerDisconnect(ws);
    }
  }

  // Public methods for sending messages

  sendToClient<T>(ws: AuthenticatedWebSocket, type: string, data: T): void {
    if (ws.readyState === WebSocket.OPEN) {
      const message = createWebSocketMessage(type, data);
      ws.send(JSON.stringify(message));
    }
  }

  sendToLobby<T>(lobbyPin: string, type: string, data: T, excludeClient?: AuthenticatedWebSocket): void {
    this.clients.forEach((client) => {
      if (client.lobbyPin === lobbyPin && client !== excludeClient && client.readyState === WebSocket.OPEN) {
        this.sendToClient(client, type, data);
      }
    });
  }

  sendError(ws: AuthenticatedWebSocket, code: string, message: string): void {
    this.sendToClient(ws, 'error', { code, message });
  }

  // Helper methods

  getClientsByLobby(lobbyPin: string): AuthenticatedWebSocket[] {
    return Array.from(this.clients.values()).filter(client => client.lobbyPin === lobbyPin);
  }

  getClientById(clientId: string): AuthenticatedWebSocket | undefined {
    return this.clients.get(clientId);
  }

  private generateClientId(): string {
    return `client_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
} 
import { GameStatus, GameState } from './game';

// LOBBY TYPES

export interface LobbyPlayer {
  id: string;
  name: string;
  socketId?: string;
  joinedAt: Date;
}

export interface Lobby {
  id: string;
  pin: string;
  players: LobbyPlayer[];
  maxPlayers: number;
  status: GameStatus;
  createdAt: Date;
  gameState?: GameState;
}

export interface Message {
  id: string;
  playerName: string;
  message: string;
  timestamp: Date;
} 
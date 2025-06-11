import { Lobby, LobbyPlayer } from '../types/lobby';
import { GameSettings, GameStatus } from '../types/game';

// API REQUEST TYPES

export interface CreateLobbyRequest {
  maxPlayers?: number;
  settings?: GameSettings;
}

export interface JoinLobbyRequest {
  playerName: string;
  playerId: string;
}

export interface LeaveLobbyRequest {
  playerId: string;
}

export interface UpdateLobbyStatusRequest {
  status: GameStatus;
}

// API RESPONSE TYPES

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface CreateLobbyResponse extends ApiResponse<Lobby> {}

export interface GetLobbiesResponse extends ApiResponse<Lobby[]> {}

export interface GetLobbyResponse extends ApiResponse<Lobby> {}

export interface JoinLobbyResponse extends ApiResponse<Lobby> {}

export interface LeaveLobbyResponse extends ApiResponse {
  message: string;
}

export interface UpdateLobbyStatusResponse extends ApiResponse {
  message: string;
}

// API ERROR TYPES

export interface ApiError {
  code: string;
  message: string;
  details?: any;
} 
import { WebSocket } from 'ws';
import { PlayerMove, PlayerGameState, LobbyPlayer, Message, Lobby } from './types';

// CLIENT -> SERVER

export interface LobbyJoinEvent {
  type: 'lobby:join';
  data: {
    pin: string;
    playerName: string;
  };
}

export interface LobbyLeaveEvent {
  type: 'lobby:leave';
  data: {
    pin: string;
  };
}

export interface LobbyMessageEvent {
  type: 'lobby:message';
  data: {
    pin: string;
    message: string;
  };
}

export interface LobbyStartEvent {
  type: 'lobby:start';
  data: {
    pin: string;
  };
}

export interface GameMoveEvent {
  type: 'game:move';
  data: {
    pin: string;
    move: PlayerMove;
  };
}

export interface GameResignEvent {
  type: 'game:resign';
  data: {
    pin: string;
  };
}

export interface GamePassEvent {
  type: 'game:pass';
  data: {
    pin: string;
  };
}

export type ClientEvent = 
  | LobbyJoinEvent 
  | LobbyLeaveEvent 
  | LobbyMessageEvent 
  | LobbyStartEvent
  | GameMoveEvent 
  | GameResignEvent 
  | GamePassEvent;

// SERVER -> CLIENT

export interface LobbyJoinedEvent {
  type: 'lobby:joined';
  data: {
    lobby: Lobby;
    playerId: string;
  };
}

export interface LobbyPlayerJoinedEvent {
  type: 'lobby:player_joined';
  data: {
    player: LobbyPlayer;
  };
}

export interface LobbyPlayerLeftEvent {
  type: 'lobby:player_left';
  data: {
    playerId: string;
  };
}

export interface LobbyMessageReceivedEvent {
  type: 'lobby:message';
  data: {
    message: Message;
  };
}

export interface LobbyGameStartedEvent {
  type: 'lobby:game_started';
  data: {
    gameState: PlayerGameState;
  };
}

export interface GameStateUpdateEvent {
  type: 'game:state_update';
  data: {
    gameState: PlayerGameState;
  };
}

export interface GameMoveResultEvent {
  type: 'game:move_result';
  data: {
    success: boolean;
    error?: string;
  };
}

export interface GameRoundEndEvent {
  type: 'game:round_end';
  data: {
    winner: string;
    newRound: boolean;
  };
}

export interface GameVictoryEvent {
  type: 'game:victory';
  data: {
    winner: string;
    finalState: PlayerGameState;
  };
}

export interface ErrorEvent {
  type: 'error';
  data: {
    code: string;
    message: string;
  };
}

export interface ConnectionCloseEvent {
  type: 'connection:close';
  data: {
    reason: string;
  };
}

export type ServerEvent = 
  | LobbyJoinedEvent 
  | LobbyPlayerJoinedEvent 
  | LobbyPlayerLeftEvent 
  | LobbyMessageReceivedEvent 
  | LobbyGameStartedEvent
  | GameStateUpdateEvent 
  | GameMoveResultEvent 
  | GameRoundEndEvent 
  | GameVictoryEvent
  | ErrorEvent 
  | ConnectionCloseEvent;

// TYPES

export interface WebSocketMessage<T = any> {
  type: string;
  data: T;
  timestamp: number;
}

export interface AuthenticatedWebSocket extends WebSocket {
  id?: string;
  playerId?: string;
  lobbyPin?: string;
}
// BASE TYPES

export interface Card {
  suit: string;
  card: string;
  value: number;
}

export type GameStatus = "waiting" | "playing" | "finished";

export type PlayerRole = "attack" | "defend" | "none";

export type CurrentAction = "waiting-defender" | "waiting-attacker" | "waiting-other-attackers";

// GAME ACTIONS

export interface PlaceAction {
  type: "place";
  card: string;
  player: string;
}

export interface CoverAction {
  type: "cover";
  card: string;
  player: string;
  on: number;
}

export interface ForfeitAction {
  type: "forfeit";
  player: string;
}

export interface PassAction {
  type: "pass";
  player: string;
}

export type PlayerAction = PlaceAction | CoverAction | ForfeitAction | PassAction;

// PLAYER MOVES

export interface PlaceMove {
  type: "place";
  card: string;
}

export interface CoverMove {
  type: "cover";
  position: number;
  card: string;
}

export type PlayerMove = PlaceMove | CoverMove;

// PLAYER STATE

export interface Player {
  name: string;
  deck: string[];
  out: number | null;
  turned: boolean;
  beganRound: boolean;
  action: PlayerRole;
}

export interface OpaquePlayer {
  name: string;
  deckSize: number;
  out: number | null;
  turned: boolean;
  beganRound: boolean;
  action: PlayerRole;
}

// GAME STATE

export interface GameState {
  trump: Card;
  players: Record<string, Player>;
  tableTop: Record<string, string | null>;
  deck: string[];
  victory: boolean;
}

export interface PlayerGameState {
  players: OpaquePlayer[];
  tableTop: Record<string, string | null>;
  deckSize: number;
  trump: Card;
  currentPlayer?: string;
  currentAction: CurrentAction;
}

// LOBBY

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

// GAME SETTINGS

export interface GameSettings {
  randomisePlayerOrder: boolean;
  shortGameDeck: boolean;
  freeForAll: boolean;
} 
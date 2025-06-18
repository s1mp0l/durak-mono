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

// Additional engine actions
export interface StartAction {
  type: "start";
  actors: {
    defender: string;
    attacker: string;
  };
}

export interface VictoryAction {
  type: "victory";
}

export interface NewRoundAction {
  type: "new_round";
  actors: {
    defender: string;
    attacker: string;
  };
}

export interface ExitAction {
  type: "exit";
  player: string;
}

export interface PickupAction {
  type: "pickup";
  cards: string[];
  player: string;
}

export interface VisibleAction {
  type: "visible";
  cards: string[];
}

export interface HiddenAction {
  type: "hidden";
  size: number;
}

export type PlayerAction =
  | PlaceAction
  | CoverAction
  | ForfeitAction
  | PassAction
  | StartAction
  | VictoryAction
  | NewRoundAction
  | ExitAction
  | PickupAction
  | VisibleAction
  | HiddenAction;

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

// GAME SETTINGS

export interface GameSettings {
  randomisePlayerOrder: boolean;
  shortGameDeck: boolean;
  freeForAll: boolean;
}

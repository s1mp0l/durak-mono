import { Game } from "durak-engine";
import { PlayerMove } from "durak-transport";

/**
 * Abstract interface for game operations
 * Provides a unified API for both online and offline game modes
 */
export interface GameService {
  // Game state management
  getGame(): Game | null;
  initializeGame(players: string[]): Promise<void>;
  updateGameState(): void;

  // Player actions
  makeMove(move: PlayerMove): Promise<boolean>;
  addCardToTableTop(playerName: string, card: string): Promise<boolean>;
  coverCardOnTableTop(card: string, position: number): Promise<boolean>;
  finalizePlayerTurn(playerName: string): Promise<boolean>;
  resignPlayer(playerName: string): Promise<boolean>;

  // Game state queries
  isGameInitialized(): boolean;
  getCurrentPlayerName(): string | null;
  getDefendingPlayerName(): string | null;
  getAttackingPlayerName(): string | null;
  isPlayerTurn(playerName: string): boolean;

  // Event handling
  onGameStateChange(callback: (game: Game) => void): void;
  onGameEnd(callback: (winner: string | null) => void): void;
  onError(callback: (error: Error) => void): void;

  // Lifecycle
  destroy(): void;
}

/**
 * Base implementation with common functionality
 */
export abstract class BaseGameService implements GameService {
  protected game: Game | null = null;
  protected gameStateChangeCallbacks: ((game: Game) => void)[] = [];
  protected gameEndCallbacks: ((winner: string | null) => void)[] = [];
  protected errorCallbacks: ((error: Error) => void)[] = [];

  getGame(): Game | null {
    return this.game;
  }

  abstract initializeGame(players: string[]): Promise<void>;
  abstract makeMove(move: PlayerMove): Promise<boolean>;
  abstract addCardToTableTop(
    playerName: string,
    card: string,
  ): Promise<boolean>;
  abstract coverCardOnTableTop(
    card: string,
    position: number,
  ): Promise<boolean>;
  abstract finalizePlayerTurn(playerName: string): Promise<boolean>;
  abstract resignPlayer(playerName: string): Promise<boolean>;

  updateGameState(): void {
    if (this.game) {
      // Trigger re-render by creating new game instance from current state
      const serialized = this.game.serialize();
      this.game = Game.fromState(serialized.state, serialized.history);
      this.notifyGameStateChange();
    }
  }

  isGameInitialized(): boolean {
    return this.game !== null;
  }

  getCurrentPlayerName(): string | null {
    if (!this.game) {
      return null;
    }
    // Note: Game engine doesn't have getCurrentPlayer, we need to determine this from game state
    return this.getDefendingPlayerName() || this.getAttackingPlayerName();
  }

  getDefendingPlayerName(): string | null {
    return this.game?.getDefendingPlayerName() || null;
  }

  getAttackingPlayerName(): string | null {
    return this.game?.getAttackingPlayerName() || null;
  }

  isPlayerTurn(playerName: string): boolean {
    if (!this.game) {
      return false;
    }
    const defending = this.getDefendingPlayerName();
    const attacking = this.getAttackingPlayerName();

    return defending === playerName || attacking === playerName;
  }

  onGameStateChange(callback: (game: Game) => void): void {
    this.gameStateChangeCallbacks.push(callback);
  }

  onGameEnd(callback: (winner: string | null) => void): void {
    this.gameEndCallbacks.push(callback);
  }

  onError(callback: (error: Error) => void): void {
    this.errorCallbacks.push(callback);
  }

  protected notifyGameStateChange(): void {
    if (this.game) {
      this.gameStateChangeCallbacks.forEach((callback) => callback(this.game!));
    }
  }

  protected notifyGameEnd(winner: string | null): void {
    this.gameEndCallbacks.forEach((callback) => callback(winner));
  }

  protected notifyError(error: Error): void {
    this.errorCallbacks.forEach((callback) => callback(error));
  }

  destroy(): void {
    this.game = null;
    this.gameStateChangeCallbacks = [];
    this.gameEndCallbacks = [];
    this.errorCallbacks = [];
  }
}

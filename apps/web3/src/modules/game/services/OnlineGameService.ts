import { Game } from "durak-engine";
import { PlayerMove, ServerEvent } from "durak-transport";
import { BaseGameService } from "./GameService";

interface WebSocketContextType {
  isConnected: boolean;
  sendGameMove: (pin: string, move: PlayerMove) => void;
  resignGame: (pin: string) => void;
  passGame: (pin: string) => void;
  lastMessage: ServerEvent | null;
}

/**
 * Online game service for multiplayer games
 * Handles WebSocket communication and server state synchronization
 */
export class OnlineGameService extends BaseGameService {
  readonly lobbyPin: string;
  private websocket: WebSocketContextType;
  private playerName: string;

  constructor(
    lobbyPin: string,
    websocket: WebSocketContextType,
    playerName: string,
  ) {
    super();
    this.lobbyPin = lobbyPin;
    this.websocket = websocket;
    this.playerName = playerName;

    // Listen for WebSocket messages
    this.setupWebSocketListeners();
  }

  async initializeGame(_: string[]): Promise<void> {
    try {
      // For online games, the server will send us the initial game state
      // We don't create the game here, just wait for server response
      console.log(this.playerName);
      console.log("Waiting for online game initialization from server...");
    } catch (error) {
      this.notifyError(error as Error);
      throw error;
    }
  }

  async makeMove(move: PlayerMove): Promise<boolean> {
    if (!this.websocket.isConnected) {
      this.notifyError(new Error("Not connected to server"));

      return false;
    }

    try {
      this.websocket.sendGameMove(this.lobbyPin, move);

      return true;
    } catch (error) {
      this.notifyError(error as Error);

      return false;
    }
  }

  async addCardToTableTop(card: string): Promise<boolean> {
    if (!this.websocket.isConnected) {
      this.notifyError(new Error("Not connected to server"));

      return false;
    }

    try {
      const move: PlayerMove = {
        type: "place",
        card,
      };

      this.websocket.sendGameMove(this.lobbyPin, move);

      return true;
    } catch (error) {
      this.notifyError(error as Error);

      return false;
    }
  }

  async coverCardOnTableTop(card: string, position: number): Promise<boolean> {
    if (!this.websocket.isConnected) {
      this.notifyError(new Error("Not connected to server"));

      return false;
    }

    try {
      const move: PlayerMove = {
        type: "cover",
        card,
        position,
      };

      this.websocket.sendGameMove(this.lobbyPin, move);

      return true;
    } catch (error) {
      this.notifyError(error as Error);

      return false;
    }
  }

  async finalizePlayerTurn(): Promise<boolean> {
    if (!this.websocket.isConnected) {
      this.notifyError(new Error("Not connected to server"));

      return false;
    }

    try {
      this.websocket.passGame(this.lobbyPin);

      return true;
    } catch (error) {
      this.notifyError(error as Error);

      return false;
    }
  }

  async resignPlayer(): Promise<boolean> {
    if (!this.websocket.isConnected) {
      this.notifyError(new Error("Not connected to server"));

      return false;
    }

    try {
      this.websocket.resignGame(this.lobbyPin);

      return true;
    } catch (error) {
      this.notifyError(error as Error);

      return false;
    }
  }

  private setupWebSocketListeners(): void {
    // Note: In a real implementation, we'd need a way to subscribe to WebSocket messages
    // For now, we'll handle this through the context's lastMessage property
    // This is a simplified approach - in production, you might want a more robust event system
  }

  // Method to handle incoming WebSocket messages
  handleWebSocketMessage(event: ServerEvent): void {
    switch (event.type) {
      case "lobby:game_started":
        this.handleGameStarted(event);
        break;

      case "game:state_update":
        this.handleGameStateUpdate(event);
        break;

      case "game:move_result":
        this.handleMoveResult(event);
        break;

      case "game:round_end":
        this.handleRoundEnd(event);
        break;

      case "game:victory":
        this.handleGameVictory(event);
        break;

      case "error":
        this.handleError(event);
        break;

      default:
        console.log("Unhandled WebSocket event in OnlineGameService:", event);
    }
  }

  private handleGameStarted(event: ServerEvent): void {
    if (event.type === "lobby:game_started" && event.data?.gameState) {
      try {
        // Create game from server state
        // Note: This assumes the server sends a compatible game state
        // In practice, you might need to adapt the server's state format
        const gameState = event.data.gameState;

        // For now, create a simple game - this would need proper server integration
        const players = ["player1", "player2", "player3"]; // This should come from server
        this.game = new Game(players as [string, ...string[]], null);

        console.log("Online game started:", gameState);
        this.notifyGameStateChange();
      } catch (error) {
        this.notifyError(error as Error);
      }
    }
  }

  private handleGameStateUpdate(event: ServerEvent): void {
    if (event.type === "game:state_update" && event.data?.gameState) {
      try {
        // Update game state from server
        // This would need proper implementation based on server's state format
        this.updateGameState();
      } catch (error) {
        this.notifyError(error as Error);
      }
    }
  }

  private handleMoveResult(event: ServerEvent): void {
    if (event.type === "game:move_result") {
      const { success, error } = event.data || {};

      if (success) {
        console.log("Move successful");
        // Game state will be updated via game:state_update event
      } else {
        console.error("Move failed:", error);
        this.notifyError(new Error(error || "Move failed"));
      }
    }
  }

  private handleRoundEnd(event: ServerEvent): void {
    if (event.type === "game:round_end") {
      const { winner, newRound } = event.data || {};
      console.log("Round ended. Winner:", winner, "New round:", newRound);

      if (!newRound) {
        this.notifyGameEnd(winner || null);
      }
    }
  }

  private handleGameVictory(event: ServerEvent): void {
    if (event.type === "game:victory") {
      const { winner } = event.data || {};
      console.log("Game victory:", winner);
      this.notifyGameEnd(winner || null);
    }
  }

  private handleError(event: ServerEvent): void {
    if (event.type === "error") {
      const { message } = event.data || {};
      console.error("Server error:", message);
      this.notifyError(new Error(message || "Server error"));
    }
  }

  destroy(): void {
    // Clean up WebSocket listeners if needed
    super.destroy();
  }
}

import { Game } from "durak-engine";
import { PlayerMove } from "durak-transport";
import { BaseGameService } from "./GameService";
import { range } from "@telegram-apps/telegram-ui/dist/helpers/array";
import { isNil } from "@/shared/utils/react-utils/IsNil";

/**
 * Offline game service for playing against bots
 * Handles local game state and automatic bot moves
 */
export class OfflineGameService extends BaseGameService {
  private botNames: string[] = [];
  private botMoveTimer: NodeJS.Timeout | null = null;
  private readonly BOT_MOVE_DELAY = 1500; // 1.5 seconds delay for better UX

  async initializeGame(players: string[]): Promise<void> {
    try {
      // Separate human players from bots
      this.botNames = players.slice(1); // Rest are bots

      // Create new game with all players
      this.game = new Game(players as [string, ...string[]], null);

      console.log("Offline game initialized with players:", players);
      console.log("Bot names:", this.botNames);

      this.notifyGameStateChange();

      // Start bot move checking
      this.scheduleBotMove();
    } catch (error) {
      this.notifyError(error as Error);
      throw error;
    }
  }

  async makeMove(_: PlayerMove): Promise<boolean> {
    // For offline mode, moves are handled directly through game engine methods
    // This method is more for online compatibility
    return true;
  }

  async addCardToTableTop(playerName: string, card: string): Promise<boolean> {
    if (!this.game) {
      this.notifyError(new Error("Game not initialized"));

      return false;
    }

    try {
      this.game.addCardToTableTop(playerName, card);
      this.updateGameState();
      this.scheduleBotMove();

      return true;
    } catch (error) {
      this.notifyError(error as Error);

      return false;
    }
  }

  async coverCardOnTableTop(card: string, position: number): Promise<boolean> {
    if (!this.game) {
      this.notifyError(new Error("Game not initialized"));

      return false;
    }

    try {
      this.game.coverCardOnTableTop(card, position);
      this.updateGameState();
      this.scheduleBotMove();

      return true;
    } catch (error) {
      this.notifyError(error as Error);

      return false;
    }
  }

  async finalizePlayerTurn(playerName: string): Promise<boolean> {
    if (!this.game) {
      this.notifyError(new Error("Game not initialized"));

      return false;
    }

    try {
      this.game.finalisePlayerTurn(playerName);
      this.updateGameState();
      this.scheduleBotMove();

      return true;
    } catch (error) {
      this.notifyError(error as Error);

      return false;
    }
  }

  async resignPlayer(playerName: string): Promise<boolean> {
    if (!this.game) {
      this.notifyError(new Error("Game not initialized"));

      return false;
    }

    try {
      this.game.resignPlayer(playerName);
      this.updateGameState();

      // Check if game ended
      if (this.game.victory) {
        this.notifyGameEnd(this.getWinner());
      }

      return true;
    } catch (error) {
      this.notifyError(error as Error);

      return false;
    }
  }

  private scheduleBotMove(): void {
    if (this.botMoveTimer) {
      clearTimeout(this.botMoveTimer);
    }

    this.botMoveTimer = setTimeout(() => {
      this.executeBotMoves();
    }, this.BOT_MOVE_DELAY);
  }

  private executeBotMoves(): void {
    if (!this.game) {
      return;
    }

    try {
      const defendingPlayerName = this.game.getDefendingPlayerName();
      const attackingPlayerName = this.game.getAttackingPlayerName();

      // Check if it's a bot's turn
      const isDefendingBot = this.botNames.includes(defendingPlayerName);
      const isAttackingBot = this.botNames.includes(attackingPlayerName);

      if (isDefendingBot || isAttackingBot) {
        console.log("Executing bot moves...");
        this.makeBotMoves();
        this.updateGameState();

        // Check if game ended after bot moves
        if (this.game.victory) {
          this.notifyGameEnd(this.getWinner());
        } else {
          // Schedule next bot move if still bot's turn
          this.scheduleBotMove();
        }
      }
    } catch (error) {
      console.error("Bot move error:", error);
      this.notifyError(error as Error);
    }
  }

  private makeBotMoves(): void {
    if (!this.game) {
      return;
    }

    const bots = this.botNames.map((botName) => this.game!.getPlayer(botName));

    const attackingBots = bots.filter((b) => b.action !== "defend");
    const defendingBot = bots.find((b) => b.action === "defend");

    // Make attacking moves
    attackingBots.forEach((bot) => {
      const botDeck = bot.deck;
      botDeck.forEach((card: string) => {
        try {
          this.game!.addCardToTableTop(bot.name, card);
        } catch (e: unknown) {
          console.log((e as Error).message);
        }
      });
    });

    // Make defending moves
    if (!isNil(defendingBot)) {
      const botDeck = defendingBot.deck;

      range(0, 5).forEach((pos) => {
        botDeck.forEach((card: string) => {
          try {
            this.game!.coverCardOnTableTop(card, pos);
          } catch {
            // Ignore failed moves
          }
        });
      });
    }
  }

  private getWinner(): string | null {
    if (!this.game || !this.game.victory) {
      return null;
    }

    // Find the player who is not out
    for (const [playerName, player] of this.game.players.entries()) {
      if (!player.out) {
        return playerName;
      }
    }

    return null;
  }

  destroy(): void {
    if (this.botMoveTimer) {
      clearTimeout(this.botMoveTimer);
      this.botMoveTimer = null;
    }

    this.botNames = [];
    super.destroy();
  }
}

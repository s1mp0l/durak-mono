import { ReactNode, useEffect, useMemo, useState } from "react";
import { GameContext, IGameContext } from "./GameContext.tsx";
import { GameService } from "../services/GameService";
import { OfflineGameService } from "../services/OfflineGameService";
import { OnlineGameService } from "../services/OnlineGameService";
import { useWebSocketContext } from "@/shared/contexts/WebSocketContext";
import { useTelegramInitUserData } from "@/shared/hooks/useTelegramInitData.ts";

interface GameProviderProps {
  children: ReactNode;
  mode: "offline" | "online";
  lobbyPin?: string;
  players?: string[];
}

export const GameProvider = ({
  children,
  mode,
  lobbyPin,
  players,
}: GameProviderProps) => {
  const [gameService, setGameService] = useState<GameService | null>(null);

  const websocket = useWebSocketContext();
  const { username } = useTelegramInitUserData();

  // Initialize game service based on mode
  useEffect(() => {
    let service: GameService;

    if (mode === "offline") {
      service = new OfflineGameService();
    } else {
      if (!lobbyPin) {
        throw new Error("lobbyPin is required for online mode");
      }
      service = new OnlineGameService(lobbyPin, websocket, username);
    }

    setGameService(service);

    // Initialize the game
    const initPlayers = players || [username, "bot1", "bot2"];
    service.initializeGame(initPlayers).catch((error) => {
      console.error("Failed to initialize game:", error);
    });

    return () => {
      service.destroy();
    };
  }, [mode, lobbyPin, username, players, websocket]);

  // Handle WebSocket messages for online mode
  useEffect(() => {
    if (
      mode === "online" &&
      gameService instanceof OnlineGameService &&
      websocket.lastMessage
    ) {
      gameService.handleWebSocketMessage(websocket.lastMessage);
    }
  }, [mode, gameService, websocket.lastMessage]);

  const contextValue: IGameContext = useMemo(
    () => ({
      gameService,
      lobbyPin,
    }),
    [gameService, lobbyPin],
  );

  return (
    <GameContext.Provider value={contextValue}>{children}</GameContext.Provider>
  );
};

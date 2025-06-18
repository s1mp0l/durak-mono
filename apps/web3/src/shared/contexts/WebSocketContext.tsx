import { createContext, ReactNode, useCallback, useContext } from "react";
import { ClientEvent, PlayerMove, ServerEvent } from "durak-transport";
import { useWebSocket } from "@/shared/hooks/useWebSocket";

interface WebSocketContextType {
  isConnected: boolean;
  isConnecting: boolean;
  connect: () => void;
  disconnect: () => void;
  send: (message: ClientEvent) => void;
  lastMessage: ServerEvent | null;
  // Convenience methods for common operations
  joinLobby: (pin: string, playerName: string, playerId: string) => void;
  leaveLobby: (pin: string) => void;
  sendLobbyMessage: (pin: string, message: string) => void;
  startLobbyGame: (pin: string) => void;
  sendGameMove: (pin: string, move: PlayerMove) => void;
  resignGame: (pin: string) => void;
  passGame: (pin: string) => void;
}

const WebSocketContext = createContext<WebSocketContextType | undefined>(
  undefined,
);

interface WebSocketProviderProps {
  children: ReactNode;
  url?: string;
  autoConnect?: boolean;
  onMessage?: (event: ServerEvent) => void;
}

export const WebSocketProvider = ({
  children,
  url = "ws://localhost:3001/ws",
  autoConnect = false, // Only connect when explicitly requested
  onMessage,
}: WebSocketProviderProps) => {
  const { isConnected, isConnecting, connect, disconnect, send, lastMessage } =
    useWebSocket({
      url,
      autoConnect,
      onMessage,
      onOpen: () => {
        console.log("WebSocket connection established");
      },
      onError: (error) => {
        console.error("WebSocket connection error:", error);
      },
      onClose: (event) => {
        console.log("WebSocket connection closed:", event);
      },
    });

  // Convenience methods for lobby operations
  const joinLobby = useCallback(
    (pin: string, playerName: string) => {
      send({
        type: "lobby:join",
        data: { pin, playerName },
      });
    },
    [send],
  );

  const leaveLobby = useCallback(
    (pin: string) => {
      send({
        type: "lobby:leave",
        data: { pin },
      });
    },
    [send],
  );

  const sendLobbyMessage = useCallback(
    (pin: string, message: string) => {
      send({
        type: "lobby:message",
        data: { pin, message },
      });
    },
    [send],
  );

  const startLobbyGame = useCallback(
    (pin: string) => {
      send({
        type: "lobby:start",
        data: { pin },
      });
    },
    [send],
  );

  // Convenience methods for game operations
  const sendGameMove = useCallback(
    (pin: string, move: PlayerMove) => {
      send({
        type: "game:move",
        data: { pin, move },
      });
    },
    [send],
  );

  const resignGame = useCallback(
    (pin: string) => {
      send({
        type: "game:resign",
        data: { pin },
      });
    },
    [send],
  );

  const passGame = useCallback(
    (pin: string) => {
      send({
        type: "game:pass",
        data: { pin },
      });
    },
    [send],
  );

  const contextValue: WebSocketContextType = {
    isConnected,
    isConnecting,
    connect,
    disconnect,
    send,
    lastMessage,
    joinLobby,
    leaveLobby,
    sendLobbyMessage,
    startLobbyGame,
    sendGameMove,
    resignGame,
    passGame,
  };

  return (
    <WebSocketContext.Provider value={contextValue}>
      {children}
    </WebSocketContext.Provider>
  );
};

export const useWebSocketContext = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error(
      "useWebSocketContext must be used within a WebSocketProvider",
    );
  }

  return context;
};

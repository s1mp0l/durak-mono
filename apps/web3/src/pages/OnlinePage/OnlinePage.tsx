import { memo, useCallback, useEffect, useState } from "react";
import { Button, List, Text } from "@telegram-apps/telegram-ui";
import { useNavigate } from "react-router-dom";
import { CreateLobbyModal } from "@/modules/lobby/components/CreateLobbyModal/CreateLobbyModal";
import { LobbyList } from "@/modules/lobby/components/LobbyList/LobbyList";
import { useLobbyClient } from "@/modules/lobby/hooks/useLobbyClient";
import { useWebSocketContext } from "@/shared/contexts/WebSocketContext";
import { useWebSocketConnection } from "@/shared/hooks/useWebSocketConnection";
import { useTelegramInitUserData } from "@/shared/hooks/useTelegramInitData.ts";
import { ServerEvent } from "durak-transport";

const OnlinePage = memo(() => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const lobbyClient = useLobbyClient();
  const { lastMessage, joinLobby } = useWebSocketContext();
  const { isConnected } = useWebSocketConnection();

  const { id, username } = useTelegramInitUserData();

  const handleWebSocketMessage = useCallback((event: ServerEvent) => {
    switch (event.type) {
      case "lobby:joined":
        console.log("Successfully joined lobby:", event.data);
        break;
      case "lobby:game_started":
        console.log("Game started in lobby:", event.data);
        // Navigate to game page
        break;
      case "error":
        console.error("WebSocket error:", event.data);
        setError(event.data?.message || "Connection error");
        break;
      default:
        console.log("Unhandled WebSocket message:", event);
    }
  }, []);

  // Handle WebSocket messages
  useEffect(() => {
    if (lastMessage) {
      handleWebSocketMessage(lastMessage);
    }
  }, [lastMessage, handleWebSocketMessage]);

  const handleCreateLobby = () => {
    setIsCreateModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsCreateModalOpen(false);
  };

  const handleLobbyCreated = (pin: string) => {
    navigate(`/game/${pin}`);
  };

  const handleJoinLobby = useCallback(
    async (pin: string) => {
      try {
        setIsJoining(true);
        setError(null);

        if (isConnected) {
          // Use WebSocket to join lobby
          joinLobby(pin, username, id);
          // Navigate immediately - we'll handle the response via WebSocket
          navigate(`/game/${pin}`);
        } else {
          // Fallback to HTTP API
          await lobbyClient.joinLobby(pin, {
            playerName: username,
            playerId: id,
          });
          navigate(`/game/${pin}`);
        }
      } catch (err) {
        console.error("Failed to join lobby:", err);
        setError((err as Error).message || "Failed to join lobby");
      } finally {
        setIsJoining(false);
      }
    },
    [joinLobby, lobbyClient, navigate, username, id, isConnected],
  );

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div
        style={
          {
            padding: "16px",
            height: "74px",
            display: "flex",
            alignItems: "center",
          }
        }
      >
        <Text weight={"1"} style={{ fontSize: "24px" }}>
          {"Lobbies"}
        </Text>
      </div>

      <div style={{ padding: "0 16px", marginBottom: "16px" }}>
        <Button
          mode={"filled"}
          size={"l"}
          stretched
          onClick={handleCreateLobby}
          disabled={isJoining}
        >
          {"Create New Lobby"}
        </Button>
      </div>

      {
        error && (
          <div style={{ padding: "0 16px", marginBottom: "16px", color: "red" }}>
            {error}
          </div>
        )
      }

      <List>
        <LobbyList onJoinLobby={handleJoinLobby} isLoading={isJoining} />
      </List>

      <CreateLobbyModal
        isOpen={isCreateModalOpen}
        onClose={handleCloseModal}
        onSuccess={handleLobbyCreated}
      />
    </div>
  );
});

OnlinePage.displayName = "OnlinePage";

export { OnlinePage };

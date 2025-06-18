import { useEffect } from "react";
import { useWebSocketContext } from "@/shared/contexts/WebSocketContext";

/**
 * Hook to manage WebSocket connection for specific pages
 * Connects when component mounts and optionally disconnects when unmounts
 */
export const useWebSocketConnection = (options?: {
  disconnectOnUnmount?: boolean;
}) => {
  const { connect, disconnect, isConnected, isConnecting } = useWebSocketContext();
  const { disconnectOnUnmount = false } = options || {};

  useEffect(() => {
    // Connect if not already connected or connecting
    if (!isConnected && !isConnecting) {
      console.log("Connecting to WebSocket...");
      connect();
    }

    return () => {
      if (disconnectOnUnmount) {
        console.log("Disconnecting from WebSocket...");
        disconnect();
      }
    };
  }, []); // Only run once on mount/unmount

  return { isConnected, isConnecting };
};

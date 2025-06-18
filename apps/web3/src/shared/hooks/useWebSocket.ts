import { useCallback, useEffect, useRef, useState } from "react";
import { ClientEvent, ServerEvent } from "durak-transport";

interface UseWebSocketOptions {
  url: string;
  autoConnect?: boolean;
  onOpen?: () => void;
  onMessage?: (event: ServerEvent) => void;
  onError?: (error: Event) => void;
  onClose?: (event: CloseEvent) => void;
}

interface UseWebSocketReturn {
  isConnected: boolean;
  isConnecting: boolean;
  connect: () => void;
  disconnect: () => void;
  send: (message: ClientEvent) => void;
  lastMessage: ServerEvent | null;
}

/**
 * Unified WebSocket hook for lobby and game communication
 * Handles connection state and message passing
 */
export const useWebSocket = ({
  url,
  autoConnect = false,
  onOpen,
  onMessage,
  onError,
  onClose,
}: UseWebSocketOptions): UseWebSocketReturn => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [lastMessage, setLastMessage] = useState<ServerEvent | null>(null);
  const socketRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const callbacksRef = useRef({ onOpen, onMessage, onError, onClose });

  // Update callbacks ref when they change
  useEffect(() => {
    callbacksRef.current = { onOpen, onMessage, onError, onClose };
  }, [onOpen, onMessage, onError, onClose]);

  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    if (socketRef.current) {
      // Remove event listeners to prevent callbacks during cleanup
      socketRef.current.onopen = null;
      socketRef.current.onmessage = null;
      socketRef.current.onerror = null;
      socketRef.current.onclose = null;

      if (socketRef.current.readyState === WebSocket.OPEN) {
        socketRef.current.close(1000, "Client disconnect");
      }
      socketRef.current = null;
    }

    setIsConnected(false);
    setIsConnecting(false);
  }, []);

  const connect = useCallback(() => {
    // Prevent multiple simultaneous connections
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      console.log("WebSocket already connected");

      return;
    }

    if (isConnecting) {
      console.log("WebSocket connection already in progress");

      return;
    }

    // Clean up any existing connection first
    if (socketRef.current) {
      disconnect();
    }

    setIsConnecting(true);

    try {
      console.log("Creating WebSocket connection to:", url);
      const socket = new WebSocket(url);

      socket.onopen = () => {
        console.log("WebSocket connected to:", url);
        setIsConnected(true);
        setIsConnecting(false);
        callbacksRef.current.onOpen?.();
      };

      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data) as ServerEvent;
          console.log("WebSocket received:", data);
          setLastMessage(data);
          callbacksRef.current.onMessage?.(data);
        } catch (error) {
          console.error("Failed to parse WebSocket message:", error);
        }
      };

      socket.onerror = (error) => {
        console.error("WebSocket error:", error);
        setIsConnecting(false);
        callbacksRef.current.onError?.(error);
      };

      socket.onclose = (event) => {
        console.log("WebSocket closed:", event.code, event.reason);
        setIsConnected(false);
        setIsConnecting(false);
        socketRef.current = null;
        callbacksRef.current.onClose?.(event);

        // Auto-reconnect after 3 seconds if not a clean close and we're not manually disconnecting
        if (event.code !== 1000 && event.code !== 1001) {
          console.log("Scheduling reconnect in 3 seconds...");
          reconnectTimeoutRef.current = setTimeout(() => {
            console.log("Attempting to reconnect...");
            connect();
          }, 3000);
        }
      };

      socketRef.current = socket;
    } catch (error) {
      console.error("Failed to create WebSocket connection:", error);
      setIsConnecting(false);
    }
  }, [url, disconnect, isConnecting]);

  const send = useCallback((message: ClientEvent) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      const messageWithTimestamp = {
        ...message,
        timestamp: Date.now(),
      };
      console.log("WebSocket sending:", messageWithTimestamp);
      socketRef.current.send(JSON.stringify(messageWithTimestamp));
    } else {
      console.warn("Cannot send message, WebSocket is not connected");
    }
  }, []);

  // Auto-connect effect - only depends on autoConnect and url
  useEffect(() => {
    if (autoConnect) {
      connect();
    }

    return () => {
      disconnect();
    };
  }, [autoConnect, url]); // Removed connect and disconnect from deps to prevent loops

  return {
    isConnected,
    isConnecting,
    connect,
    disconnect,
    send,
    lastMessage,
  };
};

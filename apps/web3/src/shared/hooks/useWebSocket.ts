import { useEffect, useRef, useState, useCallback } from 'react';
import { ServerEvent, ClientEvent } from 'durak-transport';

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

  const connect = useCallback(() => {
    if (socketRef.current?.readyState === WebSocket.OPEN || isConnecting) {
      return;
    }

    setIsConnecting(true);
    
    try {
      const socket = new WebSocket(url);
      
      socket.onopen = () => {
        console.log('WebSocket connected to:', url);
        setIsConnected(true);
        setIsConnecting(false);
        onOpen?.();
      };
      
      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data) as ServerEvent;
          console.log('WebSocket received:', data);
          setLastMessage(data);
          onMessage?.(data);
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };
      
      socket.onerror = (error) => {
        console.error('WebSocket error:', error);
        setIsConnecting(false);
        onError?.(error);
      };
      
      socket.onclose = (event) => {
        console.log('WebSocket closed:', event.code, event.reason);
        setIsConnected(false);
        setIsConnecting(false);
        socketRef.current = null;
        onClose?.(event);
        
        // Auto-reconnect after 3 seconds if not a clean close
        if (event.code !== 1000) {
          reconnectTimeoutRef.current = setTimeout(() => {
            console.log('Attempting to reconnect...');
            connect();
          }, 3000);
        }
      };
      
      socketRef.current = socket;
    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      setIsConnecting(false);
    }
  }, [url, onOpen, onMessage, onError, onClose, isConnecting]);

  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
    
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.close(1000, 'Client disconnect');
    }
    socketRef.current = null;
    setIsConnected(false);
    setIsConnecting(false);
  }, []);

  const send = useCallback((message: ClientEvent) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      const messageWithTimestamp = {
        ...message,
        timestamp: Date.now()
      };
      console.log('WebSocket sending:', messageWithTimestamp);
      socketRef.current.send(JSON.stringify(messageWithTimestamp));
    } else {
      console.warn('Cannot send message, WebSocket is not connected');
    }
  }, []);

  useEffect(() => {
    if (autoConnect) {
      connect();
    }

    return () => {
      disconnect();
    };
  }, [autoConnect, connect, disconnect]);

  return {
    isConnected,
    isConnecting,
    connect,
    disconnect,
    send,
    lastMessage
  };
}; 
import { useEffect, useRef, useState, useCallback } from 'react';
import { WebSocketMessage, ServerEvent } from 'durak-transport';

interface UseGameSocketOptions {
  url: string;
  autoConnect?: boolean;
  onOpen?: () => void;
  onMessage?: (event: ServerEvent) => void;
  onError?: (error: Event) => void;
  onClose?: (event: CloseEvent) => void;
}

interface UseGameSocketReturn {
  isConnected: boolean;
  isConnecting: boolean;
  connect: () => void;
  disconnect: () => void;
  send: (message: any) => void;
}

export const useGameSocket = ({
  url,
  autoConnect = false,
  onOpen,
  onMessage,
  onError,
  onClose,
}: UseGameSocketOptions): UseGameSocketReturn => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const socketRef = useRef<WebSocket | null>(null);

  const connect = useCallback(() => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      return;
    }

    setIsConnecting(true);
    
    const socket = new WebSocket(url);
    
    socket.onopen = () => {
      setIsConnected(true);
      setIsConnecting(false);
      onOpen?.();
    };
    
    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data) as WebSocketMessage;
        onMessage?.(data as ServerEvent);
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error);
      }
    };
    
    socket.onerror = (error) => {
      console.error('WebSocket error:', error);
      onError?.(error);
    };
    
    socket.onclose = (event) => {
      setIsConnected(false);
      setIsConnecting(false);
      onClose?.(event);
    };
    
    socketRef.current = socket;
  }, [url, onOpen, onMessage, onError, onClose]);

  const disconnect = useCallback(() => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.close();
      socketRef.current = null;
    }
  }, []);

  const send = useCallback((message: any) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({
        ...message,
        timestamp: Date.now()
      }));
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
    send
  };
}; 
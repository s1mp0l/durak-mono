import { createContext, useContext, ReactNode, useState } from 'react';
import { ServerEvent } from 'durak-transport';
import { useGameSocket } from '@/modules/lobby/hooks/useGameSocket';
import {usePersistCallback} from "@/shared/utils/react-utils/usePersistCallback.ts";

interface GameContextProps {
  pin: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  connect: (pin: string) => void;
  disconnect: () => void;
  lastEvent: ServerEvent | null;
}

const GameContext = createContext<GameContextProps | undefined>(undefined);

interface GameProviderProps {
  children: ReactNode;
}

export const GameProvider = ({ children }: GameProviderProps) => {
  const [pin, setPin] = useState<string | null>(null);
  const [lastEvent, setLastEvent] = useState<ServerEvent | null>(null);

  const handleMessage = usePersistCallback((event: ServerEvent) => {
    setLastEvent(event);
  });

  const { isConnected, isConnecting, connect: connectSocket, disconnect } = useGameSocket({
    url: 'ws://localhost:3001/ws',
    onMessage: handleMessage
  });

  const connect = (lobbyPin: string) => {
    setPin(lobbyPin);
    connectSocket();
  };

  return (
    <GameContext.Provider
      value={{
        pin,
        isConnected,
        isConnecting,
        connect,
        disconnect,
        lastEvent
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}; 
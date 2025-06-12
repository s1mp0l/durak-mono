import { useState, memo, useCallback } from 'react';
import { Button, Text, List } from '@telegram-apps/telegram-ui';
import { useNavigate } from 'react-router-dom';
import { CreateLobbyModal } from '@/modules/lobby/components/CreateLobbyModal/CreateLobbyModal';
import { LobbyList } from '@/modules/lobby/components/LobbyList/LobbyList';
import { useLobbyClient } from '@/modules/lobby/hooks/useLobbyClient';
import {useTelegramInitUserData} from "@/shared/hooks/useTelegramInitData.ts";

const OnlinePage = memo(() => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const lobbyClient = useLobbyClient();

  const {
    id,
    username
  } = useTelegramInitUserData();

  const handleCreateLobby = () => {
    setIsCreateModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsCreateModalOpen(false);
  };

  const handleLobbyCreated = (pin: string) => {
    navigate(`/game/${pin}`);
  };

  const handleJoinLobby = useCallback(async (pin: string) => {
    try {
      setIsJoining(true);
      setError(null);
      
      await lobbyClient.joinLobby(pin, { playerName: username, playerId: id });
      
      navigate(`/game/${pin}`);
    } catch (err: any) {
      console.error('Failed to join lobby:', err);
      setError(err.message || 'Failed to join lobby');
    } finally {
      setIsJoining(false);
    }
  }, [lobbyClient, navigate]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px', height: '74px', display: 'flex', alignItems: 'center' }}>
        <Text weight="1" style={{ fontSize: '24px' }}>
          Lobbies
        </Text>
      </div>

      <div style={{ padding: '0 16px', marginBottom: '16px' }}>
        <Button
          mode="filled"
          size="l"
          stretched
          onClick={handleCreateLobby}
          disabled={isJoining}
        >
          Create New Lobby
        </Button>
      </div>

      {error && (
        <div style={{ padding: '0 16px', marginBottom: '16px', color: 'red' }}>
          {error}
        </div>
      )}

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

OnlinePage.displayName = 'OnlinePage';

export { OnlinePage }; 
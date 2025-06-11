import { useState, memo } from 'react';
import { Button, Text, List } from '@telegram-apps/telegram-ui';
import { CreateLobbyModal } from '@/modules/lobby/components/CreateLobbyModal/CreateLobbyModal';
import { LobbyList } from '@/modules/lobby/components/LobbyList/LobbyList';

const OnlinePage = memo(() => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleCreateLobby = () => {
    setIsCreateModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsCreateModalOpen(false);
  };

  const handleLobbyCreated = (pin: string) => {
    // TODO: Navigate to lobby page or show success message
    console.log('Lobby created with PIN:', pin);
  };

  const handleJoinLobby = (pin: string) => {
    // TODO: Navigate to lobby page or show join modal
    console.log('Joining lobby with PIN:', pin);
  };

  return (
    <>
      <div style={{ padding: '16px', textAlign: 'center', marginBottom: '16px' }}>
        <Text weight="1" style={{ fontSize: '24px', marginBottom: '8px' }}>
          Online Game
        </Text>
        <Text style={{ color: 'var(--tg-theme-hint-color)' }}>
          Create or join a lobby to play with friends
        </Text>
      </div>

      <div style={{ padding: '0 16px', marginBottom: '16px' }}>
        <Button
          mode="filled"
          size="l"
          stretched
          onClick={handleCreateLobby}
        >
          Create New Lobby
        </Button>
      </div>

      <List>
        <LobbyList onJoinLobby={handleJoinLobby} />
      </List>

      <CreateLobbyModal
        isOpen={isCreateModalOpen}
        onClose={handleCloseModal}
        onSuccess={handleLobbyCreated}
      />
    </>
  );
});

OnlinePage.displayName = 'OnlinePage';

export { OnlinePage }; 
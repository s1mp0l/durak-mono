import { Text, Button, Section } from '@telegram-apps/telegram-ui';
import { useLobbies } from '../../hooks/useLobbies';
import { LobbyCard } from '../LobbyCard/LobbyCard';

interface LobbyListProps {
  onJoinLobby: (pin: string) => void;
}

export const LobbyList = ({ onJoinLobby }: LobbyListProps) => {
  const { lobbies, loading, error, refreshLobbies } = useLobbies();

  if (loading && lobbies.length === 0) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
        <Text>Loading...</Text>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <Text style={{ color: 'var(--tg-theme-destructive-text-color)', marginBottom: '16px' }}>
          {error}
        </Text>
        <Button mode="outline" onClick={refreshLobbies}>
          Try Again
        </Button>
      </div>
    );
  }

  if (lobbies.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <Text weight="2" style={{ marginBottom: '8px' }}>No Lobbies Found</Text>
        <Text style={{ color: 'var(--tg-theme-hint-color)', marginBottom: '16px' }}>
          Be the first to create a lobby!
        </Text>
        <Button mode="filled" onClick={refreshLobbies}>
          Refresh
        </Button>
      </div>
    );
  }

  return (
    <Section
      header={
        <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '8px 24px',
          borderBottom: '2px solid var(--tgui--outline)'
        }}>
          <Text weight="2">Available Lobbies ({lobbies.length})</Text>
          <Button
            mode="outline"
            size="s"
            onClick={refreshLobbies}
            loading={loading}
          >
            Refresh
          </Button>
        </div>
      }
    >
      {lobbies.map((lobby) => (
        <LobbyCard
          key={lobby.id}
          lobby={lobby}
          onJoin={onJoinLobby}
        />
      ))}
    </Section>
  );
}; 
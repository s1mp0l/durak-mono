import { Cell, Text, Button } from '@telegram-apps/telegram-ui';
import { Lobby } from 'durak-transport';

interface LobbyCardProps {
  lobby: Lobby;
  onJoin: (pin: string) => void;
  disabled?: boolean;
}

export const LobbyCard = ({ lobby, onJoin, disabled = false }: LobbyCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting':
        return 'green';
      case 'playing':
        return 'blue';
      case 'finished':
        return 'gray';
      default:
        return 'gray';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'waiting':
        return 'Waiting';
      case 'playing':
        return 'Playing';
      case 'finished':
        return 'Finished';
      default:
        return status;
    }
  };

  const currentPlayers = lobby.players.length;
  const canJoin = lobby.status === 'waiting' && currentPlayers < lobby.maxPlayers;

  return (
    <Cell
      style={{ marginBottom: '8px' }}
      subtitle={
        <div>
          <Text style={{ fontSize: '12px', color: 'var(--tg-theme-hint-color)' }}>
            PIN: {lobby.pin} • Players: {currentPlayers}/{lobby.maxPlayers}
          </Text>
        </div>
      }
      after={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Text 
            style={{ 
              fontSize: '12px', 
              padding: '2px 8px', 
              borderRadius: '12px',
              backgroundColor: getStatusColor(lobby.status) === 'green' ? '#4CAF50' : 
                              getStatusColor(lobby.status) === 'blue' ? '#2196F3' : '#9E9E9E',
              color: 'white'
            }}
          >
            {getStatusText(lobby.status)}
          </Text>
          <Button
            mode={canJoin ? 'filled' : 'outline'}
            size="s"
            disabled={!canJoin || disabled}
            onClick={() => onJoin(lobby.pin)}
          >
            {canJoin ? 'Join' : 'Full'}
          </Button>
        </div>
      }
    >
      <Text weight="2" style={{ fontSize: '16px' }}>
        Lobby {lobby.pin}
      </Text>
    </Cell>
  );
}; 
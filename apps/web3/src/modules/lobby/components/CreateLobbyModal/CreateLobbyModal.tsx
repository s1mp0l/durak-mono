import {ChangeEvent, FormEvent, useState} from 'react';
import { 
  Button,
  Text,
  FixedLayout, 
} from '@telegram-apps/telegram-ui';
import { useCreateLobby } from '@/modules/lobby';
import { Input } from '@/shared/components/Input/Input';

interface CreateLobbyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (pin: string) => void;
}

export const CreateLobbyModal = ({ isOpen, onClose, onSuccess }: CreateLobbyModalProps) => {
  const [name, setName] = useState('');
  const [maxPlayers, setMaxPlayers] = useState(4);
  
  const { createLobby, loading, error } = useCreateLobby();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    const response = await createLobby({ name, maxPlayers });
    if (response?.success && response.data) {
      onSuccess(response.data.pin);
      onClose();
      // Reset form
      setName('');
      setMaxPlayers(4);
    }
  };

  const handleClose = () => {
    onClose();
    setName('');
    setMaxPlayers(4);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) =>
    setName(e.target.value)

  if (!isOpen) return null;

  return (
    <FixedLayout vertical="top" style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      right: 0, 
      bottom: 0, 
      backgroundColor: 'var(--tg-theme-bg-color)', 
      zIndex: 1000,
      padding: '16px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <Text weight="1" style={{ fontSize: '20px' }}>Create Lobby</Text>
        <Button mode="outline" onClick={handleClose}>✕</Button>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ width: '100%' }}>
          <Text weight="2" style={{ marginBottom: '8px', display: 'block' }}>
            Lobby Name
          </Text>
          <Input
            placeholder="Enter lobby name"
            value={name}
            onChange={handleInputChange}
            required
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ width: '100%', marginTop: '16px' }}>
          <Text weight="2" style={{ marginBottom: '8px', display: 'block' }}>
            Max Players: {maxPlayers}
          </Text>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[2, 3, 4, 5, 6].map(num => (
              <Button
                key={num}
                type="button"
                mode={maxPlayers === num ? 'filled' : 'outline'}
                size="s"
                onClick={() => setMaxPlayers(num)}
              >
                {num}
              </Button>
            ))}
          </div>
        </div>

        {error && (
          <div style={{ margin: '16px 0' }}>
            <Text style={{ color: 'var(--tg-theme-destructive-text-color)' }}>
              {error}
            </Text>
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
          <Button
            type="button"
            mode="outline"
            size="l"
            stretched
            onClick={handleClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            mode="filled"
            size="l"
            stretched
            loading={loading}
          >
            Create Lobby
          </Button>
        </div>
      </form>
    </FixedLayout>
  );
}; 
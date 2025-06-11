import { useState } from 'react';
import { 
  Button,
  Input,
  Text,
  Section,
  Cell,
  FixedLayout
} from '@telegram-apps/telegram-ui';
import { useCreateLobby } from '../../hooks/useCreateLobby';
import { CreateLobbyFormData } from '../../types';

interface CreateLobbyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (pin: string) => void;
}

export const CreateLobbyModal = ({ isOpen, onClose, onSuccess }: CreateLobbyModalProps) => {
  const [formData, setFormData] = useState<CreateLobbyFormData>({
    name: '',
    maxPlayers: 4
  });
  
  const { createLobby, loading, error } = useCreateLobby();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const response = await createLobby(formData);
    if (response?.success && response.data) {
      onSuccess(response.data.pin);
      onClose();
      // Reset form
      setFormData({ name: '', maxPlayers: 4 });
    }
  };

  const handleClose = () => {
    onClose();
    // Reset form
    setFormData({ name: '', maxPlayers: 4 });
  };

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
        <Button mode="plain" onClick={handleClose}>✕</Button>
      </div>

      <form onSubmit={handleSubmit}>
        <Section>
          <Cell>
            <div style={{ width: '100%' }}>
              <Text weight="2" style={{ marginBottom: '8px', display: 'block' }}>
                Lobby Name
              </Text>
              <Input
                placeholder="Enter lobby name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                required
                style={{ width: '100%' }}
              />
            </div>
          </Cell>

          <Cell>
            <div style={{ width: '100%' }}>
              <Text weight="2" style={{ marginBottom: '8px', display: 'block' }}>
                Max Players: {formData.maxPlayers}
              </Text>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {[2, 3, 4, 5, 6].map(num => (
                  <Button
                    key={num}
                    type="button"
                    mode={formData.maxPlayers === num ? 'filled' : 'outline'}
                    size="s"
                    onClick={() => setFormData(prev => ({ ...prev, maxPlayers: num }))}
                  >
                    {num}
                  </Button>
                ))}
              </div>
            </div>
          </Cell>
        </Section>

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
import { useState, useCallback } from 'react';
import { useLobbyClient } from './useLobbyClient';
import { CreateLobbyFormData } from '../types';
import { CreateLobbyRequest, CreateLobbyResponse } from 'durak-transport';

export const useCreateLobby = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const client = useLobbyClient();

  const createLobby = useCallback(async (formData: CreateLobbyFormData): Promise<CreateLobbyResponse | null> => {
    try {
      setLoading(true);
      setError(null);
      
      const request: CreateLobbyRequest = {
        maxPlayers: formData.maxPlayers
      };
      
      const response = await client.createLobby(request);
      return response;
    } catch (err: any) {
      setError(err.message || 'Failed to create lobby');
      return null;
    } finally {
      setLoading(false);
    }
  }, [client]);

  return {
    createLobby,
    loading,
    error
  };
}; 
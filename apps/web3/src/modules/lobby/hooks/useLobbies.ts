import { useState, useEffect, useCallback } from 'react';
import { useLobbyClient } from './useLobbyClient';
import { Lobby, GetLobbiesResponse } from 'durak-transport';

export const useLobbies = () => {
  const [lobbies, setLobbies] = useState<Lobby[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const client = useLobbyClient();

  const fetchLobbies = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response: GetLobbiesResponse = await client.getLobbies();
      
      // Use lobbies directly from API response
      const apiLobbies = response.data || [];
      setLobbies(apiLobbies);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch lobbies');
    } finally {
      setLoading(false);
    }
  }, [client]);

  const refreshLobbies = useCallback(() => {
    fetchLobbies();
  }, [fetchLobbies]);

  useEffect(() => {
    fetchLobbies();
  }, [fetchLobbies]);

  return {
    lobbies,
    loading,
    error,
    refreshLobbies
  };
}; 
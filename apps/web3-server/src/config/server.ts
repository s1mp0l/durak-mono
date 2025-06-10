import dotenv from 'dotenv';

dotenv.config();

export const serverConfig = {
  port: parseInt(process.env.PORT || '3001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  allowedOrigins: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:5173', 'http://localhost:5174'],
  maxPlayersPerLobby: parseInt(process.env.MAX_PLAYERS_PER_LOBBY || '8', 10),
  lobbyTimeoutMinutes: parseInt(process.env.LOBBY_TIMEOUT_MINUTES || '30', 10),
};

export const isDevelopment = serverConfig.nodeEnv === 'development';
export const isProduction = serverConfig.nodeEnv === 'production'; 
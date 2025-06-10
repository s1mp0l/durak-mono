import { customAlphabet } from 'nanoid';

// PIN code generator for lobby (6 digits)
const generatePin = customAlphabet('0123456789', 6);

export function createLobbyPin(): string {
  return generatePin();
}

// Player ID generator
const generateId = customAlphabet('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', 12);

export function createPlayerId(): string {
  return generateId();
}

// Validate PIN code
export function isValidPin(pin: string): boolean {
  return /^\d{6}$/.test(pin);
}

// Validate player name
export function isValidPlayerName(name: string): boolean {
  return typeof name === 'string' && name.trim().length >= 2 && name.trim().length <= 20;
}

// Safe JSON parsing
export function safeJsonParse<T>(json: string): T | null {
  try {
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}

// Create WebSocket message
export function createWebSocketMessage<T>(type: string, data: T) {
  return {
    type,
    data,
    timestamp: Date.now(),
  };
}

// Delay (for testing)
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
} 
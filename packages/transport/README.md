# Durak Transport

Shared types and client library for Durak game communication between frontend and backend.

## 📦 Installation

```bash
yarn add durak-transport
```

## 🚀 Usage

### Types

Import shared types for type-safe communication:

```typescript
import { ClientEvent, GameSettings, GameStatus, Lobby, LobbyPlayer, ServerEvent } from "durak-transport";
```

## 📡 API Types

### Lobby API

- `CreateLobbyRequest` - Request to create a new lobby
- `JoinLobbyRequest` - Request to join a lobby
- `LeaveLobbyRequest` - Request to leave a lobby
- `UpdateLobbyStatusRequest` - Request to update lobby status

### Response Types

- `ApiResponse<T>` - Generic API response wrapper
- `CreateLobbyResponse` - Response from creating a lobby
- `GetLobbiesResponse` - Response with list of lobbies
- `GetLobbyResponse` - Response with lobby details

## 🎮 Game Types

### Core Types

- `Card` - Playing card representation
- `GameStatus` - Lobby/game status enum
- `PlayerRole` - Player role in game
- `GameSettings` - Game configuration options

### Lobby Types

- `Lobby` - Complete lobby information
- `LobbyPlayer` - Player in a lobby
- `Message` - Chat message in lobby

### Game State

- `GameState` - Complete game state
- `PlayerGameState` - Player-specific game view
- `Player` - Full player state
- `OpaquePlayer` - Limited player info for other players

## 🔌 WebSocket Events

### Client → Server

- `LobbyJoinEvent` - Join a lobby
- `LobbyLeaveEvent` - Leave a lobby
- `LobbyMessageEvent` - Send chat message
- `LobbyStartEvent` - Start the game
- `GameMoveEvent` - Make a game move
- `GameResignEvent` - Resign from game
- `GamePassEvent` - Pass turn

### Server → Client

- `LobbyJoinedEvent` - Successfully joined lobby
- `LobbyPlayerJoinedEvent` - Another player joined
- `LobbyPlayerLeftEvent` - Player left lobby
- `LobbyMessageReceivedEvent` - Chat message received
- `LobbyGameStartedEvent` - Game started
- `GameStateUpdateEvent` - Game state changed
- `GameMoveResultEvent` - Move result
- `GameRoundEndEvent` - Round ended
- `GameVictoryEvent` - Game finished
- `ErrorEvent` - Error occurred
- `ConnectionCloseEvent` - Connection closed

## 🛠️ Development

```bash
# Build the package
yarn build

# Clean build artifacts
yarn clean

# Type check
yarn lint

# Format code
yarn fmt
```

## 📄 License

MIT

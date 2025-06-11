import {
  CreateLobbyRequest,
  CreateLobbyResponse,
  GetLobbiesResponse,
  GetLobbyResponse,
  JoinLobbyRequest,
  JoinLobbyResponse,
  LeaveLobbyRequest,
  LeaveLobbyResponse,
  UpdateLobbyStatusRequest,
  UpdateLobbyStatusResponse,
  ApiError
} from 'durak-transport';

export class LobbyClient {
  private baseUrl: string;

  constructor(baseUrl: string = 'http://localhost:3001/api') {
    this.baseUrl = baseUrl;
  }

  /**
   * Create a new lobby
   */
  async createLobby(request: CreateLobbyRequest = {}): Promise<CreateLobbyResponse> {
    const response = await this.fetch('/lobbies', {
      method: 'POST',
      body: JSON.stringify(request)
    });
    return response.json();
  }

  /**
   * Get all active lobbies
   */
  async getLobbies(): Promise<GetLobbiesResponse> {
    const response = await this.fetch('/lobbies');
    return response.json();
  }

  /**
   * Get lobby by PIN
   */
  async getLobby(pin: string): Promise<GetLobbyResponse> {
    const response = await this.fetch(`/lobbies/${pin}`);
    return response.json();
  }

  /**
   * Join lobby
   */
  async joinLobby(pin: string, request: JoinLobbyRequest): Promise<JoinLobbyResponse> {
    const response = await this.fetch(`/lobbies/${pin}/join`, {
      method: 'POST',
      body: JSON.stringify(request)
    });
    return response.json();
  }

  /**
   * Leave lobby
   */
  async leaveLobby(pin: string, request: LeaveLobbyRequest): Promise<LeaveLobbyResponse> {
    const response = await this.fetch(`/lobbies/${pin}/leave`, {
      method: 'POST',
      body: JSON.stringify(request)
    });
    return response.json();
  }

  /**
   * Update lobby status
   */
  async updateLobbyStatus(pin: string, request: UpdateLobbyStatusRequest): Promise<UpdateLobbyStatusResponse> {
    const response = await this.fetch(`/lobbies/${pin}/status`, {
      method: 'PUT',
      body: JSON.stringify(request)
    });
    return response.json();
  }

  /**
   * Internal fetch wrapper with error handling
   */
  private async fetch(endpoint: string, options: RequestInit = {}): Promise<Response> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    };

    const response = await fetch(url, { ...defaultOptions, ...options });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const error: ApiError = {
        code: response.status.toString(),
        message: errorData.error || response.statusText,
        details: errorData
      };
      throw error;
    }

    return response;
  }
} 
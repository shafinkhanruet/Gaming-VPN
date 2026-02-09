export interface Server {
  id: string;
  country: string;
  flag: string;
  ping: number;
  isPremium: boolean;
  region: string;
}

export enum ConnectionStatus {
  DISCONNECTED = 'DISCONNECTED',
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
}

export interface UserStats {
  downloadSpeed: number; // Mbps
  uploadSpeed: number; // Mbps
  duration: number; // seconds
}

export type Tab = 'home' | 'servers' | 'premium' | 'settings';

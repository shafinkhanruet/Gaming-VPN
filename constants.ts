import { Server } from './types';

export const SERVERS: Server[] = [
  { id: 'sg-1', country: 'Singapore', flag: '🇸🇬', ping: 24, isPremium: false, region: 'Asia' },
  { id: 'in-1', country: 'India (Mumbai)', flag: '🇮🇳', ping: 12, isPremium: true, region: 'Asia' },
  { id: 'us-1', country: 'United States', flag: '🇺🇸', ping: 180, isPremium: false, region: 'NA' },
  { id: 'de-1', country: 'Germany', flag: '🇩🇪', ping: 145, isPremium: false, region: 'EU' },
  { id: 'jp-1', country: 'Japan', flag: '🇯🇵', ping: 85, isPremium: true, region: 'Asia' },
  { id: 'br-1', country: 'Brazil', flag: '🇧🇷', ping: 220, isPremium: true, region: 'SA' },
  { id: 'uk-1', country: 'United Kingdom', flag: '🇬🇧', ping: 135, isPremium: false, region: 'EU' },
  { id: 'kr-1', country: 'South Korea', flag: '🇰🇷', ping: 78, isPremium: true, region: 'Asia' },
];

export const GAMES = [
  { name: 'BGMI', icon: '🔫' },
  { name: 'PUBG', icon: '🪖' },
  { name: 'COD Mobile', icon: '💀' },
  { name: 'Free Fire', icon: '🔥' },
];

export const MOCK_IP = "192.168.1.10";
export const MOCK_VPN_IP = "104.22.15.33";

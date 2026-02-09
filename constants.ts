import { Server } from './types';

// Helper to get flag URL
const getFlag = (code: string) => `https://flagcdn.com/w80/${code.toLowerCase()}.png`;

export const SERVERS: Server[] = [
  // Asia
  { id: 'in-1', country: 'India', flag: getFlag('in'), ping: 12, isPremium: true, region: 'Asia' },
  { id: 'sg-1', country: 'Singapore', flag: getFlag('sg'), ping: 24, isPremium: false, region: 'Asia' },
  { id: 'jp-1', country: 'Japan', flag: getFlag('jp'), ping: 85, isPremium: true, region: 'Asia' },
  { id: 'kr-1', country: 'South Korea', flag: getFlag('kr'), ping: 78, isPremium: true, region: 'Asia' },
  { id: 'id-1', country: 'Indonesia', flag: getFlag('id'), ping: 45, isPremium: false, region: 'Asia' },
  { id: 'th-1', country: 'Thailand', flag: getFlag('th'), ping: 50, isPremium: false, region: 'Asia' },
  { id: 'vn-1', country: 'Vietnam', flag: getFlag('vn'), ping: 55, isPremium: true, region: 'Asia' },
  { id: 'ph-1', country: 'Philippines', flag: getFlag('ph'), ping: 60, isPremium: false, region: 'Asia' },
  { id: 'my-1', country: 'Malaysia', flag: getFlag('my'), ping: 28, isPremium: false, region: 'Asia' },
  { id: 'hk-1', country: 'Hong Kong', flag: getFlag('hk'), ping: 65, isPremium: true, region: 'Asia' },
  { id: 'tw-1', country: 'Taiwan', flag: getFlag('tw'), ping: 70, isPremium: true, region: 'Asia' },
  { id: 'pk-1', country: 'Pakistan', flag: getFlag('pk'), ping: 90, isPremium: false, region: 'Asia' },
  { id: 'bd-1', country: 'Bangladesh', flag: getFlag('bd'), ping: 95, isPremium: false, region: 'Asia' },
  { id: 'np-1', country: 'Nepal', flag: getFlag('np'), ping: 100, isPremium: false, region: 'Asia' },
  { id: 'lk-1', country: 'Sri Lanka', flag: getFlag('lk'), ping: 88, isPremium: false, region: 'Asia' },
  { id: 'kz-1', country: 'Kazakhstan', flag: getFlag('kz'), ping: 120, isPremium: true, region: 'Asia' },

  // Middle East
  { id: 'ae-1', country: 'UAE', flag: getFlag('ae'), ping: 110, isPremium: true, region: 'ME' },
  { id: 'il-1', country: 'Israel', flag: getFlag('il'), ping: 135, isPremium: false, region: 'ME' },
  { id: 'sa-1', country: 'Saudi Arabia', flag: getFlag('sa'), ping: 125, isPremium: true, region: 'ME' },
  { id: 'kw-1', country: 'Kuwait', flag: getFlag('kw'), ping: 115, isPremium: true, region: 'ME' },
  { id: 'qa-1', country: 'Qatar', flag: getFlag('qa'), ping: 118, isPremium: true, region: 'ME' },
  { id: 'bh-1', country: 'Bahrain', flag: getFlag('bh'), ping: 112, isPremium: false, region: 'ME' },
  { id: 'om-1', country: 'Oman', flag: getFlag('om'), ping: 122, isPremium: false, region: 'ME' },

  // Europe
  { id: 'de-1', country: 'Germany', flag: getFlag('de'), ping: 145, isPremium: false, region: 'EU' },
  { id: 'uk-1', country: 'United Kingdom', flag: getFlag('gb'), ping: 135, isPremium: false, region: 'EU' },
  { id: 'fr-1', country: 'France', flag: getFlag('fr'), ping: 140, isPremium: false, region: 'EU' },
  { id: 'nl-1', country: 'Netherlands', flag: getFlag('nl'), ping: 138, isPremium: false, region: 'EU' },
  { id: 'ru-1', country: 'Russia', flag: getFlag('ru'), ping: 170, isPremium: true, region: 'EU' },
  { id: 'es-1', country: 'Spain', flag: getFlag('es'), ping: 142, isPremium: false, region: 'EU' },
  { id: 'it-1', country: 'Italy', flag: getFlag('it'), ping: 148, isPremium: false, region: 'EU' },
  { id: 'ch-1', country: 'Switzerland', flag: getFlag('ch'), ping: 139, isPremium: true, region: 'EU' },
  { id: 'se-1', country: 'Sweden', flag: getFlag('se'), ping: 150, isPremium: false, region: 'EU' },
  { id: 'tr-1', country: 'Turkey', flag: getFlag('tr'), ping: 130, isPremium: false, region: 'EU' },
  { id: 'pl-1', country: 'Poland', flag: getFlag('pl'), ping: 144, isPremium: false, region: 'EU' },
  { id: 'no-1', country: 'Norway', flag: getFlag('no'), ping: 155, isPremium: false, region: 'EU' },
  { id: 'dk-1', country: 'Denmark', flag: getFlag('dk'), ping: 146, isPremium: false, region: 'EU' },
  { id: 'fi-1', country: 'Finland', flag: getFlag('fi'), ping: 160, isPremium: false, region: 'EU' },
  { id: 'ie-1', country: 'Ireland', flag: getFlag('ie'), ping: 137, isPremium: false, region: 'EU' },
  { id: 'pt-1', country: 'Portugal', flag: getFlag('pt'), ping: 143, isPremium: false, region: 'EU' },
  { id: 'at-1', country: 'Austria', flag: getFlag('at'), ping: 141, isPremium: false, region: 'EU' },
  { id: 'be-1', country: 'Belgium', flag: getFlag('be'), ping: 139, isPremium: false, region: 'EU' },
  { id: 'cz-1', country: 'Czech Republic', flag: getFlag('cz'), ping: 147, isPremium: false, region: 'EU' },
  { id: 'ro-1', country: 'Romania', flag: getFlag('ro'), ping: 152, isPremium: false, region: 'EU' },
  { id: 'ua-1', country: 'Ukraine', flag: getFlag('ua'), ping: 165, isPremium: true, region: 'EU' },
  { id: 'gr-1', country: 'Greece', flag: getFlag('gr'), ping: 158, isPremium: false, region: 'EU' },
  { id: 'hu-1', country: 'Hungary', flag: getFlag('hu'), ping: 149, isPremium: false, region: 'EU' },
  { id: 'bg-1', country: 'Bulgaria', flag: getFlag('bg'), ping: 155, isPremium: false, region: 'EU' },
  { id: 'hr-1', country: 'Croatia', flag: getFlag('hr'), ping: 151, isPremium: false, region: 'EU' },
  { id: 'rs-1', country: 'Serbia', flag: getFlag('rs'), ping: 153, isPremium: false, region: 'EU' },

  // North America
  { id: 'us-1', country: 'United States', flag: getFlag('us'), ping: 180, isPremium: false, region: 'NA' },
  { id: 'ca-1', country: 'Canada', flag: getFlag('ca'), ping: 190, isPremium: true, region: 'NA' },
  { id: 'mx-1', country: 'Mexico', flag: getFlag('mx'), ping: 200, isPremium: false, region: 'NA' },

  // South America
  { id: 'br-1', country: 'Brazil', flag: getFlag('br'), ping: 220, isPremium: true, region: 'SA' },
  { id: 'ar-1', country: 'Argentina', flag: getFlag('ar'), ping: 215, isPremium: false, region: 'SA' },
  { id: 'cl-1', country: 'Chile', flag: getFlag('cl'), ping: 210, isPremium: false, region: 'SA' },
  { id: 'co-1', country: 'Colombia', flag: getFlag('co'), ping: 205, isPremium: false, region: 'SA' },
  { id: 'pe-1', country: 'Peru', flag: getFlag('pe'), ping: 212, isPremium: false, region: 'SA' },
  { id: 've-1', country: 'Venezuela', flag: getFlag('ve'), ping: 208, isPremium: true, region: 'SA' },
  { id: 'ec-1', country: 'Ecuador', flag: getFlag('ec'), ping: 218, isPremium: false, region: 'SA' },
  { id: 'uy-1', country: 'Uruguay', flag: getFlag('uy'), ping: 225, isPremium: false, region: 'SA' },

  // Oceania
  { id: 'au-1', country: 'Australia', flag: getFlag('au'), ping: 160, isPremium: false, region: 'OC' },
  { id: 'nz-1', country: 'New Zealand', flag: getFlag('nz'), ping: 165, isPremium: false, region: 'OC' },

  // Africa
  { id: 'za-1', country: 'South Africa', flag: getFlag('za'), ping: 250, isPremium: false, region: 'AF' },
  { id: 'eg-1', country: 'Egypt', flag: getFlag('eg'), ping: 150, isPremium: false, region: 'AF' },
  { id: 'dz-1', country: 'Algeria', flag: getFlag('dz'), ping: 160, isPremium: false, region: 'AF' },
  { id: 'ma-1', country: 'Morocco', flag: getFlag('ma'), ping: 155, isPremium: false, region: 'AF' },
  { id: 'ng-1', country: 'Nigeria', flag: getFlag('ng'), ping: 240, isPremium: false, region: 'AF' },
  { id: 'ke-1', country: 'Kenya', flag: getFlag('ke'), ping: 260, isPremium: false, region: 'AF' },
];

export const GAMES = [
  { name: 'BGMI', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/3/33/Battlegrounds_Mobile_India_logo.png/300px-Battlegrounds_Mobile_India_logo.png' },
  { name: 'PUBG', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/3/36/PUBG_Mobile_logo.png/300px-PUBG_Mobile_logo.png' },
  { name: 'COD Mobile', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/a/a2/Call_of_Duty_Mobile_logo.png/300px-Call_of_Duty_Mobile_logo.png' },
  { name: 'Free Fire', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/db/Garena_Free_Fire_Logo.png/300px-Garena_Free_Fire_Logo.png' },
];

export const MOCK_IP = "192.168.1.10";
export const MOCK_VPN_IP = "104.22.15.33";
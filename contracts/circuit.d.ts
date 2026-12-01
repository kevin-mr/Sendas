export type Weather = 'sunny' | 'cloudy' | 'rain' | 'hot' | 'cold';

export interface GenerateCircuitRequest {
  availableMinutes: number;
  weather: Weather;
  partySize: number;
  budgetTotalBob: number;
}

export interface Circuit {
  id: string;
  source: 'prepared' | 'gemini' | 'fixture' | 'fallback';
  title: string;
  city: 'Tarija';
  theme: 'historico-cultural' | 'exploracion-local';
  stops: Stop[];
  estimatedMinutes: number | null;
  estimatedTotalBob: number | null;
  souvenir: Reward;
  sources?: SourceReference[];
}

export interface Stop {
  id: string;
  name: string;
  location: string;
  visitReason: string;
  culturalFact: string;
  category?: 'Histórica' | 'Cultural' | 'Actividad' | 'Café' | 'Restaurante' | 'Naturaleza';
  visitMinutes?: number;
  travelMinutesFromPrevious?: number;
  transportFromPrevious?: 'A pie' | 'Bicicleta' | 'Transporte público' | 'Taxi' | 'Auto';
  openingHours?: string;
  accessNotes?: string;
  estimatedGroupCostBob?: number;
  mission: Mission;
}

export interface Mission {
  id: string;
  instruction: string;
  sticker: Reward;
}

export interface Reward {
  title: string;
  description?: string;
}

export interface SourceReference {
  title: string;
  url: string;
}

export interface CircuitSession {
  circuit: Circuit;
  completedMissionIds: string[];
}

export interface GenerateCircuitResponse {
  circuit: Circuit & {
    source: 'gemini' | 'fallback';
    estimatedMinutes: number;
  };
}

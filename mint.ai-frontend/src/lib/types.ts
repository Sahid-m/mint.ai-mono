export type RiskProfile = 'Conservative' | 'Balanced' | 'Adventurous';
export type Theme = 'Politics' | 'Sports' | 'Crypto' | 'Business' | 'Climate/ESG' | 'News & Events';

export type UserPreferences = {
  riskProfile: RiskProfile;
  themes: Theme[];
};

export type User = {
  email: string;
};

export type AppState = {
  isAuthenticated: boolean;
  user: User | null;
  walletAddress: string | null;
  userPreferences: UserPreferences | null;
  login: (email: string) => Promise<void>;
  signup: (email: string) => Promise<void>;
  logout: () => void;
  setUserPreferences: (preferences: UserPreferences) => void;
};

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
};

export type Investment = {
  id:string;
  marketName: string;
  initialProbability: number;
  currentProbability: number;
  stakeSize: number;
  pnl: number;
};

export const ALL_THEMES: Theme[] = [
  'Politics',
  'Sports',
  'Crypto',
  'Business',
  'Climate/ESG',
  'News & Events',
];

export const RISK_PROFILES: { name: RiskProfile, description: string; supportingLine: string; probability: string, roi: string }[] = [
    { 
        name: 'Conservative', 
        description: `Safer picks with smaller, steadier returns.`,
        supportingLine: 'Events that are very likely to happen.',
        probability: '~80%+',
        roi: '30-50%'
    },
    { 
        name: 'Balanced', 
        description: `Mix of safety and growth.`,
        supportingLine: 'Events that are likely but not too guaranteed.',
        probability: '~60%-80%',
        roi: '50-80%'
    },
    { 
        name: 'Adventurous', 
        description: `Higher risk for higher potential returns.`,
        supportingLine: 'Includes more ‘coin-flip’ style markets.',
        probability: '~40%-60%+',
        roi: '80-100%+'
    },
];

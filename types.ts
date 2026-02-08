
export interface User {
  lifetimeXP: number; // Total career experience (Ranking)
  weeklyScore: number; // Tournament score (Resets weekly)
  weeklyRank: number; // Current position in tournament
  streak: number;
  level: number; 
  gas: number;
  maxGas: number;
  isPro: boolean; // Subscription Status
  pol: number; // Scarce Token (Money) - Only from Tournament
}

export type GameType = 'game_pair' | 'game_phrase' | 'game_memory' | 'game_trend' | 'video' | 'action';

export type ActionType = 'twitter' | 'discord' | 'register' | 'telegram' | 'youtube' | 'website';

// --- Shared / Pair Match ---
export interface PairItem {
  id: string;
  text: string;
  pairId: string; // The ID to match with
}

// --- Phrase Builder ---
export interface PhraseData {
  sentence: string; // e.g. "Bitcoin es ____ digital"
  correctWord: string; // "Oro"
  options: string[]; // ["Oro", "Papel", "Deuda"]
}

// --- Memory Grid ---
export interface MemoryCard {
  id: string;
  iconName: string; // simple identifier for the icon
  label: string;
}

// --- Trend Spotter ---
export interface TrendScenario {
  id: string;
  headline: string;
  impact: 'bullish' | 'bearish'; // Up or Down
  explanation: string;
}

// --- Chrono Drag ---
export interface GameItem {
  id: string;
  text: string;
}

// --- Crypto Swipe ---
export interface CardItem {
  id: string;
  text: string;
  isDecentralized: boolean;
}

// --- Gas Tank ---
export interface GasItem {
  id: string;
  label: string;
  isCorrect: boolean;
}

// --- Token Catcher ---
export interface CatcherItem {
  type: 'good' | 'bad';
  label: string;
}

// --- SOCIAL / ACTION NODE ---
export interface ActionData {
  url: string;
  actionType: ActionType;
  label: string;
  verificationDelay?: number; // seconds to wait before allowing verification
}

export interface GameData {
  instruction?: string;
  // Pair Match
  pairs?: PairItem[];
  // Phrase Builder
  phrases?: PhraseData[]; // Changed to Array for 5 questions
  // Memory
  memoryCards?: MemoryCard[];
  // Trend
  scenarios?: TrendScenario[];
  // Chrono Drag
  items?: GameItem[];
  correctOrder?: string[];
  // Crypto Swipe
  cards?: CardItem[];
  // Gas Tank
  gasItems?: GasItem[];
  // Token Catcher
  catcherItems?: CatcherItem[];
  // Action
  action?: ActionData;
}

export interface Node {
  id: number;
  status: 'locked' | 'active' | 'completed';
  type: GameType;
  title: string;
  videoUrl?: string;
  gameData?: GameData;
  xp?: number;       // New: Experience points reward
  is_bonus?: boolean; // New: If it is a bonus level in Fast Track
}

export interface Module {
  id: number;
  title: string;
  description?: string; // New: Optional description
  mandatory_count?: number; // New: For Fast Track logic (e.g., 5 core lessons)
  nodes: Node[];
}

export interface Instructor {
  name: string;
  avatar: string;
  role: string;
}

export interface Masterclass extends Module {
  instructor: Instructor;
  isPremium: boolean;
  price?: number; // Optional, usually included in Pro
}

// --- SPONSORED CAMPAIGNS ---
export interface Campaign {
  id: string;
  title: string;
  sponsorName: string;
  description: string;
  logo: string; // Emoji or URL
  bannerColor: string; // Hex color for branding
  accentColor: string;
  modules: Module[]; // The content of the mission
  reward: string; // e.g. "5 USDT" or "VIP Ticket"
  // NEW BOUNTY FIELDS
  totalBountyParticipants: number;
  totalBountyActivities: number;
  bountyPrizePool: string; // e.g. "$5,000 USDT"
}

export interface EventCreator {
  name: string;
  avatar: string;
  verified: boolean;
}

export interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  image: string;
  description: string;
  creator: EventCreator;
  attendees: number;
  isLive: boolean; // If true, the Kahoot button is active
}

export interface AppData {
  user: User;
  modules: Module[];
  masterclasses: Masterclass[];
  events: Event[];
  specialCampaigns: Campaign[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

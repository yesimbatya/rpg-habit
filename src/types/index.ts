// Core game types for RPG Habit Tracker

export type OmenType = 'info' | 'warning' | 'danger' | 'success';
export type ContractStatus = 'active' | 'pipeline' | 'completed';
export type ContractType = 'recurring' | 'one-time';
export type QuestStatus = 'ACTIVE' | 'IN PROGRESS' | 'COMPLETED' | 'FAILED';
export type AchievementRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface Player {
  name: string;
  day: number;
  week: number;
  avatar?: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  title: string;
  streak: number;
  lastActiveDate: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: AchievementRarity;
  unlockedAt?: Date;
  progress?: number;
  maxProgress?: number;
}

export interface Ability {
  id: string;
  name: string;
  progress: number;
  tooltip: string;
}

export interface Weakness {
  id: string;
  name: string;
  severity: number;
}

export interface ActiveEffect {
  id: string;
  name: string;
  type: 'positive' | 'negative';
}

export interface Treasury {
  current: number;
  goal: number;
  pipeline: number;
}

export interface Contract {
  id: string;
  name: string;
  value: string;
  type: ContractType;
  status: ContractStatus;
  description: string;
}

export interface Objective {
  id: string;
  text: string;
  completed: boolean;
  xpReward?: number;
}

export interface MainQuest {
  id: string;
  title: string;
  description: string;
  objectives: Objective[];
}

export interface SideQuest {
  id: string;
  title: string;
  status: QuestStatus;
  description: string;
  xpReward?: number;
}

export interface Milestone {
  id: number;
  name: string;
  progress: number;
  active: boolean;
  locked: boolean;
}

export interface Omen {
  id: string;
  type: OmenType;
  text: string;
  createdAt: Date;
}

export interface DailyTip {
  id: string;
  text: string;
  category: 'motivation' | 'productivity' | 'mindset' | 'health';
}

export interface GameStats {
  totalObjectivesCompleted: number;
  totalQuestsCompleted: number;
  totalContractsCompleted: number;
  totalXpEarned: number;
  longestStreak: number;
  totalDaysPlayed: number;
}

export interface GameState {
  player: Player;
  abilities: Ability[];
  weaknesses: Weakness[];
  activeEffects: ActiveEffect[];
  treasury: Treasury;
  contracts: Contract[];
  mainQuest: MainQuest;
  sideQuests: SideQuest[];
  milestones: Milestone[];
  omens: Omen[];
  weekTheme: string;
  achievements: Achievement[];
  stats: GameStats;
  settings: GameSettings;
}

export interface GameSettings {
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  theme: 'dark' | 'light';
}

// Action types for state management
export interface GameActions {
  // Player actions
  updatePlayer: (player: Partial<Player>) => void;
  incrementDay: () => void;
  addXp: (amount: number) => void;
  updateStreak: () => void;

  // Treasury actions
  updateTreasury: (treasury: Partial<Treasury>) => void;
  addIncome: (amount: number) => void;

  // Contract actions
  addContract: (contract: Omit<Contract, 'id'>) => void;
  updateContract: (id: string, updates: Partial<Contract>) => void;
  removeContract: (id: string) => void;

  // Quest actions
  toggleObjective: (objectiveId: string) => void;
  updateMainQuest: (quest: Partial<MainQuest>) => void;
  addSideQuest: (quest: Omit<SideQuest, 'id'>) => void;
  updateSideQuest: (id: string, updates: Partial<SideQuest>) => void;
  removeSideQuest: (id: string) => void;

  // Milestone actions
  updateMilestone: (id: number, updates: Partial<Milestone>) => void;
  unlockMilestone: (id: number) => void;

  // Omen actions
  addOmen: (omen: Omit<Omen, 'id' | 'createdAt'>) => void;
  removeOmen: (id: string) => void;
  clearOmens: () => void;

  // Ability/Weakness actions
  updateAbility: (id: string, progress: number) => void;
  updateWeakness: (id: string, severity: number) => void;

  // Active Effects
  addActiveEffect: (effect: Omit<ActiveEffect, 'id'>) => void;
  removeActiveEffect: (id: string) => void;

  // Week management
  setWeekTheme: (theme: string) => void;

  // Achievement actions
  unlockAchievement: (id: string) => void;
  updateAchievementProgress: (id: string, progress: number) => void;

  // Settings
  updateSettings: (settings: Partial<GameSettings>) => void;

  // Stats
  incrementStat: (stat: keyof GameStats, amount?: number) => void;

  // Reset
  resetGame: () => void;
}

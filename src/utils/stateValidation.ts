/**
 * Runtime state validation for localStorage persistence
 *
 * Problem: Persisted state can become corrupted or outdated.
 * Solution: Validate and migrate state on load, with sensible defaults.
 */

import type { Player, GameStats, GameSettings } from '../types';
import { LIMITS, validateNumber } from './validation';

/**
 * Type guard for Player object
 */
function isValidPlayer(obj: unknown): obj is Partial<Player> {
  if (typeof obj !== 'object' || obj === null) return false;
  const p = obj as Record<string, unknown>;

  // Required string fields
  if (typeof p.name !== 'string' && p.name !== undefined) return false;
  if (typeof p.title !== 'string' && p.title !== undefined) return false;
  if (typeof p.lastActiveDate !== 'string' && p.lastActiveDate !== undefined) return false;

  // Required number fields
  const numberFields = ['day', 'week', 'level', 'xp', 'xpToNextLevel', 'streak'];
  for (const field of numberFields) {
    if (p[field] !== undefined && typeof p[field] !== 'number') return false;
  }

  return true;
}

/**
 * Type guard for GameStats object
 */
function isValidStats(obj: unknown): obj is Partial<GameStats> {
  if (typeof obj !== 'object' || obj === null) return false;
  const s = obj as Record<string, unknown>;

  const numberFields = [
    'totalObjectivesCompleted',
    'totalQuestsCompleted',
    'totalContractsCompleted',
    'totalXpEarned',
    'longestStreak',
    'totalDaysPlayed',
  ];

  for (const field of numberFields) {
    if (s[field] !== undefined && typeof s[field] !== 'number') return false;
  }

  return true;
}

/**
 * Type guard for GameSettings object
 */
function isValidSettings(obj: unknown): obj is Partial<GameSettings> {
  if (typeof obj !== 'object' || obj === null) return false;
  const s = obj as Record<string, unknown>;

  if (s.soundEnabled !== undefined && typeof s.soundEnabled !== 'boolean') return false;
  if (s.notificationsEnabled !== undefined && typeof s.notificationsEnabled !== 'boolean') return false;
  if (s.theme !== undefined && s.theme !== 'dark' && s.theme !== 'light') return false;

  return true;
}

/**
 * Validate and sanitize player data
 */
export function validatePlayer(
  player: unknown,
  defaults: Player
): Player {
  if (!isValidPlayer(player)) {
    console.warn('Invalid player data, using defaults');
    return defaults;
  }

  return {
    name: typeof player.name === 'string' ? player.name.slice(0, LIMITS.NAME_MAX_LENGTH) : defaults.name,
    day: validateNumber(player.day, 1, 7, defaults.day),
    week: validateNumber(player.week, 1, 9999, defaults.week),
    level: validateNumber(player.level, 1, LIMITS.MAX_LEVEL, defaults.level),
    xp: validateNumber(player.xp, 0, LIMITS.MAX_XP, defaults.xp),
    xpToNextLevel: validateNumber(player.xpToNextLevel, 1, LIMITS.MAX_XP, defaults.xpToNextLevel),
    title: typeof player.title === 'string' ? player.title : defaults.title,
    streak: validateNumber(player.streak, 0, LIMITS.MAX_STREAK, defaults.streak),
    lastActiveDate: typeof player.lastActiveDate === 'string' ? player.lastActiveDate : defaults.lastActiveDate,
    avatar: player.avatar,
  };
}

/**
 * Validate and sanitize stats data
 */
export function validateStats(
  stats: unknown,
  defaults: GameStats
): GameStats {
  if (!isValidStats(stats)) {
    console.warn('Invalid stats data, using defaults');
    return defaults;
  }

  return {
    totalObjectivesCompleted: validateNumber(stats.totalObjectivesCompleted, 0, 99999, defaults.totalObjectivesCompleted),
    totalQuestsCompleted: validateNumber(stats.totalQuestsCompleted, 0, 99999, defaults.totalQuestsCompleted),
    totalContractsCompleted: validateNumber(stats.totalContractsCompleted, 0, 99999, defaults.totalContractsCompleted),
    totalXpEarned: validateNumber(stats.totalXpEarned, 0, 9999999, defaults.totalXpEarned),
    longestStreak: validateNumber(stats.longestStreak, 0, LIMITS.MAX_STREAK, defaults.longestStreak),
    totalDaysPlayed: validateNumber(stats.totalDaysPlayed, 1, 99999, defaults.totalDaysPlayed),
  };
}

/**
 * Validate and sanitize settings data
 */
export function validateSettings(
  settings: unknown,
  defaults: GameSettings
): GameSettings {
  if (!isValidSettings(settings)) {
    console.warn('Invalid settings data, using defaults');
    return defaults;
  }

  return {
    soundEnabled: typeof settings.soundEnabled === 'boolean' ? settings.soundEnabled : defaults.soundEnabled,
    notificationsEnabled: typeof settings.notificationsEnabled === 'boolean' ? settings.notificationsEnabled : defaults.notificationsEnabled,
    theme: settings.theme === 'light' ? 'light' : 'dark',
  };
}

/**
 * Validate array doesn't exceed max length, truncating if necessary
 */
export function validateArrayLength<T>(
  array: unknown,
  maxLength: number,
  defaults: T[]
): T[] {
  if (!Array.isArray(array)) {
    return defaults;
  }
  return array.slice(0, maxLength) as T[];
}

/**
 * Safe JSON parse with fallback
 */
export function safeJsonParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T;
  } catch {
    console.warn('Failed to parse JSON, using fallback');
    return fallback;
  }
}

/**
 * Check if localStorage is available and working
 */
export function isLocalStorageAvailable(): boolean {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

/**
 * Estimate localStorage usage for this app
 */
export function getStorageUsage(): { used: number; available: boolean } {
  try {
    const data = localStorage.getItem('rpg-habit-storage');
    return {
      used: data ? new Blob([data]).size : 0,
      available: true,
    };
  } catch {
    return { used: 0, available: false };
  }
}

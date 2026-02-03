import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { GameState, GameActions } from '../types';

const generateId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const parseDate = (value: unknown) => {
  if (value instanceof Date) {
    return value;
  }
  if (typeof value === 'string' || typeof value === 'number') {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return new Date();
};

const normalizeOmens = (omens: GameState['omens'] | undefined) => {
  if (!Array.isArray(omens)) {
    return [];
  }

  return omens.map((omen) => ({
    ...omen,
    createdAt: parseDate((omen as { createdAt?: unknown }).createdAt),
  }));
};

// XP calculation helpers
const calculateXpToNextLevel = (level: number) => Math.floor(100 * Math.pow(1.5, level - 1));
const getPlayerTitle = (level: number): string => {
  if (level >= 50) return 'Legendary Architect';
  if (level >= 40) return 'Master Builder';
  if (level >= 30) return 'Grand Strategist';
  if (level >= 20) return 'Senior Developer';
  if (level >= 15) return 'Code Warrior';
  if (level >= 10) return 'Journeyman';
  if (level >= 5) return 'Apprentice';
  return 'Novice';
};

const getTodayString = () => new Date().toISOString().split('T')[0];

const initialState: GameState = {
  player: {
    name: 'YESSIMKHAN',
    day: 1,
    week: 1,
    level: 1,
    xp: 0,
    xpToNextLevel: 100,
    title: 'Novice',
    streak: 0,
    lastActiveDate: getTodayString(),
  },
  abilities: [
    {
      id: '1',
      name: 'Pattern Recognition',
      progress: 85,
      tooltip: 'Quickly identifies market patterns and system behaviors. Core strength from chess/trading background.',
    },
    {
      id: '2',
      name: 'Technical Building',
      progress: 75,
      tooltip: 'Can turn ideas into working prototypes. Full-stack capability with Next.js, TypeScript, Supabase.',
    },
    {
      id: '3',
      name: 'Entrepreneurial Drive',
      progress: 80,
      tooltip: 'History of launching ventures since 7th grade. Builds "for people and with people."',
    },
    {
      id: '4',
      name: 'Multilingual',
      progress: 90,
      tooltip: 'English, Russian, Kazakh. Global perspective and communication range.',
    },
    {
      id: '5',
      name: 'Systems Thinking',
      progress: 70,
      tooltip: 'Prefers understanding "why" over memorizing rules. Deep dives into CPU architecture, memory alignment.',
    },
  ],
  weaknesses: [
    { id: '1', name: 'Context Switching', severity: 65 },
    { id: '2', name: 'Perfectionist Loop', severity: 55 },
    { id: '3', name: 'Scope Creep', severity: 70 },
  ],
  activeEffects: [
    { id: '1', name: 'UBC Commerce + CS Synergy', type: 'positive' },
    { id: '2', name: 'Claude Code Proficiency', type: 'positive' },
    { id: '3', name: 'Trading Community Experience', type: 'positive' },
  ],
  treasury: {
    current: 0,
    goal: 5000,
    pipeline: 2500,
  },
  contracts: [
    {
      id: '1',
      name: 'Trading Community Consulting',
      value: '$500/mo',
      type: 'recurring',
      status: 'pipeline',
      description: 'Leverage community experience for consulting gigs',
    },
    {
      id: '2',
      name: 'Technical Freelance Project',
      value: '$2,000',
      type: 'one-time',
      status: 'pipeline',
      description: 'Web development using Next.js/TypeScript stack',
    },
  ],
  mainQuest: {
    id: '1',
    title: 'The Go Global Decision',
    description: 'Awaiting UBC Go Global application results. Use this waiting period to build skills and prepare for either outcome.',
    objectives: [
      { id: '1', text: 'Complete current CPSC coursework', completed: false, xpReward: 50 },
      { id: '2', text: 'Finish clawdbot AI tool MVP', completed: false, xpReward: 75 },
      { id: '3', text: 'Prepare Fast Retailing interview materials', completed: true, xpReward: 40 },
      { id: '4', text: 'Build portfolio of recent projects', completed: false, xpReward: 60 },
    ],
  },
  sideQuests: [
    {
      id: '1',
      title: 'The TikTok Assignment',
      status: 'IN PROGRESS',
      description: 'Create explainer video about BC First Nations business relationships',
      xpReward: 30,
    },
    {
      id: '2',
      title: 'The Assembly Challenge',
      status: 'ACTIVE',
      description: 'Master SM213 assembly and CPU simulation concepts',
      xpReward: 45,
    },
  ],
  milestones: [
    { id: 0, name: 'Stabilize', progress: 40, active: true, locked: false },
    { id: 1, name: 'Build Portfolio', progress: 25, active: true, locked: false },
    { id: 2, name: 'First Client', progress: 0, active: false, locked: false },
    { id: 3, name: 'Recurring Revenue', progress: 0, active: false, locked: true },
    { id: 4, name: 'Scale Systems', progress: 0, active: false, locked: true },
  ],
  omens: [
    { id: '1', type: 'info', text: 'Go Global results expected late January - prepare contingency plans', createdAt: new Date() },
    { id: '2', type: 'warning', text: 'CPSC assignments accumulating - risk of deadline crunch', createdAt: new Date() },
    { id: '3', type: 'success', text: 'Fast Retailing application submitted successfully', createdAt: new Date() },
    { id: '4', type: 'info', text: 'Life in Weeks app completed - momentum building', createdAt: new Date() },
  ],
  weekTheme: 'Define the foundation',
  achievements: [
    { id: 'first_quest', name: 'First Steps', description: 'Complete your first objective', icon: '🎯', rarity: 'common', progress: 0, maxProgress: 1 },
    { id: 'streak_7', name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '🔥', rarity: 'rare', progress: 0, maxProgress: 7 },
    { id: 'streak_30', name: 'Monthly Master', description: 'Maintain a 30-day streak', icon: '⚡', rarity: 'epic', progress: 0, maxProgress: 30 },
    { id: 'level_10', name: 'Rising Star', description: 'Reach level 10', icon: '⭐', rarity: 'rare', progress: 0, maxProgress: 10 },
    { id: 'level_25', name: 'Veteran', description: 'Reach level 25', icon: '🏅', rarity: 'epic', progress: 0, maxProgress: 25 },
    { id: 'quests_10', name: 'Quest Hunter', description: 'Complete 10 quests', icon: '⚔️', rarity: 'rare', progress: 0, maxProgress: 10 },
    { id: 'contracts_5', name: 'Deal Maker', description: 'Complete 5 contracts', icon: '📜', rarity: 'rare', progress: 0, maxProgress: 5 },
    { id: 'xp_1000', name: 'XP Collector', description: 'Earn 1000 total XP', icon: '💎', rarity: 'epic', progress: 0, maxProgress: 1000 },
    { id: 'perfect_week', name: 'Perfect Week', description: 'Complete all daily objectives for a week', icon: '👑', rarity: 'legendary' },
  ],
  stats: {
    totalObjectivesCompleted: 1, // One already completed
    totalQuestsCompleted: 0,
    totalContractsCompleted: 0,
    totalXpEarned: 0,
    longestStreak: 0,
    totalDaysPlayed: 1,
  },
  settings: {
    soundEnabled: true,
    notificationsEnabled: true,
    theme: 'dark',
  },
};

export const useGameStore = create<GameState & GameActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Player actions
      updatePlayer: (player) =>
        set((state) => ({
          player: { ...state.player, ...player },
        })),

      incrementDay: () =>
        set((state) => {
          const newDay = state.player.day + 1;
          const newWeek = newDay > 7 ? state.player.week + 1 : state.player.week;
          return {
            player: {
              ...state.player,
              day: newDay > 7 ? 1 : newDay,
              week: newWeek,
            },
            stats: {
              ...state.stats,
              totalDaysPlayed: state.stats.totalDaysPlayed + 1,
            },
          };
        }),

      addXp: (amount) =>
        set((state) => {
          let newXp = state.player.xp + amount;
          let newLevel = state.player.level;
          let xpToNext = state.player.xpToNextLevel;

          // Level up loop
          while (newXp >= xpToNext) {
            newXp -= xpToNext;
            newLevel++;
            xpToNext = calculateXpToNextLevel(newLevel);
          }

          const newTitle = getPlayerTitle(newLevel);

          // Update achievements
          const updatedAchievements = state.achievements.map((a) => {
            if (a.id === 'level_10' && newLevel >= 10 && !a.unlockedAt) {
              return { ...a, progress: 10, unlockedAt: new Date() };
            }
            if (a.id === 'level_25' && newLevel >= 25 && !a.unlockedAt) {
              return { ...a, progress: 25, unlockedAt: new Date() };
            }
            if (a.id === 'xp_1000') {
              const totalXp = state.stats.totalXpEarned + amount;
              if (totalXp >= 1000 && !a.unlockedAt) {
                return { ...a, progress: 1000, unlockedAt: new Date() };
              }
              return { ...a, progress: Math.min(totalXp, 1000) };
            }
            return a;
          });

          return {
            player: {
              ...state.player,
              xp: newXp,
              level: newLevel,
              xpToNextLevel: xpToNext,
              title: newTitle,
            },
            stats: {
              ...state.stats,
              totalXpEarned: state.stats.totalXpEarned + amount,
            },
            achievements: updatedAchievements,
          };
        }),

      updateStreak: () =>
        set((state) => {
          const today = getTodayString();
          const lastActive = state.player.lastActiveDate;
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];

          let newStreak = state.player.streak;

          if (lastActive === today) {
            // Already updated today
            return state;
          } else if (lastActive === yesterdayStr) {
            // Consecutive day
            newStreak++;
          } else {
            // Streak broken
            newStreak = 1;
          }

          // Update streak achievements
          const updatedAchievements = state.achievements.map((a) => {
            if (a.id === 'streak_7') {
              if (newStreak >= 7 && !a.unlockedAt) {
                return { ...a, progress: 7, unlockedAt: new Date() };
              }
              return { ...a, progress: Math.min(newStreak, 7) };
            }
            if (a.id === 'streak_30') {
              if (newStreak >= 30 && !a.unlockedAt) {
                return { ...a, progress: 30, unlockedAt: new Date() };
              }
              return { ...a, progress: Math.min(newStreak, 30) };
            }
            return a;
          });

          return {
            player: {
              ...state.player,
              streak: newStreak,
              lastActiveDate: today,
            },
            stats: {
              ...state.stats,
              longestStreak: Math.max(state.stats.longestStreak, newStreak),
            },
            achievements: updatedAchievements,
          };
        }),

      // Treasury actions
      updateTreasury: (treasury) =>
        set((state) => ({
          treasury: { ...state.treasury, ...treasury },
        })),

      addIncome: (amount) =>
        set((state) => ({
          treasury: {
            ...state.treasury,
            current: state.treasury.current + amount,
          },
        })),

      // Contract actions
      addContract: (contract) =>
        set((state) => ({
          contracts: [...state.contracts, { ...contract, id: generateId() }],
        })),

      updateContract: (id, updates) =>
        set((state) => ({
          contracts: state.contracts.map((c) =>
            c.id === id ? { ...c, ...updates } : c
          ),
        })),

      removeContract: (id) =>
        set((state) => ({
          contracts: state.contracts.filter((c) => c.id !== id),
        })),

      // Quest actions
      toggleObjective: (objectiveId) =>
        set((state) => {
          const objective = state.mainQuest.objectives.find((o) => o.id === objectiveId);
          const wasCompleted = objective?.completed ?? false;

          const newObjectives = state.mainQuest.objectives.map((obj) =>
            obj.id === objectiveId ? { ...obj, completed: !obj.completed } : obj
          );

          // Update milestone progress based on completed objectives
          const completed = newObjectives.filter((o) => o.completed).length;
          const total = newObjectives.length;
          const progressPercent = Math.round((completed / total) * 100);

          // Award XP if completing (not uncompleting)
          const xpGained = !wasCompleted ? (objective?.xpReward ?? 25) : 0;

          // Update achievements
          let updatedAchievements = state.achievements;
          if (!wasCompleted) {
            updatedAchievements = state.achievements.map((a) => {
              if (a.id === 'first_quest' && !a.unlockedAt) {
                return { ...a, progress: 1, unlockedAt: new Date() };
              }
              return a;
            });
          }

          // If we gained XP, we need to process it
          if (xpGained > 0) {
            const currentState = get();
            setTimeout(() => currentState.addXp(xpGained), 0);
          }

          return {
            mainQuest: {
              ...state.mainQuest,
              objectives: newObjectives,
            },
            milestones: state.milestones.map((m) =>
              m.id === 0 ? { ...m, progress: progressPercent } : m
            ),
            stats: {
              ...state.stats,
              totalObjectivesCompleted: wasCompleted
                ? state.stats.totalObjectivesCompleted
                : state.stats.totalObjectivesCompleted + 1,
            },
            achievements: updatedAchievements,
          };
        }),

      updateMainQuest: (quest) =>
        set((state) => ({
          mainQuest: { ...state.mainQuest, ...quest },
        })),

      addSideQuest: (quest) =>
        set((state) => ({
          sideQuests: [...state.sideQuests, { ...quest, id: generateId(), xpReward: quest.xpReward ?? 35 }],
        })),

      updateSideQuest: (id, updates) =>
        set((state) => {
          const quest = state.sideQuests.find((q) => q.id === id);
          const wasCompleted = quest?.status === 'COMPLETED';
          const isNowCompleted = updates.status === 'COMPLETED';

          // Award XP if completing
          if (!wasCompleted && isNowCompleted && quest) {
            const currentState = get();
            setTimeout(() => currentState.addXp(quest.xpReward ?? 35), 0);
          }

          // Update quest completion achievements
          let updatedAchievements = state.achievements;
          if (!wasCompleted && isNowCompleted) {
            const newTotal = state.stats.totalQuestsCompleted + 1;
            updatedAchievements = state.achievements.map((a) => {
              if (a.id === 'quests_10') {
                if (newTotal >= 10 && !a.unlockedAt) {
                  return { ...a, progress: 10, unlockedAt: new Date() };
                }
                return { ...a, progress: Math.min(newTotal, 10) };
              }
              return a;
            });
          }

          return {
            sideQuests: state.sideQuests.map((q) =>
              q.id === id ? { ...q, ...updates } : q
            ),
            stats: {
              ...state.stats,
              totalQuestsCompleted: (!wasCompleted && isNowCompleted)
                ? state.stats.totalQuestsCompleted + 1
                : state.stats.totalQuestsCompleted,
            },
            achievements: updatedAchievements,
          };
        }),

      removeSideQuest: (id) =>
        set((state) => ({
          sideQuests: state.sideQuests.filter((q) => q.id !== id),
        })),

      // Milestone actions
      updateMilestone: (id, updates) =>
        set((state) => ({
          milestones: state.milestones.map((m) =>
            m.id === id ? { ...m, ...updates } : m
          ),
        })),

      unlockMilestone: (id) =>
        set((state) => ({
          milestones: state.milestones.map((m) =>
            m.id === id ? { ...m, locked: false } : m
          ),
        })),

      // Omen actions
      addOmen: (omen) =>
        set((state) => ({
          omens: [...state.omens, { ...omen, id: generateId(), createdAt: new Date() }],
        })),

      removeOmen: (id) =>
        set((state) => ({
          omens: state.omens.filter((o) => o.id !== id),
        })),

      clearOmens: () => set({ omens: [] }),

      // Ability/Weakness actions
      updateAbility: (id, progress) =>
        set((state) => ({
          abilities: state.abilities.map((a) =>
            a.id === id ? { ...a, progress: Math.min(100, Math.max(0, progress)) } : a
          ),
        })),

      updateWeakness: (id, severity) =>
        set((state) => ({
          weaknesses: state.weaknesses.map((w) =>
            w.id === id ? { ...w, severity: Math.min(100, Math.max(0, severity)) } : w
          ),
        })),

      // Active Effects
      addActiveEffect: (effect) =>
        set((state) => ({
          activeEffects: [...state.activeEffects, { ...effect, id: generateId() }],
        })),

      removeActiveEffect: (id) =>
        set((state) => ({
          activeEffects: state.activeEffects.filter((e) => e.id !== id),
        })),

      // Week management
      setWeekTheme: (theme) => set({ weekTheme: theme }),

      // Achievement actions
      unlockAchievement: (id) =>
        set((state) => ({
          achievements: state.achievements.map((a) =>
            a.id === id && !a.unlockedAt ? { ...a, unlockedAt: new Date() } : a
          ),
        })),

      updateAchievementProgress: (id, progress) =>
        set((state) => ({
          achievements: state.achievements.map((a) =>
            a.id === id ? { ...a, progress } : a
          ),
        })),

      // Settings
      updateSettings: (settings) =>
        set((state) => ({
          settings: { ...state.settings, ...settings },
        })),

      // Stats
      incrementStat: (stat, amount = 1) =>
        set((state) => ({
          stats: {
            ...state.stats,
            [stat]: state.stats[stat] + amount,
          },
        })),

      // Reset
      resetGame: () => set(initialState),
    }),
    {
      name: 'rpg-habit-storage',
      version: 2,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        player: state.player,
        abilities: state.abilities,
        weaknesses: state.weaknesses,
        activeEffects: state.activeEffects,
        treasury: state.treasury,
        contracts: state.contracts,
        mainQuest: state.mainQuest,
        sideQuests: state.sideQuests,
        milestones: state.milestones,
        omens: state.omens,
        weekTheme: state.weekTheme,
        achievements: state.achievements,
        stats: state.stats,
        settings: state.settings,
      }),
      merge: (persistedState, currentState) => {
        const mergedState = {
          ...currentState,
          ...(persistedState as Partial<GameState>),
        };

        return {
          ...mergedState,
          omens: normalizeOmens(mergedState.omens ?? currentState.omens),
        };
      },
    }
  )
);

import { useEffect } from 'react';
import { Header } from './components/layout';
import {
  PlayerProfile,
  Treasury,
  Contracts,
  QuestLog,
  Milestones,
  Omens,
  JournalView,
  ActivityView,
  GuildView,
  AddQuestModal,
  AddObjectiveModal,
  AddContractModal,
  XPBar,
  AchievementsView,
  DailyTip,
  SettingsPanel,
  LevelUpNotification,
  AchievementToast,
} from './components/features';
import { useUIStore } from './stores/uiStore';
import { useGameStore } from './stores/gameStore';
import { useKeyboardShortcuts } from './hooks';
import { Card } from './components/ui';
import styles from './App.module.css';

function App() {
  const { activeView } = useUIStore();
  const { updateStreak, settings } = useGameStore();

  // Initialize keyboard shortcuts
  useKeyboardShortcuts();

  // Update streak on app load
  useEffect(() => {
    updateStreak();
  }, [updateStreak]);

  // Apply theme on mount and when changed
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
  }, [settings.theme]);

  const renderMainContent = () => {
    switch (activeView) {
      case 'QUEST LOG':
        return (
          <div className={styles.fullWidth}>
            <QuestLog />
          </div>
        );
      case 'JOURNAL':
        return (
          <div className={styles.fullWidth}>
            <JournalView />
          </div>
        );
      case 'ACTIVITY':
        return (
          <div className={styles.fullWidth}>
            <ActivityView />
          </div>
        );
      case 'GUILD':
        return (
          <div className={styles.fullWidth}>
            <GuildView />
          </div>
        );
      case 'CODEX':
        return (
          <div className={styles.fullWidth}>
            <div className={styles.codexGrid}>
              <AchievementsView />
              <Card>
                <SettingsPanel />
              </Card>
            </div>
          </div>
        );
      case 'PLAYER':
      default:
        return (
          <>
            {/* Left Column - Player Profile */}
            <PlayerProfile />

            {/* Center Column - Main Content */}
            <div className={styles.centerColumn}>
              <Treasury />
              <Contracts />
              <QuestLog />
            </div>

            {/* Right Column - Campaign & Omens */}
            <aside className={styles.rightColumn}>
              <DailyTip />
              <Milestones />
              <Omens />
            </aside>
          </>
        );
    }
  };

  return (
    <div className={styles.app}>
      <Header />
      <XPBar />

      <main className={`${styles.main} ${activeView !== 'PLAYER' ? styles.singleColumn : ''}`}>
        {renderMainContent()}
      </main>

      {/* Modals */}
      <AddQuestModal />
      <AddObjectiveModal />
      <AddContractModal />

      {/* Notifications */}
      <LevelUpNotification />
      <AchievementToast />
    </div>
  );
}

export default App;

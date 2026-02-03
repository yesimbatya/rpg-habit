import { useGameStore } from '../../stores/gameStore';
import { playSound } from '../../utils/sounds';
import styles from './SettingsPanel.module.css';

export function SettingsPanel() {
  const { settings, updateSettings } = useGameStore();

  const handleSoundToggle = () => {
    const newValue = !settings.soundEnabled;
    updateSettings({ soundEnabled: newValue });
    if (newValue) {
      playSound('click', true);
    }
  };

  const handleThemeToggle = () => {
    const newTheme = settings.theme === 'dark' ? 'light' : 'dark';
    updateSettings({ theme: newTheme });
    playSound('click', settings.soundEnabled);

    // Apply theme to document
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleNotificationsToggle = () => {
    updateSettings({ notificationsEnabled: !settings.notificationsEnabled });
    playSound('click', settings.soundEnabled);
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>SETTINGS</h3>

      <div className={styles.settingsList}>
        <div className={styles.settingItem}>
          <div className={styles.settingInfo}>
            <span className={styles.settingLabel}>Sound Effects</span>
            <span className={styles.settingDescription}>Play sounds on actions</span>
          </div>
          <button
            type="button"
            className={`${styles.toggle} ${settings.soundEnabled ? styles.active : ''}`}
            onClick={handleSoundToggle}
            aria-pressed={settings.soundEnabled}
          >
            <span className={styles.toggleIcon}>{settings.soundEnabled ? '🔊' : '🔇'}</span>
            <span className={styles.toggleLabel}>{settings.soundEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        <div className={styles.settingItem}>
          <div className={styles.settingInfo}>
            <span className={styles.settingLabel}>Theme</span>
            <span className={styles.settingDescription}>Switch between dark and light mode</span>
          </div>
          <button
            type="button"
            className={`${styles.toggle} ${settings.theme === 'light' ? styles.active : ''}`}
            onClick={handleThemeToggle}
            aria-pressed={settings.theme === 'light'}
          >
            <span className={styles.toggleIcon}>{settings.theme === 'dark' ? '🌙' : '☀️'}</span>
            <span className={styles.toggleLabel}>{settings.theme === 'dark' ? 'DARK' : 'LIGHT'}</span>
          </button>
        </div>

        <div className={styles.settingItem}>
          <div className={styles.settingInfo}>
            <span className={styles.settingLabel}>Notifications</span>
            <span className={styles.settingDescription}>Browser notifications for reminders</span>
          </div>
          <button
            type="button"
            className={`${styles.toggle} ${settings.notificationsEnabled ? styles.active : ''}`}
            onClick={handleNotificationsToggle}
            aria-pressed={settings.notificationsEnabled}
          >
            <span className={styles.toggleIcon}>{settings.notificationsEnabled ? '🔔' : '🔕'}</span>
            <span className={styles.toggleLabel}>{settings.notificationsEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      <div className={styles.shortcuts}>
        <h4 className={styles.shortcutsTitle}>KEYBOARD SHORTCUTS</h4>
        <div className={styles.shortcutList}>
          <div className={styles.shortcut}>
            <kbd>1</kbd> - <kbd>5</kbd>
            <span>Navigate views</span>
          </div>
          <div className={styles.shortcut}>
            <kbd>N</kbd>
            <span>New quest</span>
          </div>
          <div className={styles.shortcut}>
            <kbd>O</kbd>
            <span>New objective</span>
          </div>
          <div className={styles.shortcut}>
            <kbd>Esc</kbd>
            <span>Close modals</span>
          </div>
        </div>
      </div>
    </div>
  );
}

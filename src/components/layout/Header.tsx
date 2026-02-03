import { useGameStore } from '../../stores/gameStore';
import { useUIStore } from '../../stores/uiStore';
import type { NavView } from '../../stores/uiStore';
import styles from './Header.module.css';

const navItems: NavView[] = ['QUEST LOG', 'JOURNAL', 'ACTIVITY', 'GUILD', 'PLAYER', 'CODEX'];

export function Header() {
  const { player } = useGameStore();
  const { activeView, setActiveView } = useUIStore();

  return (
    <header className={styles.header}>
      <div className={styles.logo}>CLAUDE GAME</div>

      <nav className={styles.nav}>
        {navItems.map((item) => (
          <button
            key={item}
            className={`${styles.navItem} ${activeView === item ? styles.active : ''}`}
            onClick={() => setActiveView(item)}
            type="button"
          >
            {item}
          </button>
        ))}
      </nav>

      <div className={styles.dayIndicator}>
        <span>DAY {player.day} • WEEK {player.week}</span>
        <div className={styles.liveDot} />
        <span>LIVE</span>
      </div>
    </header>
  );
}

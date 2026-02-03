import { useState } from 'react';
import { useGameStore } from '../../stores/gameStore';
import { Card, CardHeader, SectionTitle, Button, Textarea } from '../ui';
import styles from './JournalView.module.css';

interface JournalEntry {
  id: string;
  date: Date;
  content: string;
  mood?: 'great' | 'good' | 'neutral' | 'struggling';
}

export function JournalView() {
  const { player } = useGameStore();
  const [entries, setEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      date: new Date(),
      content: 'Started the RPG habit tracking journey. Feeling motivated to build and ship.',
      mood: 'great',
    },
  ]);
  const [newEntry, setNewEntry] = useState('');
  const [selectedMood, setSelectedMood] = useState<JournalEntry['mood']>('good');

  const addEntry = () => {
    if (!newEntry.trim()) return;

    setEntries([
      {
        id: crypto.randomUUID(),
        date: new Date(),
        content: newEntry.trim(),
        mood: selectedMood,
      },
      ...entries,
    ]);
    setNewEntry('');
  };

  const moodEmojis = {
    great: '🔥',
    good: '✨',
    neutral: '📝',
    struggling: '🌧️',
  };

  return (
    <div className={styles.container}>
      <Card>
        <CardHeader>
          <SectionTitle>CAPTAIN'S LOG — DAY {player.day}, WEEK {player.week}</SectionTitle>
        </CardHeader>

        <div className={styles.newEntry}>
          <Textarea
            placeholder="Record your thoughts, victories, or lessons learned..."
            value={newEntry}
            onChange={(e) => setNewEntry(e.target.value)}
          />

          <div className={styles.moodSelector}>
            <span className={styles.moodLabel}>MOOD:</span>
            {(Object.keys(moodEmojis) as Array<keyof typeof moodEmojis>).map((mood) => (
              <button
                key={mood}
                type="button"
                className={`${styles.moodButton} ${selectedMood === mood ? styles.selected : ''}`}
                onClick={() => setSelectedMood(mood)}
              >
                {moodEmojis[mood]}
              </button>
            ))}
          </div>

          <Button onClick={addEntry} variant="primary" disabled={!newEntry.trim()}>
            LOG ENTRY
          </Button>
        </div>
      </Card>

      <div className={styles.entries}>
        {entries.map((entry) => (
          <Card key={entry.id} className={styles.entry}>
            <div className={styles.entryHeader}>
              <span className={styles.entryDate}>
                {entry.date.toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
              {entry.mood && <span className={styles.entryMood}>{moodEmojis[entry.mood]}</span>}
            </div>
            <p className={styles.entryContent}>{entry.content}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

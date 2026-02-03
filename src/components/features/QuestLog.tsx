import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../../stores/gameStore';
import { useUIStore } from '../../stores/uiStore';
import { Card, CardHeader, Badge, SectionTitle, Button } from '../ui';
import { playSound } from '../../utils/sounds';
import type { QuestStatus } from '../../types';
import styles from './QuestLog.module.css';

export function QuestLog() {
  const { mainQuest, sideQuests, weekTheme, player, toggleObjective, removeSideQuest, updateSideQuest, settings } = useGameStore();
  const { openAddQuestModal, openAddObjectiveModal } = useUIStore();
  const [showComplete, setShowComplete] = useState(false);
  const completionTimerRef = useRef<number | null>(null);

  const completedCount = mainQuest.objectives.filter((o) => o.completed).length;
  const totalCount = mainQuest.objectives.length;

  const handleObjectiveClick = (objectiveId: string, completed: boolean) => {
    toggleObjective(objectiveId);

    if (!completed) {
      playSound('complete', settings.soundEnabled);
      setShowComplete(true);
      if (completionTimerRef.current !== null) {
        window.clearTimeout(completionTimerRef.current);
      }
      completionTimerRef.current = window.setTimeout(() => setShowComplete(false), 1500);
    }
  };

  useEffect(
    () => () => {
      if (completionTimerRef.current !== null) {
        window.clearTimeout(completionTimerRef.current);
      }
    },
    []
  );

  const getQuestStatusVariant = (status: QuestStatus) => {
    switch (status) {
      case 'ACTIVE':
        return 'info';
      case 'IN PROGRESS':
        return 'warning';
      case 'COMPLETED':
        return 'success';
      case 'FAILED':
        return 'danger';
      default:
        return 'dim';
    }
  };

  const handleCompleteQuest = (questId: string) => {
    playSound('complete', settings.soundEnabled);
    updateSideQuest(questId, { status: 'COMPLETED' });
  };

  return (
    <Card className={styles.container}>
      {/* Objective Complete Overlay */}
      <div className={`${styles.completeOverlay} ${showComplete ? styles.show : ''}`}>
        OBJECTIVE COMPLETE
      </div>

      <CardHeader>
        <SectionTitle>WEEK {player.week} — QUEST LOG</SectionTitle>
        <span className={styles.progress}>
          {completedCount}/{totalCount}
        </span>
      </CardHeader>

      <div className={styles.weekTheme}>"{weekTheme}"</div>

      {/* Main Quest */}
      <section className={styles.mainQuest}>
        <div className={styles.questTypeHeader}>
          <div className={styles.questTypeLabel}>◆ MAIN QUEST</div>
          <Button size="sm" variant="secondary" onClick={openAddObjectiveModal}>
            + OBJECTIVE
          </Button>
        </div>
        <h2 className={styles.questTitle}>{mainQuest.title}</h2>
        <p className={styles.questDescription}>{mainQuest.description}</p>

        <div className={styles.objectives}>
          {mainQuest.objectives.map((objective) => (
            <button
              key={objective.id}
              className={`${styles.objective} ${objective.completed ? styles.completed : ''}`}
              onClick={() => handleObjectiveClick(objective.id, objective.completed)}
              type="button"
              aria-pressed={objective.completed}
              aria-label={`Toggle objective: ${objective.text}`}
            >
              <div className={styles.checkbox}>{objective.completed ? '✓' : ''}</div>
              <span className={styles.objectiveText}>{objective.text}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Side Quests */}
      <div className={styles.sideQuestsHeader}>
        <span className={styles.sideQuestsLabel}>— SIDE QUESTS —</span>
        <Button size="sm" variant="secondary" onClick={openAddQuestModal}>
          + NEW QUEST
        </Button>
      </div>

      <div className={styles.sideQuests}>
        {sideQuests.length === 0 ? (
          <p className={styles.emptyMessage}>No side quests. Add one to track additional goals!</p>
        ) : (
          sideQuests.map((quest) => (
            <div key={quest.id} className={`${styles.sideQuest} ${quest.status === 'COMPLETED' ? styles.questCompleted : ''}`}>
              <div className={styles.sideQuestHeader}>
                <span className={styles.sideQuestTitle}>{quest.title}</span>
                <Badge variant={getQuestStatusVariant(quest.status)}>{quest.status}</Badge>
              </div>
              <p className={styles.sideQuestDesc}>{quest.description}</p>
              {quest.status !== 'COMPLETED' && (
                <div className={styles.sideQuestActions}>
                  <Button size="sm" variant="ghost" onClick={() => handleCompleteQuest(quest.id)}>
                    COMPLETE
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => removeSideQuest(quest.id)}>
                    ABANDON
                  </Button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </Card>
  );
}

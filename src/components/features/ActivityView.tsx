import { useGameStore } from '../../stores/gameStore';
import { Card, CardHeader, SectionTitle, Badge, ProgressBar } from '../ui';
import styles from './ActivityView.module.css';

export function ActivityView() {
  const { mainQuest, sideQuests, contracts, milestones, omens, player } = useGameStore();

  // Calculate stats
  const completedObjectives = mainQuest.objectives.filter((o) => o.completed).length;
  const totalObjectives = mainQuest.objectives.length;
  const activeContracts = contracts.filter((c) => c.status === 'active').length;

  // Generate activity feed based on game state
  const activities = [
    {
      id: '1',
      type: 'objective' as const,
      message: `${completedObjectives} of ${totalObjectives} main objectives completed`,
      time: 'Today',
    },
    {
      id: '2',
      type: 'quest' as const,
      message: `${sideQuests.length} side quests active`,
      time: 'This week',
    },
    {
      id: '3',
      type: 'contract' as const,
      message: `${activeContracts} contracts active, ${contracts.length - activeContracts} in pipeline`,
      time: 'Current',
    },
    {
      id: '4',
      type: 'milestone' as const,
      message: `Phase ${milestones.findIndex((m) => m.active) + 1} in progress`,
      time: 'Campaign',
    },
    ...omens.map((omen) => ({
      id: omen.id,
      type: 'omen' as const,
      message: omen.text,
      time: 'Recent',
    })),
  ];

  const typeIcons = {
    objective: '◆',
    quest: '⚔',
    contract: '📜',
    milestone: '🏆',
    omen: '👁',
  };

  return (
    <div className={styles.container}>
      {/* Stats Overview */}
      <div className={styles.statsGrid}>
        <Card className={styles.statCard}>
          <div className={styles.statValue}>{player.day}</div>
          <div className={styles.statLabel}>CURRENT DAY</div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statValue}>{player.week}</div>
          <div className={styles.statLabel}>CURRENT WEEK</div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statValue}>{completedObjectives}/{totalObjectives}</div>
          <div className={styles.statLabel}>OBJECTIVES</div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statValue}>{sideQuests.length}</div>
          <div className={styles.statLabel}>SIDE QUESTS</div>
        </Card>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <SectionTitle>CAMPAIGN OVERVIEW</SectionTitle>
        </CardHeader>
        <div className={styles.progressList}>
          {milestones.filter((m) => !m.locked).map((milestone) => (
            <div key={milestone.id} className={styles.progressItem}>
              <div className={styles.progressHeader}>
                <span className={styles.progressName}>{milestone.name}</span>
                <Badge variant={milestone.progress === 100 ? 'success' : milestone.active ? 'gold' : 'dim'}>
                  {milestone.progress}%
                </Badge>
              </div>
              <ProgressBar
                value={milestone.progress}
                variant={milestone.progress === 100 ? 'green' : 'gold'}
                size="md"
              />
            </div>
          ))}
        </div>
      </Card>

      {/* Activity Feed */}
      <Card>
        <CardHeader>
          <SectionTitle>ACTIVITY LOG</SectionTitle>
          <span className={styles.activityCount}>{activities.length} events</span>
        </CardHeader>
        <div className={styles.activityFeed}>
          {activities.map((activity) => (
            <div key={activity.id} className={styles.activityItem}>
              <span className={styles.activityIcon}>{typeIcons[activity.type]}</span>
              <div className={styles.activityContent}>
                <p className={styles.activityMessage}>{activity.message}</p>
                <span className={styles.activityTime}>{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

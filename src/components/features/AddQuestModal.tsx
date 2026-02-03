import { useState } from 'react';
import { useGameStore } from '../../stores/gameStore';
import { useUIStore } from '../../stores/uiStore';
import { Modal, Button, Input, Textarea, Select } from '../ui';
import { sanitizeQuestTitle, sanitizeDescription, LIMITS, canAddToArray } from '../../utils/validation';
import type { QuestStatus } from '../../types';
import styles from './AddQuestModal.module.css';

export function AddQuestModal() {
  const { addSideQuest, sideQuests } = useGameStore();
  const { isAddQuestModalOpen, closeAddQuestModal } = useUIStore();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<QuestStatus>('ACTIVE');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate capacity
    if (!canAddToArray(sideQuests, LIMITS.MAX_QUESTS)) {
      setError(`Maximum of ${LIMITS.MAX_QUESTS} quests reached. Complete or remove some first.`);
      return;
    }

    // Validate and sanitize title
    const titleResult = sanitizeQuestTitle(title);
    if (!titleResult.isValid) {
      setError(titleResult.error ?? 'Invalid title');
      return;
    }

    // Sanitize description (optional, so always valid)
    const descResult = sanitizeDescription(description);

    addSideQuest({
      title: titleResult.sanitized,
      description: descResult.sanitized,
      status,
    });

    setTitle('');
    setDescription('');
    setStatus('ACTIVE');
    closeAddQuestModal();
  };

  return (
    <Modal isOpen={isAddQuestModalOpen} onClose={closeAddQuestModal} title="NEW SIDE QUEST">
      <form onSubmit={handleSubmit} className={styles.form}>
        {error && <div className={styles.error}>{error}</div>}

        <Input
          label={`Quest Title (max ${LIMITS.TITLE_MAX_LENGTH} chars)`}
          placeholder="Enter quest name..."
          value={title}
          onChange={(e) => setTitle(e.target.value.slice(0, LIMITS.TITLE_MAX_LENGTH))}
          maxLength={LIMITS.TITLE_MAX_LENGTH}
          required
        />

        <Textarea
          label={`Description (max ${LIMITS.DESCRIPTION_MAX_LENGTH} chars)`}
          placeholder="Describe the quest objective..."
          value={description}
          onChange={(e) => setDescription(e.target.value.slice(0, LIMITS.DESCRIPTION_MAX_LENGTH))}
          maxLength={LIMITS.DESCRIPTION_MAX_LENGTH}
        />

        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value as QuestStatus)}
          options={[
            { value: 'ACTIVE', label: 'Active' },
            { value: 'IN PROGRESS', label: 'In Progress' },
          ]}
        />

        <div className={styles.actions}>
          <Button type="button" variant="ghost" onClick={closeAddQuestModal}>
            CANCEL
          </Button>
          <Button type="submit" variant="primary">
            CREATE QUEST
          </Button>
        </div>
      </form>
    </Modal>
  );
}

import { useState } from 'react';
import { useGameStore } from '../../stores/gameStore';
import { useUIStore } from '../../stores/uiStore';
import { Modal, Button, Input } from '../ui';
import { sanitizeObjectiveText, LIMITS, canAddToArray } from '../../utils/validation';
import styles from './AddQuestModal.module.css';

export function AddObjectiveModal() {
  const { mainQuest, updateMainQuest } = useGameStore();
  const { isAddObjectiveModalOpen, closeAddObjectiveModal } = useUIStore();

  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate capacity
    if (!canAddToArray(mainQuest.objectives, LIMITS.MAX_OBJECTIVES)) {
      setError(`Maximum of ${LIMITS.MAX_OBJECTIVES} objectives reached. Complete some first.`);
      return;
    }

    // Validate and sanitize text
    const textResult = sanitizeObjectiveText(text);
    if (!textResult.isValid) {
      setError(textResult.error ?? 'Invalid objective');
      return;
    }

    const newObjective = {
      id: crypto.randomUUID(),
      text: textResult.sanitized,
      completed: false,
    };

    updateMainQuest({
      objectives: [...mainQuest.objectives, newObjective],
    });

    setText('');
    closeAddObjectiveModal();
  };

  return (
    <Modal isOpen={isAddObjectiveModalOpen} onClose={closeAddObjectiveModal} title="NEW OBJECTIVE">
      <form onSubmit={handleSubmit} className={styles.form}>
        {error && <div className={styles.error}>{error}</div>}

        <Input
          label={`Objective (max ${LIMITS.DESCRIPTION_MAX_LENGTH} chars)`}
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, LIMITS.DESCRIPTION_MAX_LENGTH))}
          maxLength={LIMITS.DESCRIPTION_MAX_LENGTH}
          required
        />

        <div className={styles.actions}>
          <Button type="button" variant="ghost" onClick={closeAddObjectiveModal}>
            CANCEL
          </Button>
          <Button type="submit" variant="primary">
            ADD OBJECTIVE
          </Button>
        </div>
      </form>
    </Modal>
  );
}

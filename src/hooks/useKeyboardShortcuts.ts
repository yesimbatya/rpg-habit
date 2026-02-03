import { useEffect } from 'react';
import { useUIStore } from '../stores/uiStore';
import type { NavView } from '../stores/uiStore';

const viewKeys: Record<string, NavView> = {
  '1': 'PLAYER',
  '2': 'QUEST LOG',
  '3': 'JOURNAL',
  '4': 'ACTIVITY',
  '5': 'GUILD',
  '6': 'CODEX',
};

export function useKeyboardShortcuts() {
  const {
    setActiveView,
    openAddQuestModal,
    openAddObjectiveModal,
    closeAddQuestModal,
    closeAddObjectiveModal,
    closeAddContractModal,
    isAddQuestModalOpen,
    isAddObjectiveModalOpen,
    isAddContractModalOpen,
  } = useUIStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        // Only allow Escape in inputs
        if (e.key !== 'Escape') {
          return;
        }
      }

      // Close modals with Escape
      if (e.key === 'Escape') {
        if (isAddQuestModalOpen) {
          closeAddQuestModal();
          return;
        }
        if (isAddObjectiveModalOpen) {
          closeAddObjectiveModal();
          return;
        }
        if (isAddContractModalOpen) {
          closeAddContractModal();
          return;
        }
      }

      // Don't process other shortcuts if a modal is open
      if (isAddQuestModalOpen || isAddObjectiveModalOpen || isAddContractModalOpen) {
        return;
      }

      // View navigation (1-6)
      if (viewKeys[e.key]) {
        e.preventDefault();
        setActiveView(viewKeys[e.key]);
        return;
      }

      // New quest (N)
      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        openAddQuestModal();
        return;
      }

      // New objective (O)
      if (e.key === 'o' || e.key === 'O') {
        e.preventDefault();
        openAddObjectiveModal();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    setActiveView,
    openAddQuestModal,
    openAddObjectiveModal,
    closeAddQuestModal,
    closeAddObjectiveModal,
    closeAddContractModal,
    isAddQuestModalOpen,
    isAddObjectiveModalOpen,
    isAddContractModalOpen,
  ]);
}

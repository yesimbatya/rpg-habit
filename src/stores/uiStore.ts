import { create } from 'zustand';

export type NavView = 'QUEST LOG' | 'JOURNAL' | 'ACTIVITY' | 'GUILD' | 'PLAYER' | 'CODEX';

interface UIState {
  activeView: NavView;
  isAddQuestModalOpen: boolean;
  isAddObjectiveModalOpen: boolean;
  isAddContractModalOpen: boolean;
}

interface UIActions {
  setActiveView: (view: NavView) => void;
  openAddQuestModal: () => void;
  closeAddQuestModal: () => void;
  openAddObjectiveModal: () => void;
  closeAddObjectiveModal: () => void;
  openAddContractModal: () => void;
  closeAddContractModal: () => void;
}

export const useUIStore = create<UIState & UIActions>((set) => ({
  activeView: 'PLAYER',
  isAddQuestModalOpen: false,
  isAddObjectiveModalOpen: false,
  isAddContractModalOpen: false,

  setActiveView: (view) => set({ activeView: view }),
  openAddQuestModal: () => set({ isAddQuestModalOpen: true }),
  closeAddQuestModal: () => set({ isAddQuestModalOpen: false }),
  openAddObjectiveModal: () => set({ isAddObjectiveModalOpen: true }),
  closeAddObjectiveModal: () => set({ isAddObjectiveModalOpen: false }),
  openAddContractModal: () => set({ isAddContractModalOpen: true }),
  closeAddContractModal: () => set({ isAddContractModalOpen: false }),
}));

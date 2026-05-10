import { create } from 'zustand';

interface GameState {
  // UI State
  activeSection: string | null;
  setActiveSection: (section: string | null) => void;
  
  // Game State
  carSpeed: number;
  setCarSpeed: (speed: number) => void;
  
  hasStarted: boolean;
  startGame: () => void;

  respawnTrigger: number;
  triggerRespawn: () => void;

  virtualKeys: {
    forward: boolean;
    backward: boolean;
    left: boolean;
    right: boolean;
    jump: boolean;
    brake: boolean;
  };
  setVirtualKey: (key: keyof GameState['virtualKeys'], value: boolean) => void;
}

export const useStore = create<GameState>((set) => ({
  activeSection: null,
  setActiveSection: (section) => set({ activeSection: section }),
  
  carSpeed: 0,
  setCarSpeed: (speed) => set({ carSpeed: speed }),
  
  hasStarted: false,
  startGame: () => set({ hasStarted: true }),

  respawnTrigger: 0,
  triggerRespawn: () => set((state) => ({ respawnTrigger: state.respawnTrigger + 1 })),

  virtualKeys: {
    forward: false,
    backward: false,
    left: false,
    right: false,
    jump: false,
    brake: false,
  },
  setVirtualKey: (key, value) => set((state) => ({
    virtualKeys: {
      ...state.virtualKeys,
      [key]: value
    }
  })),
}));

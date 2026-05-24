import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ThemeStore {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  ambientSoundEnabled: boolean;
  toggleAmbientSound: () => void;
  animationIntensity: 'low' | 'medium' | 'high';
  setAnimationIntensity: (intensity: 'low' | 'medium' | 'high') => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      isDarkMode: false,
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      ambientSoundEnabled: true,
      toggleAmbientSound: () => set((state) => ({ ambientSoundEnabled: !state.ambientSoundEnabled })),
      animationIntensity: 'medium',
      setAnimationIntensity: (intensity) => set({ animationIntensity: intensity }),
    }),
    {
      name: 'theme-storage',
    }
  )
);

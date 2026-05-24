import { create } from 'zustand';

type GuitarType = 'acoustic' | 'electric' | 'bass';

interface GuitarStore {
  guitarType: GuitarType;
  setGuitarType: (type: GuitarType) => void;
  favorites: string[];
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
}

export const useGuitarStore = create<GuitarStore>((set) => ({
  guitarType: 'acoustic',
  setGuitarType: (type) => set({ guitarType: type }),
  favorites: [],
  addFavorite: (id) => set((state) => ({ favorites: [...state.favorites, id] })),
  removeFavorite: (id) => set((state) => ({ 
    favorites: state.favorites.filter(fav => fav !== id) 
  })),
}));

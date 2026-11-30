import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { isRecord } from '../api/validators';

interface GameStore {
  favoriteIds: number[];
  toggleFavorite: (id: number) => void;
}

export const useGameStore = create<GameStore>()(
  persist(
    (set) => ({
      favoriteIds: [],
      toggleFavorite: (id) => set(({ favoriteIds }) => ({
        favoriteIds: favoriteIds.includes(id)
          ? favoriteIds.filter((item) => item !== id)
          : [...favoriteIds, id],
      })),
    }),
    {
      name: 'gmlist_wishlist',
      version: 1,
      partialize: ({ favoriteIds }) => ({ favoriteIds }),
      migrate: (stored) => ({
        favoriteIds: isRecord(stored) && Array.isArray(stored.favorites)
          ? [...new Set(stored.favorites.flatMap((game: unknown) =>
              isRecord(game) && typeof game.id === 'number' && Number.isInteger(game.id)
                ? [game.id]
                : [],
            ))]
          : [],
      }),
    },
  ),
);

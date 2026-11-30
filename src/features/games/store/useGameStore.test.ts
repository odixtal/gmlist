import { useGameStore } from './useGameStore';

const storageKey = 'gmlist_wishlist';

beforeEach(() => {
  useGameStore.setState(useGameStore.getInitialState(), true);
  localStorage.removeItem(storageKey);
});

test('сохраняет только ID игры и восстанавливает его из хранилища', async () => {
  useGameStore.getState().toggleFavorite(1);
  const stored = localStorage.getItem(storageKey);
  expect(stored).toBe(JSON.stringify({ state: { favoriteIds: [1] }, version: 1 }));

  useGameStore.setState(useGameStore.getInitialState(), true);
  localStorage.setItem(storageKey, stored ?? '');
  await useGameStore.persist.rehydrate();
  expect(useGameStore.getState().favoriteIds).toEqual([1]);

  useGameStore.getState().toggleFavorite(1);
  expect(useGameStore.getState().favoriteIds).toEqual([]);
});

test('переносит ID из вишлиста старого формата и удаляет дубликаты', async () => {
  localStorage.setItem(storageKey, JSON.stringify({
    state: { favorites: [{ id: 2 }, { id: 2 }, { id: '3' }, null] },
    version: 0,
  }));

  await useGameStore.persist.rehydrate();
  expect(useGameStore.getState().favoriteIds).toEqual([2]);
});

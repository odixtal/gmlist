import { queryOptions, useQuery } from '@tanstack/react-query';
import { fetchCatalogGame, fetchGames } from '../api/games';

export function catalogGameOptions(id: number) {
  return queryOptions({
    queryKey: ['catalog', 'game', id],
    queryFn: ({ signal }) => fetchCatalogGame(id, signal),
  });
}

export function useGamesQuery(search: string, enabled = true, genre = '') {
  return useQuery({
    enabled,
    queryKey: ['catalog', 'search', search, genre],
    queryFn: ({ signal }) => fetchGames(search, signal, genre),
  });
}

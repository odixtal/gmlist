import { queryOptions, useQuery } from '@tanstack/react-query';
import { fetchCatalogGame, fetchGames } from '../api/games';

export function catalogGameOptions(id: number) {
  return queryOptions({
    queryKey: ['catalog', 'game', id],
    queryFn: ({ signal }) => fetchCatalogGame(id, signal),
  });
}

export function useGamesQuery(search: string) {
  return useQuery({
    queryKey: ['catalog', 'search', search],
    queryFn: ({ signal }) => fetchGames(search, signal),
  });
}

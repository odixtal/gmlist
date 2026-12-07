import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createLibraryGame, deleteLibraryGame, fetchLibrary } from '../api/games';

export const libraryKey = ['library'] as const;

export function useLibrary() {
  return useQuery({
    queryKey: libraryKey,
    queryFn: ({ signal }) => fetchLibrary(signal),
  });
}

export function useCreateLibraryGame() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: createLibraryGame,
    onSuccess: () => client.invalidateQueries({ queryKey: libraryKey }),
  });
}

export function useDeleteLibraryGame() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: deleteLibraryGame,
    onSuccess: () => client.invalidateQueries({ queryKey: libraryKey }),
  });
}

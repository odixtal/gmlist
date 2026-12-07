import { apiClient } from './client';
import { isGame, isGameArray, isRecord } from './validators';
import type { CreateGameDto, Game } from '../types';

function readGame(data: unknown): Game {
  if (!isGame(data)) {
    throw new Error('Некорректный формат игры от API');
  }
  return data;
}

export async function fetchGames(search = '', signal?: AbortSignal, genre = ''): Promise<Game[]> {
  const response = await apiClient.get<unknown>('/catalog/games', {
    params: { page_size: 12, ...(search ? { search } : {}), ...(genre ? { genres: genre } : {}) },
    signal,
  });
  const data = response.data;
  if (!isRecord(data) || !isGameArray(data.results)) {
    throw new Error('Некорректный формат данных от API');
  }
  return data.results;
}

export async function fetchCatalogGame(id: number, signal?: AbortSignal): Promise<Game> {
  const { data } = await apiClient.get<unknown>(`/catalog/games/${id}`, { signal });
  return readGame(data);
}

export async function fetchLibrary(signal?: AbortSignal): Promise<Game[]> {
  const { data } = await apiClient.get<unknown>('/games', { signal });
  if (!isGameArray(data)) {
    throw new Error('Некорректный формат списка игр от API');
  }
  return data;
}

export async function createLibraryGame(game: CreateGameDto): Promise<Game> {
  const { data } = await apiClient.post<unknown>('/games', game);
  return readGame(data);
}

export async function deleteLibraryGame(id: number): Promise<void> {
  await apiClient.delete(`/games/${id}`);
}

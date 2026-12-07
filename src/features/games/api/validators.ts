import type { Game } from '../types';

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isGame(data: unknown): data is Game {
  return isRecord(data) &&
    typeof data.id === 'number' && Number.isInteger(data.id) &&
    (data.review == null || typeof data.review === 'string') &&
    typeof data.name === 'string' &&
    (typeof data.background_image === 'string' || data.background_image === null) &&
    typeof data.rating === 'number' && Number.isFinite(data.rating) &&
    (typeof data.released === 'string' || data.released === null);
}

export function isGameArray(data: unknown): data is Game[] {
  return Array.isArray(data) && data.every(isGame);
}

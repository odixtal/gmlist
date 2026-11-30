export interface Game {
  id: number;
  name: string;
  background_image: string | null;
  rating: number;
  released: string | null;
}

export type CreateGameDto = Omit<Game, 'id'>;
export type GamePreview = Pick<Game, 'name' | 'background_image'>;
export type GameDraft = Pick<Game, 'name'> & { rating: string };
export type GameDraftErrors = Partial<Record<keyof GameDraft, string>>;

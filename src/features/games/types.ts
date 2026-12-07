export interface Game {
  id: number;
  reviewRating?: number | null;
  review?: string | null;
  name: string;
  background_image: string | null;
  rating: number;
  released: string | null;
}

export type CreateGameDto = Omit<Game, 'id' | 'review' | 'reviewRating'>;
export type GamePreview = Pick<Game, 'name' | 'background_image'>;

import { useGameStore } from '@/features/games/store/useGameStore';
import { Button } from '@/shared/components/Button';

export function FavoriteButton({ gameId }: { gameId: number }) {
  const isFavorite = useGameStore((state) => state.favoriteIds.includes(gameId));
  const toggleFavorite = useGameStore((state) => state.toggleFavorite);

  return (
    <Button className="favorite-button" type="button" onClick={() => toggleFavorite(gameId)}>
      {isFavorite ? 'Удалить из вишлиста' : 'В избранное'}
    </Button>
  );
}

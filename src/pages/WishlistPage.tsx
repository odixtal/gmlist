import { useQueries } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { GameCard } from '@/features/games/components/GameCard';
import { FavoriteButton } from '@/features/games/components/FavoriteButton';
import { catalogGameOptions } from '@/features/games/hooks/useGamesQuery';
import { getErrorMessage } from '@/features/games/api/errors';
import { AsyncBoundary } from '@/shared/components/AsyncBoundary';
import { useGameStore } from '@/features/games/store/useGameStore';

export function WishlistPage() {
  const ids = useGameStore((state) => state.favoriteIds);
  const results = useQueries({ queries: ids.map(catalogGameOptions) });

  return (
    <>
      <div className="page-header"><h1>Вишлист</h1></div>
      {ids.length === 0 ? (
        <div className="empty-message">
          <p>В вишлисте пока нет игр.</p>
          <Link className="btn" to="/">Перейти в каталог</Link>
        </div>
      ) : (
        <div className="games-grid">
          {results.map(({ isPending, isFetching, error, data, refetch }, index) => {
            const id = ids[index];
            if (id === undefined) return null;
            const action = <FavoriteButton gameId={id} />;
            return (
              <div key={id}>
                <AsyncBoundary
                  state={isPending ? { status: 'loading' } : error
                    ? { status: 'error', error: getErrorMessage(error) }
                    : { status: 'success', data }}
                  onRetry={refetch}
                  isBusy={isFetching}
                  renderSuccess={(game) => <GameCard game={game} action={action} />}
                />
                {error && action}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

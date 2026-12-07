import { getErrorMessage } from '@/features/games/api/errors';
import { DeleteLibraryGameButton } from '@/features/games/components/DeleteLibraryGameButton';
import { Link } from 'react-router-dom';
import { GameForm } from '@/features/games/components/GameForm';
import { GameList } from '@/features/games/components/GameList';
import { useLibrary } from '@/features/games/hooks/useLibrary';
import { AsyncBoundary } from '@/shared/components/AsyncBoundary';

export function LibraryPage() {
  const library = useLibrary();

  return (
    <>
      <div className="page-header"><h1>Мои игры</h1></div>
      <GameForm />
      <AsyncBoundary
        state={library.isPending ? { status: 'loading' } : library.error
          ? { status: 'error', error: getErrorMessage(library.error) }
          : { status: 'success', data: library.data }}
        onRetry={library.refetch}
        isBusy={library.isFetching}
        renderSuccess={(games) => (
          <GameList games={games} renderAction={({ id, review }) => (
            <div className="library-card-actions">
              <Link className="btn review-link" to={`/library/${id}/review`}>
                {review ? 'Открыть рецензию' : 'Написать рецензию'}
              </Link>
              <DeleteLibraryGameButton gameId={id} />
            </div>
          )} />
        )}
      />
    </>
  );
}

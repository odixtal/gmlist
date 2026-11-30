import { getErrorMessage } from '@/features/games/api/errors';
import { DeleteLibraryGameButton } from '@/features/games/components/DeleteLibraryGameButton';
import { GameForm } from '@/features/games/components/GameForm';
import { GameList } from '@/features/games/components/GameList';
import { useCreateLibraryGame, useLibrary } from '@/features/games/hooks/useLibrary';
import { AsyncBoundary } from '@/shared/components/AsyncBoundary';

export function LibraryPage() {
  const library = useLibrary();
  const createGame = useCreateLibraryGame();

  return (
    <>
      <div className="page-header"><h1>Мои игры</h1></div>
      <GameForm
        onCreate={async (game) => { await createGame.mutateAsync(game); }}
        isSaving={createGame.isPending}
        error={createGame.error ? getErrorMessage(createGame.error) : null}
      />
      <AsyncBoundary
        state={library.isPending ? { status: 'loading' } : library.error
          ? { status: 'error', error: getErrorMessage(library.error) }
          : { status: 'success', data: library.data }}
        onRetry={library.refetch}
        isBusy={library.isFetching}
        renderSuccess={(games) => (
          <GameList games={games} renderAction={({ id }) => <DeleteLibraryGameButton gameId={id} />} />
        )}
      />
    </>
  );
}

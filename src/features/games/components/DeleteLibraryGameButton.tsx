import { Button } from '@/shared/components/Button';
import { getErrorMessage } from '../api/errors';
import { useDeleteLibraryGame } from '../hooks/useLibrary';

export function DeleteLibraryGameButton({ gameId }: { gameId: number }) {
  const { mutate, isPending, error } = useDeleteLibraryGame();

  return (
    <div className="library-delete-action">
      <Button type="button" onClick={() => mutate(gameId)} disabled={isPending}>
        {isPending ? 'Удаление…' : 'Удалить из моих игр'}
      </Button>
      {error && <p className="field-error" role="alert">{getErrorMessage(error)}</p>}
    </div>
  );
}

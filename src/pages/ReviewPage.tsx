import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ReviewEditor } from '@/features/reviews/ReviewEditor';
import { useLibrary } from '@/features/games/hooks/useLibrary';
import { getErrorMessage } from '@/features/games/api/errors';

export function ReviewPage() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const editing = params.get('mode') === 'edit';
  const library = useLibrary();
  const game = library.data?.find(item => item.id === Number(id));

  return (
    <section className="review-page">
      <Link to="/library" className="back-link">← Мои игры</Link>
      {library.isPending ? <p role="status">Загрузка игры…</p>
        : library.error ? <p role="alert">{getErrorMessage(library.error)} <button className="btn" onClick={() => library.refetch()}>Повторить</button></p>
        : game ? <>
          <header className="review-heading">
            {game.background_image && <img src={game.background_image} alt="" />}
            <h1>{game.name}</h1>
          </header>
          {game.review && !editing ? (
            <article className="review-summary">
              <h2>Личная рецензия</h2>
              {game.reviewRating != null && <strong>Моя оценка · {game.reviewRating}/5</strong>}
              <p>{game.review}</p>
              <Link className="btn btn-primary" to="?mode=edit">Редактировать рецензию</Link>
            </article>
          ) : <ReviewEditor key={game.id} game={game} />}
        </> : <h1>Игра не найдена</h1>}
    </section>
  );
}

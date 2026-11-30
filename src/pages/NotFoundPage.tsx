import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="empty-message">
      <h1>Страница не найдена</h1>
      <Link to="/" className="btn">Вернуться в каталог</Link>
    </div>
  );
}

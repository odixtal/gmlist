import type { Game, GamePreview } from '../types';
import type { ReactNode } from 'react';

function GameCover({ name, background_image }: GamePreview) {
  return (
    <div className="game-cover">
      {background_image && <img src={background_image} alt={name} loading="lazy" decoding="async" />}
    </div>
  );
}

export function GameCard({ game, action }: { game: Game; action?: ReactNode }) {
  return (
    <article className="game-card">
      <GameCover name={game.name} background_image={game.background_image} />
      <div className="game-info">
        <h2>{game.name}</h2>
        <div className="game-meta">
          <span>Рейтинг {game.rating}</span>
          <span>{game.released ?? 'Дата не объявлена'}</span>
        </div>
        {action}
      </div>
    </article>
  );
}

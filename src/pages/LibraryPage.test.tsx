import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { apiClient } from '@/features/games/api/client';
import { MemoryRouter } from 'react-router-dom';
import { LibraryPage } from './LibraryPage';

jest.mock('@/features/games/api/client', () => ({
  apiClient: { get: jest.fn(), post: jest.fn(), delete: jest.fn() },
}));

test('показывает ошибку записи, сохраняет форму и обновляет список после повтора', async () => {
  const user = userEvent.setup();
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const get = jest.mocked(apiClient.get);
  const post = jest.mocked(apiClient.post);
  const game = { id: 1, name: 'Portal', rating: 4.5, released: null, background_image: null };
  get.mockResolvedValueOnce({ data: [] }).mockResolvedValueOnce({ data: { results: [game] } }).mockResolvedValueOnce({ data: [game] });
  post.mockRejectedValueOnce(new Error('Сервис недоступен')).mockResolvedValueOnce({ data: game });

  const view = render(<QueryClientProvider client={client}><MemoryRouter><LibraryPage /></MemoryRouter></QueryClientProvider>);
  try {
    await screen.findByText('Игры не найдены');
    await user.type(screen.getByRole('searchbox'), game.name);
    const save = await screen.findByRole('button', { name: 'Добавить в мои игры' });
    await user.click(save);

    expect(await screen.findByRole('alert')).toHaveTextContent('Сервис недоступен');
    expect(screen.getByRole('searchbox')).toHaveValue(game.name);
    await user.click(save);

    expect(await screen.findByRole('link', { name: 'Написать рецензию' })).toBeVisible();
    expect(get).toHaveBeenCalledTimes(3);
    expect(post).toHaveBeenLastCalledWith('/games', {
      name: game.name, rating: 4.5, released: null, background_image: null,
    });
  } finally {
    view.unmount();
    client.clear();
    jest.resetAllMocks();
  }
});

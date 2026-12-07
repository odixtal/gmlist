import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { apiClient } from '@/features/games/api/client';
import { HomePage } from './HomePage';

jest.mock('@/features/games/api/client', () => ({
  apiClient: { get: jest.fn() },
}));

test('показывает загрузку, ошибку, повтор и пустой каталог', async () => {
  const user = userEvent.setup();
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const get = jest.mocked(apiClient.get);
  get.mockRejectedValueOnce(new Error('Каталог недоступен'))
    .mockResolvedValueOnce({ data: { results: [] } });

  const view = render(<QueryClientProvider client={client}><MemoryRouter><HomePage /></MemoryRouter></QueryClientProvider>);
  try {
    expect(screen.getByRole('status', { name: 'Загрузка игр' })).toBeVisible();
    expect(await screen.findByRole('alert')).toHaveTextContent('Каталог недоступен');
    await user.click(screen.getByRole('button', { name: 'Повторить' }));
    expect(await screen.findByText('Игры не найдены')).toBeVisible();
    expect(get).toHaveBeenCalledTimes(2);
  } finally {
    view.unmount();
    client.clear();
    jest.resetAllMocks();
  }
});

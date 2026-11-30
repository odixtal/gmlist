import { createLibraryGame, fetchGames } from './games';
import { apiClient } from './client';

jest.mock('./client', () => ({
  apiClient: { get: jest.fn(), post: jest.fn() },
}));

const get = jest.mocked(apiClient.get);
const post = jest.mocked(apiClient.post);

beforeEach(() => {
  jest.resetAllMocks();
});

describe('fetchGames', () => {
  test('передаёт поисковую строку и возвращает игры из ответа', async () => {
    const game = { id: 1, name: 'The Witcher', background_image: null, rating: 5, released: null };
    get.mockResolvedValueOnce({ data: { results: [game] } });

    await expect(fetchGames('witcher')).resolves.toEqual([game]);
    expect(get).toHaveBeenCalledWith('/catalog/games', expect.objectContaining({
      params: { page_size: 12, search: 'witcher' },
    }));
  });

  test('принимает пустой ответ', async () => {
    get.mockResolvedValueOnce({ data: { results: [] } });
    await expect(fetchGames()).resolves.toEqual([]);
  });

  test('отклоняет ответ с неверной структурой', async () => {
    get.mockResolvedValueOnce({ data: { results: [{ name: 'Only name' }] } });
    await expect(fetchGames()).rejects.toThrow('Некорректный формат данных от API');
  });

  test('передаёт ошибку запроса', async () => {
    get.mockRejectedValueOnce(new Error('Offline'));
    await expect(fetchGames()).rejects.toThrow('Offline');
  });
});

describe('createLibraryGame', () => {
  const draft = { name: 'Portal', background_image: null, rating: 4.5, released: null };

  test('отправляет данные игры и возвращает запись сервера', async () => {
    const record = { id: 12, ...draft };
    post.mockResolvedValueOnce({ data: record });

    await expect(createLibraryGame(draft)).resolves.toEqual(record);
    expect(post).toHaveBeenCalledWith('/games', draft);
  });

  test('передаёт ошибку сохранения', async () => {
    post.mockRejectedValueOnce(new Error('Server error'));
    await expect(createLibraryGame(draft)).rejects.toThrow('Server error');
  });
});

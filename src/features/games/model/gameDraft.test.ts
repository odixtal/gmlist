import { parseGameDraft } from './gameDraft';

test('преобразует строковый рейтинг и обрезает пробелы в названии', () => {
  expect(parseGameDraft({ name: '  Portal  ', rating: '4.5' })).toEqual({
    status: 'valid',
    data: { name: 'Portal', rating: 4.5, released: null, background_image: null },
  });
});

test('проверяет пустые поля', () => {
  expect(parseGameDraft({ name: ' ', rating: '' })).toEqual({
    status: 'invalid',
    errors: { name: expect.any(String), rating: expect.any(String) },
  });
});

test.each(['-1', '6', 'oops', 'Infinity'])('отклоняет неверный рейтинг %s', (rating) => {
  expect(parseGameDraft({ name: 'Portal', rating })).toEqual({
    status: 'invalid',
    errors: { rating: expect.any(String) },
  });
});

test.each(['0', '5'])('принимает граничный рейтинг %s', (rating) => {
  expect(parseGameDraft({ name: 'Portal', rating })).toMatchObject({
    status: 'valid',
    data: { rating: Number(rating) },
  });
});

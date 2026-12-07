import { canSaveReview } from './review';

test('разрешает только изменённый текст допустимой длины', () => {
  expect(canSaveReview('  ', null)).toBe(false);
  expect(canSaveReview(' Игра понравилась ', 'Игра понравилась')).toBe(false);
  expect(canSaveReview('Новая версия', 'Первая версия')).toBe(true);
  expect(canSaveReview('а'.repeat(2000), null)).toBe(true);
  expect(canSaveReview('а'.repeat(2001), null)).toBe(false);
});

test('разрешает изменить только оценку', () => {
  expect(canSaveReview('Portal', 'Portal', 5, 4)).toBe(true);
  expect(canSaveReview('Portal', 'Portal', 4, 4)).toBe(false);
});

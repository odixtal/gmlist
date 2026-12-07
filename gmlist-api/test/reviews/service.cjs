const { test } = require('node:test');
const assert = require('node:assert/strict');
const { GamesService } = require('../../dist/games/games.service');

test('сохраняет нормализованный текст только для указанной игры', async () => {
  const service = new GamesService({ update: async (criteria, fields) => {
    assert.deepEqual(criteria, { id: 7 });
    assert.deepEqual(fields, { review: 'Portal' });
    return { affected: 1 };
  } });
  assert.deepEqual(await service.saveReview(7, ' Portal '), { review: 'Portal' });
});

test('отклоняет некорректный текст до обращения к БД', async () => {
  const service = new GamesService({});
  for (const text of [undefined, 12, '  ', 'а'.repeat(2001)]) {
    await assert.rejects(service.saveReview(1, text), error => error.getStatus() === 400);
  }
});

test('сообщает об отсутствующей игре', async () => {
  const service = new GamesService({ update: async () => ({ affected: 0 }) });
  await assert.rejects(service.saveReview(1, 'Portal'), error => error.getStatus() === 404);
});

test('обновляет личную оценку вместе с текстом и проверяет диапазон', async () => {
  const service = new GamesService({ update: async (_, fields) => {
    assert.deepEqual(fields, { review: 'Portal', reviewRating: 4.5 });
    return { affected: 1 };
  } });
  await service.saveReview(1, 'Portal', 4.5);
  for (const rating of [-0.1, 5.1, NaN, Infinity, '4']) {
    await assert.rejects(service.saveReview(1, 'Portal', rating), error => error.getStatus() === 400);
  }
});

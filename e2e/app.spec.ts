import { test, expect } from '@playwright/test';

const game = {
  id: 42,
  name: 'The Witcher 3',
  background_image: null,
  rating: 4.9,
  released: '2015-05-18',
};

test('ищет игру, сохраняет ID в вишлист и повторно использует кеш каталога', async ({ page }) => {
  let searchRequests = 0;
  await page.route('**/api/catalog/games?*', async (route) => {
    const search = new URL(route.request().url()).searchParams.get('search');
    if (search === 'Witcher') searchRequests += 1;
    await route.fulfill({ json: { results: search === 'Witcher' ? [game] : [] } });
  });
  await page.route(`**/api/catalog/games/${game.id}`, (route) => route.fulfill({ json: game }));

  await page.goto('/');
  await expect(page.getByText('Игры не найдены')).toBeVisible();
  await page.getByRole('searchbox').fill('Witcher');

  const card = page.getByRole('article').filter({ hasText: game.name });
  await card.getByRole('button', { name: 'В избранное' }).click();
  await page.getByRole('link', { name: 'Вишлист 1' }).click();
  await expect(page).toHaveURL(/\/wishlist$/);
  await expect(card).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL('/');
  await expect(card).toBeVisible();
  await page.goForward();
  await expect(card).toBeVisible();
  expect(searchRequests).toBe(1);

  await page.reload();
  await expect(card).toBeVisible();
  await card.getByRole('button', { name: 'Удалить из вишлиста' }).click();
  await expect(page.getByText('В вишлисте пока нет игр.')).toBeVisible();
});

test('показывает загрузку, ошибку, повтор и пустой результат', async ({ page }) => {
  let requests = 0;
  let releaseRequest: () => void = () => {};
  const pending = new Promise<void>((resolve) => { releaseRequest = resolve; });
  await page.route('**/api/catalog/games?*', async (route) => {
    requests += 1;
    if (requests === 1) {
      await pending;
      await route.fulfill({ status: 503 });
      return;
    }
    await route.fulfill({ json: { results: [] } });
  });

  await page.goto('/');
  try {
    await expect(page.getByRole('status', { name: 'Загрузка игр' })).toBeVisible();
  } finally {
    releaseRequest();
  }

  await expect(page.getByRole('alert')).toContainText('503');
  await page.getByRole('button', { name: 'Повторить' }).click();
  await expect(page.getByText('Игры не найдены')).toBeVisible();
});

test('проверяет форму, сохраняет запись в SQLite и удаляет её', async ({ page }) => {
  await page.goto('/library');
  const title = 'Portal Playwright';
  const create = page.getByRole('button', { name: 'Сохранить', exact: true });
  const card = page.getByRole('article').filter({ hasText: title });

  await create.click();
  await expect(page.getByText('Укажите рейтинг от 0 до 5.')).toBeVisible();

  await page.getByLabel('Название').fill(title);
  await page.getByLabel('Рейтинг').fill('4.5');

  let releaseRequest: () => void = () => {};
  const pending = new Promise<void>((resolve) => { releaseRequest = resolve; });
  let writes = 0;
  await page.route('**/api/games', async (route) => {
    if (route.request().method() !== 'POST') return route.continue();
    writes += 1;
    if (writes === 1) {
      await pending;
      return route.fulfill({ status: 503 });
    }
    return route.continue();
  });

  await create.click();
  try {
    await expect(page.getByRole('button', { name: 'Сохранение…' })).toBeDisabled();
  } finally {
    releaseRequest();
  }
  await expect(page.getByRole('alert')).toContainText('503');
  await expect(page.getByLabel('Название')).toHaveValue(title);

  const created = page.waitForResponse((response) =>
    response.url().endsWith('/api/games') && response.request().method() === 'POST' && response.status() === 201,
  );
  await create.click();
  await created;
  await expect(card.getByRole('heading', { name: title })).toBeVisible();

  await page.reload();
  await expect(card).toBeVisible();
  await card.getByRole('button', { name: 'Удалить из моих игр' }).click();
  await expect(page.getByText('Игры не найдены')).toBeVisible();
});

test('обрабатывает неизвестный адрес', async ({ page }) => {
  await page.goto('/missing');
  await expect(page.getByRole('heading', { name: 'Страница не найдена' })).toBeVisible();
});

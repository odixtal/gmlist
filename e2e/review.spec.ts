import { expect, test } from '@playwright/test';

test('создаёт рецензию, редактирует и читает её после перезагрузки', async ({ page, request }) => {
  const response = await request.post('/api/games', { data: { name: 'Portal RGR', rating: 5 } });
  expect(response.ok()).toBeTruthy();
  const { id } = await response.json();
  try {
    await page.goto('/library');
    const card = page.getByRole('article').filter({ hasText: 'Portal RGR' });
    await card.getByRole('link', { name: 'Написать рецензию' }).click();
    await expect(page).toHaveURL(new RegExp(`/library/${id}/review$`));
    const field = page.getByLabel('Личная рецензия');
    const save = page.getByRole('button', { name: 'Сохранить рецензию' });
    await expect(save).toBeDisabled();
    await page.getByLabel('Моя оценка от 0 до 5').fill('4.5');
    await field.fill('Интересные головоломки.');
    await save.click();
    await expect(card.getByText('Интересные головоломки.', { exact: true })).toHaveCount(0);
    await card.getByRole('link', { name: 'Открыть рецензию' }).click();
    await expect(page.getByText('Интересные головоломки.', { exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'Редактировать рецензию' }).click();
    await expect(field).toHaveValue('Интересные головоломки.');
    await expect(page.getByLabel('Моя оценка от 0 до 5')).toHaveValue('4.5');
    await field.fill('Особенно понравился финал.');
    await save.click();
    await card.getByRole('link', { name: 'Открыть рецензию' }).click();
    await page.reload();
    await expect(page.getByText('Моя оценка · 4.5/5')).toBeVisible();
    await expect(page.getByText('Особенно понравился финал.', { exact: true })).toBeVisible();
  } finally {
    await request.delete(`/api/games/${id}`);
  }
});

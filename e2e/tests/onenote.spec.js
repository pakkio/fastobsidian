// The OneNote layout: folders as sections, notes as pages, pages open in the editor and save themselves.
const { test, expect } = require('@playwright/test');

const api = (request, method, url, data) =>
  request.fetch(url, { method, headers: { 'X-Explorer': '1', 'Content-Type': 'application/json' }, data });
const saved = async (request, id) => (await (await api(request, 'GET', '/api/note?id=' + encodeURIComponent(id))).json()).raw;

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#vname')).toHaveText(/fo-e2e-/);
  await page.evaluate(() => localStorage.removeItem('fo-one-sec'));
  await page.click('#oneBtn');
  await expect(page.locator('body')).toHaveClass(/\bone\b/);
});

test('sections list the folders and pages list their notes', async ({ page }) => {
  const secs = page.locator('#oneSecList .one-sec');
  await expect(secs.filter({ hasText: 'Projects' })).toBeVisible();
  await expect(secs.filter({ hasText: 'Ideas' })).toBeVisible();
  await expect(page.locator('#side')).toBeHidden();
  await secs.filter({ hasText: 'Ideas' }).click();
  const pages = page.locator('#onePgList .one-pg');
  await expect(pages).toHaveCount(2);
  await expect(pages.first()).toContainText('Note Linking');
  // the first page of a section opens in the editor, with a OneNote page title
  await expect(page).toHaveURL(/#e\/Ideas(%2F|\/)Note(%20| )Linking$/);
  await expect(page.locator('#onTitle')).toHaveText('Note Linking');
  await expect(pages.first()).toHaveClass(/\bon\b/);
});

test('the layout choice is remembered and Alt+L switches back', async ({ page }) => {
  await page.reload();
  await expect(page.locator('body')).toHaveClass(/\bone\b/);
  await page.keyboard.press('Alt+l');
  await expect(page.locator('body')).not.toHaveClass(/\bone\b/);
  await expect(page.locator('#side')).toBeVisible();
});

test('a new page saves itself without a Save button', async ({ page, request }) => {
  await page.locator('#oneSecList .one-sec', { hasText: 'Projects' }).click();
  page.once('dialog', d => d.accept('Meeting notes'));
  await page.click('#oneAddPg');
  await expect(page).toHaveURL(/#e\/Projects(%2F|\/)Meeting(%20| )notes$/);
  await expect(page.locator('#onePgList .one-pg.on')).toContainText('Meeting notes');
  await expect(page.locator('#edsave')).toBeHidden();
  await expect.poll(() => page.evaluate(() => document.activeElement && document.activeElement.classList.contains('lv-ta'))).toBe(true);
  await page.keyboard.type('Agenda for today');
  await expect.poll(() => saved(request, 'Projects/Meeting notes'), { timeout: 8000 }).toBe('Agenda for today');
  // switching page right after typing still writes the text, without a "discard changes?" prompt
  let asked = false; page.on('dialog', d => { asked = true; d.dismiss(); });
  await page.keyboard.type(' and tomorrow');
  await page.locator('#onePgList .one-pg', { hasText: 'Roadmap' }).click();
  await expect(page).toHaveURL(/#e\/Projects(%2F|\/)Roadmap$/);
  await expect.poll(() => saved(request, 'Projects/Meeting notes')).toBe('Agenda for today and tomorrow');
  expect(asked).toBe(false);
});

test('search lists matching pages across sections', async ({ page }) => {
  await page.keyboard.press('Control+e');
  await expect(page.locator('#oq')).toBeFocused();
  await page.keyboard.type('atomic notes');
  await expect(page.locator('#onePgH')).toHaveText('Search results');
  await expect(page.locator('#onePgList')).toContainText('Zettelkasten');
  await page.keyboard.press('Escape');
  await expect(page.locator('#onePgH')).not.toHaveText('Search results');
});

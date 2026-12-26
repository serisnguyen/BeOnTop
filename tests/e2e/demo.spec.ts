import { test, expect, type Page } from '@playwright/test';
const shot = (file: string) => `docs/screenshots/${file}.png`;
const nav = async (page: Page, index: number) => { await page.locator('aside nav button').nth(index).click(); };
const start = async (page: Page) => {
  await page.goto('/'); await page.getByTestId('start-demo').click();
  await expect(page.getByTestId('app-shell')).toBeVisible();
};
// Screenshots are captured from real rendered UI, using the built-in synthetic demo profile.
test('desktop dashboard and all primary navigation', async ({page}) => {
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await start(page);
  await expect(page.getByText('Demo User').first()).toBeVisible();
  await page.screenshot({path:shot('dashboard'),animations:'disabled'});
  for (const i of [1,2,3,4,5,6,0]) { await nav(page,i); await page.waitForTimeout(350); await expect(page.getByTestId('app-shell')).toBeVisible(); }
  expect(errors).toEqual([]);
});
test('offline message review, saved history and reload persistence', async ({page}) => {
  await start(page); await nav(page,2);
  await page.locator('textarea').fill('Vui lòng chuyển tiền gấp để xác minh tài khoản.');
  await page.getByTestId('analyze-message').click();
  await expect(page.getByText(/Ngoại tuyến:/).first()).toBeVisible();
  await page.screenshot({path:shot('message-review'),animations:'disabled'});
  await page.getByTestId('message-history').click();
  await expect(page.getByText(/Vui lòng chuyển tiền gấp/).first()).toBeVisible();
  await page.reload(); await expect(page.getByTestId('app-shell')).toBeVisible();
  const persisted = await page.evaluate(() => JSON.parse(localStorage.getItem('truthshield_profile_cache') || '{}'));
  expect(persisted.messageHistory).toHaveLength(1);
  expect(persisted.usage.messageScans).toBe(1);
});
test('unknown lookup does not fabricate reputation', async ({page}) => {
  await start(page); await nav(page,1);
  await page.locator('input[type=tel]').fill('1234567890');
  await page.getByTestId('lookup-submit').click();
  await expect(page.getByText('Không có dữ liệu mẫu cho số này.', {exact:false})).toBeVisible();
});
test('offline chat responds and media view renders', async ({page}) => {
  await start(page); await nav(page,3);
  await page.getByTestId('chat-input').fill('Có người yêu cầu chuyển tiền');
  await page.getByTestId('send-chat').click();
  await expect(page.getByText(/Tuyệt đối không chuyển tiền/).first()).toBeVisible();
  await nav(page,4); await expect(page.getByRole('heading', {name:'Deepfake Scanner'})).toBeVisible(); await expect(page.locator('input[type=file]')).toBeAttached();
  await page.screenshot({path:shot('media-review'),animations:'disabled'});
  // Test success UI with a deterministic stub, not a real Gemini response.
  await page.route('**/api/ai', route => route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({text:'Mẫu kiểm thử: chưa đủ dữ liệu để xác minh.'})}));
  await page.locator('input[type=file]').setInputFiles({name:'synthetic.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/PFEAAAAASUVORK5CYII=','base64')});
  await page.getByTestId('analyze-media').click();
  await expect(page.getByText('Nhận định AI (chưa xác minh)')).toBeVisible();
  await expect(page.getByText(/Mẫu kiểm thử: chưa đủ dữ liệu/)).toBeVisible();
});
test('mobile dashboard and senior mode', async ({page}) => {
  await page.setViewportSize({width:390,height:844}); await start(page);
  await page.screenshot({path:shot('mobile-dashboard'),animations:'disabled'});
  await page.getByRole('button',{name:'Cá nhân',exact:true}).click();
  await page.getByTestId('senior-mode').click();
  await expect(page.getByTestId('app-shell')).toHaveAttribute('data-senior-mode','true');
});

test('simulated call can be dismissed and demo session can be reset', async ({page}) => {
  await start(page); await page.getByTestId('simulate-scam-call').click();
  const decline = page.getByTestId('decline-call');
  const dismiss = page.getByTestId('dismiss-call');
  await expect(decline.or(dismiss).first()).toBeVisible();
  if (await decline.isVisible()) await decline.click(); else await dismiss.click();
  await expect(decline).not.toBeVisible();
  await nav(page,6); page.on('dialog', d => d.accept());
  await page.getByTestId('logout').click();
  await expect(page.getByTestId('start-demo')).toBeVisible();
  const profile = await page.evaluate(() => localStorage.getItem('truthshield_profile_cache'));
  expect(profile).toBeNull();
});

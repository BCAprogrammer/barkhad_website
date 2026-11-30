export default async function run(page, ui) {
  await page.waitForSelector('#list .channel');
  const before = await page.evaluate(() => document.querySelectorAll('.ch-badge').length);
  const checkbox = page.locator('#hide-restricted');
  await checkbox.uncheck();
  await page.waitForTimeout(300);
  const after = await page.evaluate(() => document.querySelectorAll('.ch-badge').length);
  return { before, after };
}

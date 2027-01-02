import { expect, test } from "@playwright/test";
import type { Locator } from "@playwright/test";
import { communities, links, privateSide, profile, publicSide } from "../src/data/profile";

const hrefs = (anchors: Locator) =>
  anchors.evaluateAll((list) => list.map((a) => a.getAttribute("href")));

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("名前とひとことが出る", async ({ page }) => {
  const { tagline, name, id, lead } = profile;
  await expect(page.locator("h1")).toHaveText(name);
  await expect(page.locator(".id")).toHaveText(id);
  await expect(page.locator(".lead p")).toHaveText(lead);
  await expect(page.locator(".tagline")).toHaveText(tagline.text ? [tagline.text] : []);
  expect(await hrefs(page.locator(".tagline a"))).toStrictEqual(
    tagline.text && tagline.href ? [tagline.href] : [],
  );
});

test("タイルが順に出る", async ({ page }) => {
  const tiles = page.locator("main > ul > li > a");
  await expect(tiles).toHaveText(links.map(({ label }) => label));
  expect(await hrefs(tiles)).toStrictEqual(links.map(({ href }) => href));
  expect(
    await tiles.evaluateAll((list) => list.map((a) => a.querySelector("svg") !== null)),
  ).toStrictEqual(links.map(({ icon }) => Boolean(icon)));
});

test("主催が順に出る", async ({ page }) => {
  const { title, items } = communities;
  const cards = page
    .locator("section")
    .filter({ has: page.getByRole("heading", { name: title, exact: true }) })
    .locator("li > a");
  await expect(cards.locator(".name")).toHaveText(items.map(({ name }) => name));
  await expect(cards.locator(".description")).toHaveText(
    items.map(({ description }) => description),
  );
  expect(await hrefs(cards)).toStrictEqual(items.map(({ href }) => href));
  expect(
    await cards.evaluateAll((list) => list.map((a) => a.querySelector("img") !== null)),
  ).toStrictEqual(items.map(({ logo }) => Boolean(logo)));
});

for (const [name, { title, items }] of Object.entries({ publicSide, privateSide })) {
  test(`${name} が順に出る`, async ({ page }) => {
    const section = page
      .locator("section")
      .filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    await expect(section.locator("li")).toHaveText(items);
  });
}

test("見出しは中身のあるセクションにだけ出る", async ({ page }) => {
  // セクションの順番は index.astro で入れ替えるので、順は見ない
  const titles = [communities, publicSide, privateSide]
    .filter(({ items }) => items.length > 0)
    .map(({ title }) => title);
  const shown = await page.locator("h2").allTextContents();
  expect(shown.toSorted()).toStrictEqual(titles.toSorted());
  await expect(page.locator("section")).toHaveCount(titles.length);
  await expect(page.locator("main > ul")).toHaveCount(links.length > 0 ? 1 : 0);
  await expect(page.locator("ul:empty")).toHaveCount(0);
});

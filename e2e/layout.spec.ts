import { expect, test } from "@playwright/test";
import { links } from "../src/data/profile";

const home = "/";
const notFound = "/missing";

for (const path of [home, notFound]) {
  for (const width of [320, 375, 1280]) {
    test(`${path} は幅 ${width}px で横にはみ出さない`, async ({ page }) => {
      await page.setViewportSize({ width, height: 667 });
      await page.goto(path);
      // iPhone では、はみ出すと表示の幅のほうが広がる
      expect(
        await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]),
      ).toStrictEqual([width, width]);
    });
  }

  test(`${path} のリンクの押せる高さが 24px 以上ある`, async ({ page }) => {
    await page.goto(path);
    const heights = await page
      .locator("a")
      .evaluateAll((list) =>
        list.flatMap((a) => Array.from(a.getClientRects(), ({ height }) => height)),
      );
    expect(heights.filter((height) => height < 24)).toStrictEqual([]);
  });
}

test("375x667 の最初の画面にタイルが収まる", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(home);
  const bottoms = await page
    .locator("main > ul > li")
    .evaluateAll((list) => list.map((li) => li.getBoundingClientRect().bottom));
  expect(bottoms).toHaveLength(links.length);
  expect(bottoms.filter((bottom) => bottom > 667)).toStrictEqual([]);
});

// getComputedStyle は sRGB の色を rgb() で返す
const luminance = (color: string) => {
  if (!/^rgb\(\d+, \d+, \d+\)$/u.test(color)) {
    throw new Error(`rgb() でない色はコントラストを計算できない: ${color}`);
  }
  const [r = 0, g = 0, b = 0] = Array.from(color.matchAll(/\d+/gu), ([value]) => {
    const s = Number(value) / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (one: string, other: string) => {
  const [dark = 0, light = 0] = [luminance(one), luminance(other)].toSorted((a, b) => a - b);
  return (light + 0.05) / (dark + 0.05);
};

for (const colorScheme of ["light", "dark"] as const) {
  test(`${colorScheme} でタイルのアイコンが背景と見分けられる`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto(home);
    const icons = await page.locator("main > ul a:has(svg)").evaluateAll((tiles) =>
      tiles.map((tile) => ({
        background: getComputedStyle(tile).backgroundColor,
        colors: [...tile.querySelectorAll("svg *")]
          .filter((element) => element instanceof SVGGeometryElement)
          .flatMap((shape) => [getComputedStyle(shape).fill, getComputedStyle(shape).stroke])
          .filter((color) => color !== "none"),
      })),
    );
    expect(icons).toHaveLength(links.filter(({ icon }) => icon).length);
    for (const { background, colors } of icons) {
      expect(colors).not.toHaveLength(0);
      for (const color of colors) {
        expect(contrast(color, background), `${color} と ${background}`).toBeGreaterThanOrEqual(3);
      }
    }
  });
}

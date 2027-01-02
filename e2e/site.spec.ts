import { expect, test } from "@playwright/test";
import { communities, profile } from "../src/data/profile";

test("画像がすべて読める", async ({ page, request }) => {
  await page.goto("/");
  const images = page.locator("img");
  await expect(images).toHaveCount(1 + communities.items.filter(({ logo }) => logo).length);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }

  // 画面の密度に合わず、ブラウザが選ばなかった画像と favicon
  const urls = await page.evaluate(() => [
    ...Array.from(document.images, ({ srcset }) =>
      srcset.split(", ").map((s) => s.split(" ")[0] ?? ""),
    ).flat(),
    ...Array.from(document.querySelectorAll<HTMLLinkElement>("link[rel=icon]"), ({ href }) => href),
  ]);
  for (const url of urls) {
    const response = await request.get(url);
    expect(response.status(), url).toBe(200);
    expect(response.headers()["content-type"], url).toMatch(/^image\//u);
  }
});

test("外部への通信・script・コンソールのエラーがない", async ({ page, baseURL }) => {
  const requests: URL[] = [];
  const errors: string[] = [];
  page.on("request", (request) => requests.push(new URL(request.url())));
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });
  await page.route(
    (url) => url.origin !== baseURL,
    (route) => route.abort(),
  );
  await page.goto("/", { waitUntil: "networkidle" });
  expect(requests.length).toBeGreaterThan(0);
  expect(requests.filter(({ origin }) => origin !== baseURL).map(String)).toStrictEqual([]);
  expect(errors).toStrictEqual([]);
  await expect(page.locator("script")).toHaveCount(0);
});

for (const path of ["/missing", "/missing/deep"]) {
  test(`${path} は 404 になり、トップへ戻れる`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toBeVisible();
    await page.locator('a[href="/"]').click();
    await expect(page).toHaveURL("/");
    await expect(page.locator("h1")).toHaveText(profile.name);
  });
}

for (const { path, status } of [
  { path: "/", status: 200 },
  { path: "/missing", status: 404 },
]) {
  test(`${path} の応答にセキュリティ用のヘッダーが付く`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(status);
    expect(response.headers()).toMatchObject({
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
      "content-security-policy": "frame-ancestors 'none'",
    });
  });
}

test("検索結果と SNS のカードに出るものが入っている", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/\S/u);
  for (const selector of ['meta[name="description"]', 'meta[property="og:description"]']) {
    await expect(page.locator(selector)).toHaveAttribute("content", profile.description);
  }
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /\S/u);
  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  // 絶対 URL でないと new URL が例外を投げる
  const response = await request.get(new URL(image ?? "").pathname);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toBe("image/jpeg");
});

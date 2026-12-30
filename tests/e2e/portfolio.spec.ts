import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects, categories } from "../../src/content/projects";
import { mergeSortFrames } from "../../src/lib/sorting";

test("content invariants and sorting algorithm", async () => {
  expect(projects).toHaveLength(12);
  expect(new Set(projects.map((p) => p.slug)).size).toBe(12);
  expect(projects.map((p) => p.slug)).toEqual([
    "nutrition-deficiency-detection",
    "early-disease-detection",
    "molecular-property-prediction",
    "multi-tenant-saas-frontend",
    "d4-rotation-equivariance",
    "brain-tumor-classification",
    "parallel-sorting",
    "linux-system-call-logging",
    "product-authentication",
    "software-defects-classification",
    "plant-disease-identification",
    "movie-recommendation",
  ]);
  for (const values of [[], [1], [4, 1, 4, 0, -3], [8, 3, 6, 2, 7, 1, 5, 4]]) {
    const original = [...values];
    const frames = mergeSortFrames(values);
    expect(frames[frames.length - 1].values).toEqual(
      [...values].sort((a, b) => a - b),
    );
    expect(values).toEqual(original);
  }
});

test("homepage, links, assets, keyboard and privacy", async ({ page }) => {
  const errors: string[] = [];
  const failures: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (
      response.url().startsWith("http://127.0.0.1:3000") &&
      response.status() >= 400
    )
      failures.push(response.url());
  });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "YasesviReddy Pebbeti.",
  );
  await expect(
    page.getByText("Software Engineer", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("United States", { exact: true }).first(),
  ).toBeVisible();
  // An explicit skip-link tab stop keeps this sequence consistent across engines.
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeInViewport();
  await expect(page.locator('a[href^="mailto:"],a[href^="tel:"]')).toHaveCount(
    0,
  );
  expect(await page.locator("body").innerText()).not.toMatch(
    /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i,
  );
  await expect(
    page.getByRole("link", { name: "Explore my work" }),
  ).toHaveAttribute("href", "#work");
  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(page.locator("#work")).toBeInViewport();
  await expect(page.locator("body")).not.toContainText(
    /coming soon|lorem ipsum/i,
  );
  expect(errors).toEqual([]);
  expect(failures).toEqual([]);
});

test("mobile dialog traps focus and restores it", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Resume" })
    .click();
  await expect(page).toHaveURL(/\/resume$/);
});

test("theme persists without hydration errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page.getByRole("button", { name: /Theme: system/ }).click();
  await page.getByRole("button", { name: /Theme: light/ }).click();
  await expect(page.locator("#theme-dark")).toBeChecked();
  await page.reload();
  await expect(page.locator("#theme-dark")).toBeChecked();
  await expect(page.getByRole("button", { name: /Theme: dark/ })).toBeVisible();
  expect(
    await page
      .locator("body")
      .evaluate((el) => getComputedStyle(el).backgroundColor),
  ).toBe("rgb(16, 20, 22)");
  expect(errors).toEqual([]);
});

test("archive filters, counts and each static case study", async ({
  page,
  request,
}) => {
  await page.goto("/projects");
  await expect(page.locator("[data-project-slug]")).toHaveCount(12);
  expect(
    await page
      .locator("[data-project-slug]")
      .evaluateAll((elements) =>
        elements.map((el) => el.getAttribute("data-project-slug")),
      ),
  ).toEqual(projects.map((p) => p.slug));
  for (const category of categories) {
    await page
      .getByRole("button", { name: new RegExp("^" + category) })
      .click();
    await expect(page.locator("[data-project-slug]")).toHaveCount(
      category === "All"
        ? 12
        : projects.filter((p) => p.categories.includes(category)).length,
    );
  }
  for (const project of projects) {
    await page.goto("/projects/" + project.slug);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      project.title,
    );
    if (!project.githubUrl)
      await expect(page.getByRole("link", { name: "Source code" })).toHaveCount(
        0,
      );
    if (!project.liveUrl)
      await expect(
        page.getByRole("link", { name: "Live demonstration" }),
      ).toHaveCount(0);
  }
  const invalid = await request.get("/projects/does-not-exist");
  expect(invalid.status()).toBe(404);
  await page.goto("/projects/does-not-exist");
  await expect(page.getByText("404 / Page not found")).toBeVisible();
});

test("research and printable public resume", async ({ page }) => {
  await page.goto("/research");
  await expect(page.locator(".publication")).toHaveCount(2);
  await expect(
    page.getByText("Published Patent Application", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText("202641023372", { exact: true })).toBeVisible();
  await page.goto("/resume");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Yasesvi Reddy Pebbeti",
  );
  await page.evaluate(() => {
    window.print = () => {
      document.body.dataset.printCalled = "true";
    };
  });
  await page.getByRole("button", { name: /Print resume/ }).click();
  await expect(page.locator("body")).toHaveAttribute(
    "data-print-called",
    "true",
  );
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".header")).not.toBeVisible();
  await expect(page.locator(".resume-document")).toBeVisible();
});

test("tenant diagram and sorting controls", async ({ page }) => {
  await page.goto("/");
  const demo = page.locator(".hero .tenant-demo");
  await demo.getByRole("radio", { name: "Grove" }).check();
  await expect(demo.getByText("grove.example.com")).toBeVisible();
  await expect(demo.getByText("Fieldwork workspace")).toBeVisible();
  await page.goto("/projects/parallel-sorting");
  await page.getByRole("button", { name: "Step forward" }).click();
  await expect(page.locator(".sort-status")).toContainText("Divide");
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Pause", exact: true }),
  ).toBeEnabled();
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(page.locator(".sort-status")).toContainText("Unsorted");
  for (let i = 0; i < 16; i++) {
    const step = page.getByRole("button", { name: "Step forward" });
    if (await step.isEnabled()) await step.click();
  }
  await expect(page.locator(".sort-bars")).toHaveAttribute(
    "aria-label",
    "Values: 1, 2, 3, 4, 5, 6, 7, 8",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(page.locator(".sort-status")).toContainText("Complete");
});

test("all requested viewports fit without horizontal overflow", async ({
  page,
}) => {
  const viewports = [
    [320, 568],
    [360, 800],
    [375, 812],
    [390, 844],
    [412, 915],
    [430, 932],
    [768, 1024],
    [820, 1180],
    [1024, 768],
    [1280, 720],
    [1366, 768],
    [1440, 900],
    [1536, 864],
    [1920, 1080],
    [2560, 1440],
  ];
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      String(width),
    ).toBeTruthy();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  await page.setViewportSize({ width: 320, height: 568 });
  for (const path of [
    "/projects",
    "/research",
    "/resume",
    ...projects.filter((p) => p.featured).map((p) => "/projects/" + p.slug),
  ]) {
    await page.goto(path);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      path,
    ).toBeTruthy();
  }
});

test("automated accessibility in both themes", async ({ page }) => {
  for (const path of [
    "/",
    "/projects",
    "/research",
    "/resume",
    "/projects/parallel-sorting",
  ]) {
    await page.goto(path);
    for (const mode of ["light", "dark"]) {
      await page.evaluate((mode) => {
        const input = document.getElementById("theme-" + mode);
        if (input instanceof HTMLInputElement) input.checked = true;
      }, mode);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        results.violations,
        JSON.stringify(
          results.violations.map((v) => ({
            id: v.id,
            nodes: v.nodes.map((n) => n.target),
          })),
        ),
      ).toEqual([]);
    }
  }
});

test("internal links and production headers", async ({ page, request }) => {
  await page.goto("/");
  const links = await page
    .locator('a[href^="/"]')
    .evaluateAll((elements) => [
      ...new Set(
        elements
          .map(
            (el) =>
              (el as HTMLAnchorElement).getAttribute("href")?.split("#")[0],
          )
          .filter(Boolean),
      ),
    ]);
  for (const href of links) {
    expect((await request.get(href!)).status(), href).toBe(200);
  }
  const response = await request.get("/");
  expect(response.headers()["x-content-type-options"]).toBe("nosniff");
  expect(response.headers()["x-frame-options"]).toBe("DENY");
  expect(response.headers()["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
});

test("essential content without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const path of ["/", "/projects", "/research", "/resume"]) {
    await page.goto("http://127.0.0.1:3000" + path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  await page.goto("http://127.0.0.1:3000/projects");
  await expect(page.locator("[data-project-slug]")).toHaveCount(12);
  await context.close();
});

test("canonical origin validation and social image", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Yasesvi Reddy Pebbeti | Software Engineer");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
  const image = await request.get("/social-image");
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).not.toContain("localhost");
});

test("mobile navigation contains keyboard focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const close = page.getByRole("button", { name: "Close navigation" });
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(
    page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: /Contact/ }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
});

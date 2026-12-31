import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects, featuredProjects } from "../../src/content/projects";
import { categories } from "../../src/lib/project-format";
import { getSiteUrl, isPreview } from "../../src/lib/site-url";
import { profile } from "../../src/content/profile";
import { skills } from "../../src/content/skills";
import { publications } from "../../src/content/publications";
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
    await expect(page).toHaveTitle(project.title + " | Yasesvi Reddy Pebbeti");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      project.description,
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

test("project-specific tenant diagram and sorting controls", async ({
  page,
}) => {
  await page.goto("/projects/multi-tenant-saas-frontend");
  const demo = page.locator(".tenant-demo");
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
    [844, 390],
    [1180, 820],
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
    "/about",
    "/research",
    "/resume",
    ...projects.map((p) => "/projects/" + p.slug),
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
    "/about",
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
  for (const path of ["/", "/about", "/projects", "/research", "/resume"]) {
    await page.goto("http://127.0.0.1:3000" + path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  await page.goto("http://127.0.0.1:3000/projects");
  await expect(page.locator("[data-project-slug]")).toHaveCount(12);
  await context.close();
});

test("mobile navigation works without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  try {
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:3000/");
    const fallback = page.getByRole("navigation", {
      name: "Navigation without JavaScript",
    });
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [768, 1024],
      [800, 390],
    ]) {
      await page.setViewportSize({ width, height });
      await expect(fallback).toBeVisible();
      await expect(fallback.getByRole("link")).toHaveCount(6);
      await expect(
        page.getByRole("button", { name: "Open navigation" }),
      ).not.toBeVisible();
      await expect(
        page.getByRole("button", { name: /Theme:/ }),
      ).not.toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await fallback.getByRole("link", { name: "Projects", exact: true }).focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/projects$/);
    await expect(
      fallback.getByRole("link", { name: "Projects", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await fallback.getByRole("link", { name: "About", exact: true }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await fallback.getByRole("link", { name: "Contact", exact: true }).click();
    await expect(page).toHaveURL(/\/#contact$/);
    await expect(page.locator("#contact")).toBeInViewport();
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(fallback).not.toBeVisible();
    await expect(
      page.getByRole("navigation", { name: "Main navigation", exact: true }),
    ).toBeVisible();
  } finally {
    await context.close();
  }
});

test("canonical origin validation and social image", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Yasesvi Reddy Pebbeti | Software Engineer");
  const origin = getSiteUrl();
  if (origin) {
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      origin.href,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      new URL("/social-image", origin).href,
    );
  } else {
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
  }
  const image = await request.get("/social-image");
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain(
    origin && !isPreview ? "Allow: /" : "Disallow: /",
  );
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).not.toContain("localhost");
});

test("approved recruiting content and deferred work remain consistent", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".hero .tenant-demo")).toHaveCount(0);
  await expect(page.locator(".project-preview")).toHaveCount(4);
  expect(await page.locator(".project-preview h3").allTextContents()).toEqual(
    featuredProjects.map((p) => p.title),
  );
  expect(
    await page
      .locator("#experience")
      .evaluate((el) =>
        Boolean(
          el.compareDocumentPosition(document.querySelector("#work")!) &
          Node.DOCUMENT_POSITION_FOLLOWING,
        ),
      ),
  ).toBeTruthy();
  await expect(page.locator("#education h2")).toHaveText("Education");
  await expect(
    page.locator('a[href="' + profile.linkedin + '"]').first(),
  ).toBeVisible();
  expect(profile.linkedin).toBe("https://www.linkedin.com/in/yasesvireddy");
  const skillNames = skills.flatMap((group) => group.items);
  expect(skillNames).toEqual(
    expect.arrayContaining([
      "Java",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Docker",
      "Postman",
      "REST APIs",
      "C",
      "QGIS",
    ]),
  );
  await page.goto("/about");
  await expect(
    page.getByRole("heading", { name: "Leadership & involvement" }),
  ).toBeVisible();
  await expect(
    page.getByText("SUNY Poly Badminton Club", { exact: true }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "About" }),
  ).toHaveAttribute("aria-current", "page");
  await page.goto("/research");
  for (const publication of publications) {
    await expect(
      page.getByText(publication.authors.join(", "), { exact: true }),
    ).toBeVisible();
    await expect(
      page.locator('time[datetime="' + publication.published + '"]'),
    ).toHaveText(publication.date);
  }
  await page.goto("/projects/molecular-property-prediction");
  await expect(
    page.getByRole("heading", { name: "Project summary", exact: true }),
  ).toBeVisible();
  await expect(page.locator("main")).not.toContainText(/not been supplied/);
  await page.goto("/projects/nutrition-deficiency-detection");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "AI-Based Nutrition Deficiency Detection",
  );
  await expect(page.locator("main")).toContainText("96.89%");
  await page.goto("/projects/movie-recommendation");
  await expect(page.locator("main")).toContainText("CountVectorizer");
  await expect(page.locator("main")).not.toContainText("TF-IDF");
  await page.goto("/projects/plant-disease-identification");
  await expect(page.locator("main")).toContainText("PostgreSQL");
  await expect(page.locator("main")).toContainText("runs locally");
});

test("trusted origin resolution across local, production and preview inputs", () => {
  const production = "https://portfolio.example";
  expect(getSiteUrl({})).toBeUndefined();
  expect(
    getSiteUrl({
      VERCEL_ENV: "preview",
      VERCEL_URL: "preview.example",
      VERCEL_PROJECT_PRODUCTION_URL: "portfolio.example",
    }),
  ).toBeUndefined();
  expect(
    getSiteUrl({
      VERCEL_ENV: "production",
      VERCEL_PROJECT_PRODUCTION_URL: "portfolio.example",
    })?.origin,
  ).toBe(production);
  expect(
    getSiteUrl({ SITE_URL: production, VERCEL_ENV: "preview" })?.origin,
  ).toBe(production);
  for (const value of [
    "http://portfolio.example",
    "https://localhost",
    "https://127.0.0.1",
    "https://portfolio.example/path",
    "https://person:password@portfolio.example",
    "https://portfolio.example?preview=1",
    "https://portfolio.example#top",
  ]) {
    expect(getSiteUrl({ SITE_URL: value })).toBeUndefined();
  }
});

test("resume download is a PDF and print text stays readable", async ({
  page,
  request,
}) => {
  await page.goto("/resume");
  await expect(
    page.getByRole("link", { name: /Download resume/ }),
  ).toHaveAttribute("href", profile.resumeUrl);
  const response = await request.get(profile.resumeUrl);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  await page.emulateMedia({ media: "print" });
  const sizes = await page
    .locator(".resume-document p, .resume-document li")
    .evaluateAll((elements) =>
      elements.map((el) => parseFloat(getComputedStyle(el).fontSize)),
    );
  expect(Math.min(...sizes)).toBeGreaterThanOrEqual(13.33);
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

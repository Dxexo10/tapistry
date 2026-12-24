async (page) => {
  const base = 'http://127.0.0.1:4173';
  const result = {};

  await page.goto(`${base}/?view=home-tinta`);
  await page.waitForLoadState('load');

  result.initial = await page.evaluate(() => ({
    tasks: document.querySelectorAll('.task').length,
    pending: document.getElementById('pending-count').textContent,
  }));

  await page.click('.task');
  result.afterToggle = await page.evaluate(() => ({
    checked: document.querySelector('.task').getAttribute('aria-checked'),
    pending: document.getElementById('pending-count').textContent,
  }));

  await page.click('#fab-add');
  await page.waitForTimeout(400);
  result.sheetOpen = await page.evaluate(() => ({
    open: document.getElementById('sheet-add').classList.contains('is-open'),
    scrim: document.getElementById('sheet-scrim').classList.contains('is-open'),
    focus: document.activeElement?.id ?? null,
  }));

  await page.fill('#task-title', 'Comprar pan');
  await page.click('[data-when="Mañana"]');
  await page.click('#task-form button[type="submit"]');
  await page.waitForTimeout(120);
  result.afterAdd = await page.evaluate(() => ({
    tasks: document.querySelectorAll('.task').length,
    firstTitle: document.querySelector('.task .task-title')?.textContent,
    firstWhen: document.querySelector('.task .task-when')?.textContent,
    sheetOpen: document.getElementById('sheet-add').classList.contains('is-open'),
  }));

  await page.click('#fab-add');
  await page.waitForTimeout(350);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(100);
  result.escapeClosesSheet = await page.evaluate(
    () => !document.getElementById('sheet-add').classList.contains('is-open'),
  );

  await page.click('[data-tab="review"]');
  await page.click('#btn-accept');
  await page.waitForTimeout(400);
  result.afterAccept = await page.evaluate(() => ({
    counter: document.getElementById('card-counter').textContent,
    undoHidden: document.getElementById('btn-undo').hidden,
    topTitle: document.querySelector('.card--top .card-title')?.textContent,
  }));

  await page.click('#btn-undo');
  result.afterUndo = await page.evaluate(() => ({
    counter: document.getElementById('card-counter').textContent,
    topTitle: document.querySelector('.card--top .card-title')?.textContent,
  }));

  await page.goto(`${base}/?view=onboarding`);
  await page.click('#btn-onboarding-next');
  await page.waitForTimeout(80);
  result.onboardingStep2 = await page.evaluate(() => ({
    label: document.getElementById('btn-onboarding-next').textContent,
    activeDot: [...document.querySelectorAll('.dot')].findIndex((d) =>
      d.classList.contains('active'),
    ),
    live: document.getElementById('live-region').textContent,
  }));

  await page.click('#btn-onboarding-next');
  await page.waitForTimeout(80);
  result.onboardingStep3 = await page.evaluate(() => ({
    label: document.getElementById('btn-onboarding-next').textContent,
    activeDot: [...document.querySelectorAll('.dot')].findIndex((d) =>
      d.classList.contains('active'),
    ),
  }));

  await page.click('#btn-onboarding-next');
  await page.waitForTimeout(80);
  result.afterFinish = await page.evaluate(() => ({
    screen: document.getElementById('app').dataset.screen,
    tabbarHidden: document.getElementById('tabbar').hidden,
  }));

  await page.goto(`${base}/?view=settings`);
  await page.click('[data-preset-btn="papel"]');
  result.preset = await page.evaluate(
    () => document.documentElement.dataset.preset,
  );

  await page.click('[data-preset-btn="nocturno"]');
  result.preset2 = await page.evaluate(
    () => document.documentElement.dataset.preset,
  );

  await page.goto(`${base}/?view=system-tinta`);
  await page.waitForLoadState('load');
  result.system = await page.evaluate(() => ({
    alert: document.querySelector('.inline-alert')?.textContent.trim(),
    card: Boolean(document.querySelector('.feature-card')),
    accordionExpanded: document.getElementById('acc-trigger-1').getAttribute('aria-expanded'),
  }));

  await page.click('#acc-trigger-2');
  result.accordionToggle = await page.evaluate(() => ({
    expanded: document.getElementById('acc-trigger-2').getAttribute('aria-expanded'),
    panelHidden: document.getElementById('acc-panel-2').hidden,
  }));

  await page.click('#btn-open-detail');
  await page.waitForTimeout(400);
  result.subpage = await page.evaluate(() => ({
    open: document.getElementById('screen-system-detail').classList.contains('is-open'),
    inert: document.getElementById('screen-system').hasAttribute('inert'),
    focus: document.activeElement?.id ?? null,
  }));

  await page.keyboard.press('Escape');
  await page.waitForTimeout(350);
  result.subpageClosed = await page.evaluate(
    () => !document.getElementById('screen-system-detail').classList.contains('is-open'),
  );

  return JSON.stringify(result);
}

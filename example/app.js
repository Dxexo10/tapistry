const CHECK_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>';

const state = {
  haptics: true,
  reduceMotion: false,
  when: 'Hoy',
  tasks: [
    { id: 't1', title: 'Revisar propuesta', when: 'Hoy', done: false },
    { id: 't2', title: 'Enviar factura', when: 'Hoy', done: true },
    { id: 't3', title: 'Preparar demo móvil', when: 'Hoy', done: false },
  ],
};

const initialCards = [
  {
    id: 'c1',
    category: 'Suscripción',
    title: 'Música en streaming',
    question: '¿La usas lo suficiente para mantenerla?',
    price: '12,99 € / mes',
  },
  {
    id: 'c2',
    category: 'Herramienta',
    title: 'App de notas premium',
    question: '¿Aporta algo que no tengas ya?',
    price: '4,99 € / mes',
  },
  {
    id: 'c3',
    category: 'Ocio',
    title: 'Cine en casa',
    question: '¿La renovaste este año?',
    price: '9,90 € / mes',
  },
  {
    id: 'c4',
    category: 'Formación',
    title: 'Curso de tipografía',
    question: '¿Lo terminarías en 30 días?',
    price: '39 €',
  },
  {
    id: 'c5',
    category: 'Salud',
    title: 'Suscripción de gimnasio',
    question: '¿Fuiste el último mes?',
    price: '29 € / mes',
  },
];

const slides = [
  {
    no: '01',
    title: 'Menos ruido, más foco.',
    body: 'Una lista clara, sin adornos. Lo que importa, al frente.',
  },
  {
    no: '02',
    title: 'Cada toque responde.',
    body: 'Botones que reaccionan al instante y vibran solo cuando tiene sentido.',
  },
  {
    no: '03',
    title: 'Tu ritmo, sin fricción.',
    body: 'Desliza para decidir. Todo queda a mano, con una mano.',
  },
];

let reviewDeck = [];
let reviewHistory = [];
let deciding = false;
let onboardingIndex = 0;

const app = document.getElementById('app');
const liveRegion = document.getElementById('live-region');
const screens = {
  home: document.getElementById('screen-home'),
  review: document.getElementById('screen-review'),
  system: document.getElementById('screen-system'),
  settings: document.getElementById('screen-settings'),
  onboarding: document.getElementById('screen-onboarding'),
};
const tabbar = document.getElementById('tabbar');

const taskList = document.getElementById('task-list');
const homeEmpty = document.getElementById('home-empty');
const pendingCount = document.getElementById('pending-count');

const deck = document.getElementById('deck');
const deckActions = document.getElementById('deck-actions');
const deckEmpty = document.getElementById('deck-empty');
const cardCounter = document.getElementById('card-counter');
const btnUndo = document.getElementById('btn-undo');

const onboardingInner = document.getElementById('onboarding-inner');
const onboardingDots = document.getElementById('onboarding-dots');
const btnOnboardingNext = document.getElementById('btn-onboarding-next');

const scrim = document.getElementById('sheet-scrim');
const sheet = document.getElementById('sheet-add');
const taskForm = document.getElementById('task-form');
const taskTitle = document.getElementById('task-title');
const taskTitleError = document.getElementById('task-title-error');
const snackbar = document.getElementById('snackbar');
const snackbarMessage = document.getElementById('snackbar-message');
const snackbarAction = document.getElementById('snackbar-action');
const dialogScrim = document.getElementById('dialog-scrim');
const confirmReset = document.getElementById('confirm-reset');
const confirmResetDesc = document.getElementById('confirm-reset-desc');
const subpageScrim = document.getElementById('subpage-scrim');
const subpage = document.getElementById('screen-system-detail');
const btnOpenDetail = document.getElementById('btn-open-detail');
const subpageBack = document.getElementById('subpage-back');
const subpageDone = document.getElementById('subpage-done');
const accordionTriggers = [...document.querySelectorAll('.accordion-trigger')];
const statusbar = document.querySelector('.statusbar');

const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
if (motionQuery.matches) state.reduceMotion = true;
document.documentElement.dataset.reduceMotion = String(state.reduceMotion);

const presetButtons = [...document.querySelectorAll('[data-preset-btn]')];
const chipButtons = [...document.querySelectorAll('.chip')];
const tabButtons = [...document.querySelectorAll('.tab')];

function prefersReducedMotion() {
  return (
    state.reduceMotion ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function haptic(kind = 'light') {
  if (!state.haptics || !navigator.vibrate) return;
  const durations = {
    selection: 6,
    light: 9,
    medium: 14,
    heavy: 20,
    success: 12,
    warning: 14,
    error: 20,
  };
  try {
    navigator.vibrate(durations[kind] ?? durations.light);
  } catch {
    /* sin soporte */
  }
}

function announce(message) {
  liveRegion.textContent = '';
  window.setTimeout(() => {
    liveRegion.textContent = message;
  }, 30);
}

function setAppInert(active) {
  for (const el of [statusbar, ...Object.values(screens), tabbar]) {
    if (!el) continue;
    if (active) el.setAttribute('inert', '');
    else el.removeAttribute('inert');
  }
}

function trapFocus(container, event) {
  if (event.key !== 'Tab') return;
  const items = [
    ...container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ),
  ].filter((el) => !el.disabled && !el.hidden && el.offsetParent !== null);
  if (items.length === 0) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    last.focus();
    event.preventDefault();
  } else if (!event.shiftKey && document.activeElement === last) {
    first.focus();
    event.preventDefault();
  }
}

let snackbarTimer = null;
let snackbarActionHandler = null;

function showSnackbar(message, { actionLabel = null, onAction = null, duration = 4000 } = {}) {
  window.clearTimeout(snackbarTimer);
  snackbarMessage.textContent = message;
  snackbarActionHandler = onAction;
  snackbarAction.hidden = !actionLabel;
  snackbarAction.textContent = actionLabel ?? '';
  snackbar.hidden = false;
  snackbarTimer = window.setTimeout(hideSnackbar, duration);
}

function hideSnackbar() {
  window.clearTimeout(snackbarTimer);
  snackbar.hidden = true;
  snackbarAction.hidden = true;
  snackbarActionHandler = null;
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/* ---------- preset ---------- */

function applyPreset(name) {
  const preset = ['tinta', 'papel', 'nocturno'].includes(name) ? name : 'tinta';
  document.documentElement.dataset.preset = preset;
  presetButtons.forEach((button) => {
    button.setAttribute(
      'aria-pressed',
      String(button.dataset.presetBtn === preset),
    );
  });
  const themeColor = getComputedStyle(document.documentElement)
    .getPropertyValue('--bg')
    .trim();
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', themeColor);
}

/* ---------- tasks ---------- */

function updateCounts() {
  const pending = state.tasks.filter((task) => !task.done).length;
  pendingCount.textContent = String(pending);
  homeEmpty.hidden = state.tasks.length > 0;
  taskList.hidden = state.tasks.length === 0;
}

function renderTasks() {
  taskList.innerHTML = '';

  for (const task of state.tasks) {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'task tactile';
    button.setAttribute('role', 'checkbox');
    button.setAttribute('aria-checked', String(task.done));
    button.setAttribute(
      'aria-label',
      `${task.title}${task.done ? ', completada' : ''}`,
    );
    button.innerHTML = `
      <span class="checkbox ${task.done ? 'is-done' : ''}" aria-hidden="true">${CHECK_SVG}</span>
      <span class="task-title ${task.done ? 'is-done' : ''}">${escapeHtml(task.title)}</span>
      <span class="task-when">${escapeHtml(task.when)}</span>
    `;
    button.addEventListener('click', () => {
      task.done = !task.done;
      haptic('light');
      announce(task.done ? `${task.title}, completada` : `${task.title}, pendiente`);
      renderTasks();
    });
    li.appendChild(button);
    taskList.appendChild(li);
  }

  updateCounts();
}

/* ---------- review / swipe cards ---------- */

function renderReview() {
  deck.innerHTML = '';
  const remaining = reviewDeck.length;
  deck.setAttribute(
    'aria-label',
    remaining === 0
      ? 'Mazo vacío'
      : `Carta ${initialCards.length - remaining + 1} de ${initialCards.length}`,
  );

  if (remaining === 0) {
    deckActions.hidden = true;
    btnUndo.hidden = true;
    deckEmpty.hidden = false;
    cardCounter.textContent = `${initialCards.length} de ${initialCards.length}`;
    return;
  }

  deckEmpty.hidden = true;
  deckActions.hidden = false;
  btnUndo.hidden = reviewHistory.length === 0;
  cardCounter.textContent = `${initialCards.length - remaining + 1} de ${initialCards.length}`;

  const top = reviewDeck[0];
  const next = reviewDeck[1];

  if (next) {
    const nextEl = document.createElement('article');
    nextEl.className = 'card card--next';
    nextEl.setAttribute('aria-hidden', 'true');
    nextEl.innerHTML = cardMarkup(next);
    deck.appendChild(nextEl);
  }

  const topEl = document.createElement('article');
  topEl.className = 'card card--top';
  topEl.setAttribute(
    'aria-label',
    `${top.title}. ${top.question}. ${top.price}`,
  );
  topEl.innerHTML = cardMarkup(top);
  deck.appendChild(topEl);
  attachDrag(topEl);
}

function cardMarkup(card) {
  return `
    <p class="card-category">${escapeHtml(card.category)}</p>
    <h2 class="card-title">${escapeHtml(card.title)}</h2>
    <p class="card-question">${escapeHtml(card.question)}</p>
    <span class="card-price">${escapeHtml(card.price)}</span>
  `;
}

function decide(direction) {
  if (deciding || reviewDeck.length === 0) return;

  const topEl = deck.querySelector('.card--top');
  if (!topEl) return;

  deciding = true;
  const reduced = prefersReducedMotion();
  topEl.style.transform = '';
  topEl.classList.remove('is-dragging');
  topEl.classList.add(
    reduced
      ? 'card-leave-fade'
      : direction > 0
        ? 'card-leave-right'
        : 'card-leave-left',
  );
  haptic('medium');

  const card = reviewDeck[0];
  announce(
    direction > 0
      ? `${card.title} conservado`
      : `${card.title} descartado`,
  );

  window.setTimeout(
    () => {
      reviewDeck.shift();
      reviewHistory.push({ card, direction });
      deciding = false;
      renderReview();
    },
    reduced ? 90 : 250,
  );
}

function undoDecision() {
  if (deciding || reviewHistory.length === 0) return;
  const last = reviewHistory.pop();
  reviewDeck.unshift(last.card);
  haptic('light');
  announce('Última decisión deshecha');
  renderReview();
}

function attachDrag(cardEl) {
  let drag = null;

  cardEl.addEventListener('pointerdown', (event) => {
    if (deciding) return;
    drag = {
      startX: event.clientX,
      startTime: performance.now(),
      dx: 0,
      deckWidth: deck.clientWidth || 320,
    };
    cardEl.classList.add('is-dragging');
    cardEl.setPointerCapture?.(event.pointerId);
  });

  cardEl.addEventListener('pointermove', (event) => {
    if (!drag) return;
    drag.dx = event.clientX - drag.startX;
    const rotation = prefersReducedMotion()
      ? 0
      : Math.max(-12, Math.min(12, drag.dx / 22));
    cardEl.style.transform = `translateY(-50%) translateX(${drag.dx}px) rotate(${rotation}deg)`;
  });

  const finish = (event) => {
    if (!drag) return;
    const dx = drag.dx;
    const elapsed = Math.max(1, performance.now() - drag.startTime);
    const velocity = Math.abs(dx) / elapsed;
    const threshold = (drag.deckWidth || 320) * 0.3;
    drag = null;
    cardEl.classList.remove('is-dragging');
    cardEl.releasePointerCapture?.(event.pointerId);

    if (Math.abs(dx) > threshold || velocity > 0.5) {
      decide(dx > 0 ? 1 : -1);
    } else {
      cardEl.style.transform = '';
    }
  };

  cardEl.addEventListener('pointerup', finish);
  cardEl.addEventListener('pointercancel', finish);
}

function resetReview() {
  reviewDeck = [...initialCards];
  reviewHistory = [];
  deciding = false;
  renderReview();
}

/* ---------- onboarding ---------- */

function renderOnboarding() {
  onboardingInner.innerHTML = slides
    .map(
      (slide) => `
      <div class="slide" aria-hidden="false">
        <p class="slide-no" aria-hidden="true">${slide.no}</p>
        <div class="slide-rule" aria-hidden="true"></div>
        <h2 class="slide-title">${escapeHtml(slide.title)}</h2>
        <p class="slide-body">${escapeHtml(slide.body)}</p>
      </div>
    `,
    )
    .join('');

  onboardingDots.innerHTML = slides
    .map(() => '<span class="dot"></span>')
    .join('');

  updateOnboarding(0, false);
}

function updateOnboarding(index, notify = true) {
  onboardingIndex = Math.max(0, Math.min(index, slides.length - 1));
  onboardingInner.style.transform = `translateX(-${onboardingIndex * 100}%)`;

  [...onboardingInner.children].forEach((slide, slideIndex) => {
    slide.setAttribute('aria-hidden', String(slideIndex !== onboardingIndex));
  });

  const dots = [...onboardingDots.children];
  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === onboardingIndex);
  });

  const isLast = onboardingIndex === slides.length - 1;
  btnOnboardingNext.textContent = isLast ? 'Empezar' : 'Siguiente';

  if (notify) {
    haptic('selection');
    announce(`Paso ${onboardingIndex + 1} de ${slides.length}`);
  }
}

function finishOnboarding() {
  haptic('medium');
  showScreen('home');
  announce('Introducción completada');
}

/* ---------- navigation ---------- */

const screenLabels = {
  home: 'Hoy',
  review: 'Revisar',
  system: 'Sistema',
  settings: 'Ajustes',
  onboarding: 'Introducción',
};

function showScreen(name, { focusHeading = false, announceNav = false } = {}) {
  const target = ['home', 'review', 'system', 'settings', 'onboarding'].includes(name)
    ? name
    : 'home';

  for (const [key, screenEl] of Object.entries(screens)) {
    screenEl.hidden = key !== target;
  }

  app.dataset.screen = target;
  tabbar.hidden = target === 'onboarding';

  const activeTab =
    target === 'review'
      ? 'review'
      : target === 'system'
        ? 'system'
        : target === 'settings'
          ? 'settings'
          : 'home';
  tabButtons.forEach((button) => {
    button.setAttribute('aria-selected', String(button.dataset.tab === activeTab));
  });

  if (target === 'onboarding') {
    updateOnboarding(0, false);
  }
  if (target === 'review') {
    renderReview();
  }
  if (target === 'settings') {
    applyPreset(document.documentElement.dataset.preset);
  }
  if (focusHeading) {
    screens[target]?.querySelector('h1')?.focus({ preventScroll: true });
  }
  if (announceNav) {
    announce(`Pantalla ${screenLabels[target]}`);
  }
}

/* ---------- subpage ---------- */

function openSubpage() {
  subpageScrim.classList.add('is-open');
  subpage.classList.add('is-open');
  subpage.setAttribute('aria-hidden', 'false');
  setAppInert(true);
  haptic('medium');
  window.setTimeout(() => {
    document.getElementById('detail-title')?.focus({ preventScroll: true });
  }, 120);
}

function closeSubpage({ restoreFocus = true } = {}) {
  subpageScrim.classList.remove('is-open');
  subpage.classList.remove('is-open');
  subpage.setAttribute('aria-hidden', 'true');
  if (!sheet.classList.contains('is-open') && confirmReset.hidden) setAppInert(false);
  if (restoreFocus) btnOpenDetail?.focus({ preventScroll: true });
}

/* ---------- bottom sheet ---------- */

function setTitleError(visible) {
  taskTitleError.hidden = !visible;
  if (visible) taskTitle.setAttribute('aria-invalid', 'true');
  else taskTitle.removeAttribute('aria-invalid');
}

function openSheet() {
  setTitleError(false);
  scrim.classList.add('is-open');
  sheet.classList.add('is-open');
  sheet.classList.remove('is-dragging');
  sheet.style.transform = '';
  sheet.setAttribute('aria-hidden', 'false');
  setAppInert(true);
  haptic('medium');
  window.setTimeout(() => taskTitle.focus({ preventScroll: true }), 120);
}

function closeSheet({ restoreFocus = true } = {}) {
  scrim.classList.remove('is-open');
  sheet.classList.remove('is-open');
  sheet.classList.remove('is-dragging');
  sheet.style.transform = '';
  sheet.setAttribute('aria-hidden', 'true');
  if (confirmReset.hidden) setAppInert(false);
  if (restoreFocus) {
    document.getElementById('fab-add')?.focus({ preventScroll: true });
  }
}

function attachSheetDrag() {
  const header = sheet.querySelector('.sheet-header');
  const handle = sheet.querySelector('.sheet-handle');
  let drag = null;

  const onDown = (event) => {
    if (!sheet.classList.contains('is-open')) return;
    if (event.target.closest('button')) return;
    drag = { startY: event.clientY, dy: 0 };
    sheet.classList.add('is-dragging');
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onMove = (event) => {
    if (!drag) return;
    drag.dy = Math.max(0, event.clientY - drag.startY);
    sheet.style.transform = `translateY(${drag.dy}px)`;
  };

  const onUp = (event) => {
    if (!drag) return;
    const dy = drag.dy;
    drag = null;
    sheet.classList.remove('is-dragging');
    event.currentTarget.releasePointerCapture?.(event.pointerId);
    sheet.style.transform = '';
    if (dy > 80) closeSheet({ restoreFocus: true });
  };

  for (const el of [handle, header]) {
    if (!el) continue;
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
  }
}

let lastTasksSnapshot = null;

function openConfirmReset() {
  lastTasksSnapshot = state.tasks.map((task) => ({ ...task }));
  const count = state.tasks.length;
  confirmResetDesc.textContent =
    count === 0
      ? 'No hay tareas que borrar.'
      : `Se eliminarán ${count} ${count === 1 ? 'tarea' : 'tareas'}. Podrás deshacerlo justo después.`;
  confirmReset.hidden = false;
  dialogScrim.classList.add('is-open');
  setAppInert(true);
  document.getElementById('confirm-cancel').focus({ preventScroll: true });
  haptic('warning');
}

function closeConfirmReset({ restoreFocus = true } = {}) {
  confirmReset.hidden = true;
  dialogScrim.classList.remove('is-open');
  if (!sheet.classList.contains('is-open')) setAppInert(false);
  if (restoreFocus) {
    document.getElementById('btn-reset')?.focus({ preventScroll: true });
  }
}

function resetTasksConfirmed() {
  const previous = lastTasksSnapshot ?? [];
  state.tasks = [];
  renderTasks();
  closeConfirmReset({ restoreFocus: false });
  haptic('heavy');
  showSnackbar('Tareas borradas', {
    actionLabel: 'Deshacer',
    onAction: () => {
      state.tasks = previous;
      renderTasks();
      haptic('light');
      announce('Tareas restauradas');
    },
  });
}

function submitTask(event) {
  event.preventDefault();
  const title = taskTitle.value.trim();

  if (!title) {
    setTitleError(true);
    taskTitle.focus();
    haptic('warning');
    return;
  }

  setTitleError(false);
  state.tasks.unshift({
    id: `t${Date.now()}`,
    title,
    when: state.when,
    done: false,
  });
  taskTitle.value = '';
  renderTasks();
  closeSheet();
  haptic('success');
  announce(`Tarea agregada: ${title}`);
}

/* ---------- wiring ---------- */

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const target = button.dataset.tab;
    const alreadyActive = button.getAttribute('aria-selected') === 'true';
    showScreen(target, { focusHeading: true, announceNav: !alreadyActive });
    if (!alreadyActive) haptic('selection');
  });
});

document.getElementById('fab-add').addEventListener('click', openSheet);
document.getElementById('sheet-close').addEventListener('click', () => closeSheet());
scrim.addEventListener('click', () => closeSheet());
taskForm.addEventListener('submit', submitTask);
taskTitle.addEventListener('input', () => {
  if (taskTitle.value.trim()) setTitleError(false);
});
attachSheetDrag();

dialogScrim.addEventListener('click', () => closeConfirmReset());
document.getElementById('confirm-cancel').addEventListener('click', () => closeConfirmReset());
document.getElementById('confirm-delete').addEventListener('click', resetTasksConfirmed);
snackbarAction.addEventListener('click', () => {
  const handler = snackbarActionHandler;
  hideSnackbar();
  handler?.();
});

chipButtons.forEach((chip) => {
  chip.addEventListener('click', () => {
    state.when = chip.dataset.when;
    chipButtons.forEach((other) => {
      other.setAttribute(
        'aria-pressed',
        String(other === chip),
      );
    });
    haptic('selection');
  });
});

document.getElementById('btn-reject').addEventListener('click', () => decide(-1));
document.getElementById('btn-accept').addEventListener('click', () => decide(1));
btnUndo.addEventListener('click', undoDecision);
document.getElementById('btn-review-reset').addEventListener('click', () => {
  resetReview();
  haptic('selection');
});

onboardingInner.addEventListener('pointerdown', (event) => {
  onboardingInner.dataset.startX = String(event.clientX);
});
onboardingInner.addEventListener('pointerup', (event) => {
  const startX = Number(onboardingInner.dataset.startX ?? event.clientX);
  const dx = event.clientX - startX;
  if (Math.abs(dx) > 48) {
    updateOnboarding(onboardingIndex + (dx < 0 ? 1 : -1));
  }
});

btnOnboardingNext.addEventListener('click', () => {
  if (onboardingIndex === slides.length - 1) finishOnboarding();
  else updateOnboarding(onboardingIndex + 1);
});
document.getElementById('btn-skip').addEventListener('click', finishOnboarding);

presetButtons.forEach((button) => {
  button.addEventListener('click', () => {
    applyPreset(button.dataset.presetBtn);
    haptic('selection');
  });
});

document.getElementById('switch-haptics').addEventListener('click', (event) => {
  const button = event.currentTarget;
  state.haptics = button.getAttribute('aria-checked') !== 'true';
  button.setAttribute('aria-checked', String(state.haptics));
  if (state.haptics) haptic('light');
});

const switchMotion = document.getElementById('switch-motion');
switchMotion.addEventListener('click', (event) => {
  const button = event.currentTarget;
  state.reduceMotion = button.getAttribute('aria-checked') !== 'true';
  button.setAttribute('aria-checked', String(state.reduceMotion));
  document.documentElement.dataset.reduceMotion = String(state.reduceMotion);
  haptic('light');
});
motionQuery.addEventListener?.('change', (event) => {
  state.reduceMotion = event.matches;
  switchMotion.setAttribute('aria-checked', String(state.reduceMotion));
  document.documentElement.dataset.reduceMotion = String(state.reduceMotion);
});

document.getElementById('btn-onboarding').addEventListener('click', () => {
  showScreen('onboarding');
  haptic('selection');
});

document.getElementById('btn-reset').addEventListener('click', openConfirmReset);

btnOpenDetail.addEventListener('click', openSubpage);
subpageBack.addEventListener('click', () => closeSubpage());
subpageDone.addEventListener('click', () => closeSubpage());
subpageScrim.addEventListener('click', () => closeSubpage());

accordionTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    const panel = document.getElementById(trigger.getAttribute('aria-controls'));
    trigger.setAttribute('aria-expanded', String(!expanded));
    if (panel) panel.hidden = expanded;
    haptic('light');
  });
});

document.addEventListener('keydown', (event) => {
  if (subpage.classList.contains('is-open')) {
    if (event.key === 'Escape') closeSubpage();
    else trapFocus(subpage, event);
    return;
  }
  if (sheet.classList.contains('is-open')) {
    if (event.key === 'Escape') closeSheet();
    else trapFocus(sheet, event);
    return;
  }
  if (!confirmReset.hidden) {
    if (event.key === 'Escape') closeConfirmReset();
    else trapFocus(confirmReset, event);
  }
});

/* ---------- init ---------- */

function init() {
  const params = new URLSearchParams(window.location.search);
  const viewParam = params.get('view') || 'home';
  const [rawScreen, rawPreset] = viewParam.split('-');
  const screenName = ['home', 'review', 'system', 'settings', 'onboarding', 'sheet', 'detail'].includes(rawScreen)
    ? rawScreen
    : 'home';

  applyPreset(rawPreset || 'tinta');
  resetReview();

  const formattedDate = new Intl.DateTimeFormat('es-ES', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
    .format(new Date())
    .replaceAll('.', '')
    .toUpperCase();
  document.getElementById('today-label').textContent = formattedDate;

  renderTasks();
  renderOnboarding();
  switchMotion.setAttribute('aria-checked', String(state.reduceMotion));

  if (screenName === 'sheet') {
    showScreen('home');
    openSheet();
  } else if (screenName === 'detail') {
    showScreen('system');
    openSubpage();
  } else {
    showScreen(screenName);
  }
}

init();

import { getLang, setLang, t, bi, renderGlossaryHTML } from './i18n.js';
import { PAPER_LINKS } from './data/papers-data.js';
import { renderOverview } from './views/overview.js';
import { PAPER1_META, renderPaper1Chapter } from './views/paper1.js';
import { PAPER2_META, renderPaper2Chapter } from './views/paper2.js';
import { PAPER3_META, renderPaper3Chapter } from './views/paper3.js';
import { PAPER4_META, renderPaper4Chapter } from './views/paper4.js';

const PAPERS = {
  p1: { meta: PAPER1_META, render: renderPaper1Chapter },
  p2: { meta: PAPER2_META, render: renderPaper2Chapter },
  p3: { meta: PAPER3_META, render: renderPaper3Chapter },
  p4: { meta: PAPER4_META, render: renderPaper4Chapter },
};

const ROUTE_ORDER = ['overview', 'p1', 'p2', 'p3', 'p4'];

let state = {
  route: 'overview',
  chapter: 0,
};

let activeCleanup = null;

const stageEl = document.getElementById('stage');
const chapterBarEl = document.getElementById('chapter-bar');
const chapterPaperTagEl = document.getElementById('chapter-paper-tag');
const chapterPaperDimEl = document.getElementById('chapter-paper-dim');
const chapterDoiLinkEl = document.getElementById('chapter-doi-link');
const chapterRepoLinkEl = document.getElementById('chapter-repo-link');
const chapterPillsEl = document.getElementById('chapter-pills');
const chapterCounterEl = document.getElementById('chapter-counter');
const prevBtn = document.getElementById('prev-chapter-btn');
const nextBtn = document.getElementById('next-chapter-btn');
const formalDialog = document.getElementById('formal-dialog');
const formalDialogBody = document.getElementById('formal-dialog-body');
const openFormalBtn = document.getElementById('open-formal-btn');

function parseHash() {
  const raw = (window.location.hash || '#overview').replace(/^#/, '');
  const [routeRaw, chapRaw] = raw.split('/');
  const route = ROUTE_ORDER.includes(routeRaw) ? routeRaw : 'overview';
  if (route === 'overview') return { route: 'overview', chapter: 0 };
  const maxChap = PAPERS[route].meta.chapters.length - 1;
  const parsed = Number.parseInt(chapRaw ?? '0', 10);
  const chapter = Number.isFinite(parsed) ? Math.max(0, Math.min(maxChap, parsed)) : 0;
  return { route, chapter };
}

function getDirection(prev, next) {
  const prevIdx = ROUTE_ORDER.indexOf(prev.route);
  const nextIdx = ROUTE_ORDER.indexOf(next.route);
  if (prevIdx !== nextIdx) return nextIdx > prevIdx ? 'forward' : 'backward';
  return next.chapter >= prev.chapter ? 'forward' : 'backward';
}

function syncStaticI18n() {
  document.documentElement.lang = getLang();
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === getLang()));
  });
  formalDialogBody.innerHTML = renderGlossaryHTML();
}

function updateNavUI() {
  document.querySelectorAll('.nav-pill').forEach((btn) => {
    const active = btn.dataset.route === state.route;
    if (active) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });

  if (state.route === 'overview') {
    chapterBarEl.hidden = true;
    return;
  }

  const meta = PAPERS[state.route].meta;
  const links = PAPER_LINKS[state.route];
  const total = meta.chapters.length;
  chapterBarEl.hidden = false;
  chapterPaperTagEl.textContent = bi(meta.tagEs, meta.tagEn);
  chapterPaperDimEl.textContent = meta.dim;
  chapterDoiLinkEl.href = links.doiUrl;
  chapterDoiLinkEl.textContent = 'Zenodo DOI';
  chapterRepoLinkEl.href = links.repoUrl;
  chapterCounterEl.textContent = `${state.chapter + 1} / ${total}`;

  chapterPillsEl.innerHTML = meta.chapters
    .map((ch, idx) => {
      const isCurrent = idx === state.chapter;
      return `
        <button type="button" class="chapter-pill" data-chapter="${idx}" ${isCurrent ? 'aria-current="step"' : ''}>
          <span class="chapter-num">${idx + 1}.</span>
          <span>${bi(ch.shortEs, ch.shortEn)}</span>
        </button>
      `;
    })
    .join('');

  const activePill = chapterPillsEl.querySelector('[aria-current="step"]');
  if (activePill && typeof activePill.scrollIntoView === 'function') {
    activePill.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  prevBtn.disabled = state.chapter === 0 && state.route === 'p1';
  nextBtn.disabled = state.chapter === total - 1 && state.route === 'p4';
}

function renderStageContent() {
  if (typeof activeCleanup === 'function') {
    activeCleanup();
    activeCleanup = null;
  }

  if (state.route === 'overview') {
    activeCleanup = renderOverview(stageEl, navigateTo);
  } else {
    activeCleanup = PAPERS[state.route].render(stageEl, state.chapter, navigateTo);
  }
}

export function navigateTo(route, chapter = 0, { pushHash = true, animate = true } = {}) {
  const next = { route, chapter };
  const direction = getDirection(state, next);
  const changed = state.route !== next.route || state.chapter !== next.chapter;
  state = next;

  if (pushHash) {
    const targetHash = route === 'overview' ? '#overview' : `#${route}/${chapter}`;
    if (window.location.hash !== targetHash) {
      history.pushState(null, '', targetHash);
    }
  }

  const updateDOM = () => {
    updateNavUI();
    renderStageContent();
  };

  if (animate && changed && typeof document.startViewTransition === 'function') {
    try {
      document.startViewTransition({
        update: updateDOM,
        types: [direction],
      });
    } catch {
      updateDOM();
    }
  } else {
    updateDOM();
  }
}

function stepChapter(delta) {
  if (state.route === 'overview') return;
  const meta = PAPERS[state.route].meta;
  const nextChap = state.chapter + delta;
  if (nextChap >= 0 && nextChap < meta.chapters.length) {
    navigateTo(state.route, nextChap);
  } else if (delta > 0) {
    const nextRouteIdx = ROUTE_ORDER.indexOf(state.route) + 1;
    if (nextRouteIdx < ROUTE_ORDER.length) {
      navigateTo(ROUTE_ORDER[nextRouteIdx], 0);
    }
  } else if (delta < 0) {
    const prevRouteIdx = ROUTE_ORDER.indexOf(state.route) - 1;
    if (prevRouteIdx >= 1) {
      const prevRoute = ROUTE_ORDER[prevRouteIdx];
      navigateTo(prevRoute, PAPERS[prevRoute].meta.chapters.length - 1);
    }
  }
}

/* Event Wiring */
document.querySelectorAll('.nav-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    navigateTo(btn.dataset.route, 0);
  });
});

document.getElementById('brand-link').addEventListener('click', (e) => {
  e.preventDefault();
  navigateTo('overview', 0);
});

chapterPillsEl.addEventListener('click', (e) => {
  const pill = e.target.closest('.chapter-pill');
  if (!pill) return;
  const idx = Number.parseInt(pill.dataset.chapter, 10);
  if (Number.isFinite(idx)) navigateTo(state.route, idx);
});

prevBtn.addEventListener('click', () => stepChapter(-1));
nextBtn.addEventListener('click', () => stepChapter(1));

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.lang === getLang()) return;
    setLang(btn.dataset.lang);
    syncStaticI18n();
    navigateTo(state.route, state.chapter, { pushHash: false, animate: false });
  });
});

window.addEventListener('hashchange', () => {
  const parsed = parseHash();
  navigateTo(parsed.route, parsed.chapter, { pushHash: false, animate: true });
});

window.addEventListener('keydown', (e) => {
  if (formalDialog.open) return;
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (state.route === 'overview') return;
  if (e.key === 'ArrowRight') {
    e.preventDefault();
    stepChapter(1);
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    stepChapter(-1);
  }
});

/* Native Modal Dialog + Light-Dismiss Fallback (Modern Web Guidance) */
openFormalBtn.addEventListener('click', () => {
  formalDialogBody.innerHTML = renderGlossaryHTML();
  formalDialog.showModal();
});

formalDialog.addEventListener('close', () => {
  formalDialog.returnValue = '';
});

if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  formalDialog.addEventListener('pointerdown', (e) => {
    pressedOutside = outside(e, formalDialog);
  });
  formalDialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && outside(e, formalDialog)) formalDialog.close();
  });
}

/* Initial Boot */
syncStaticI18n();
const initial = parseHash();
state = initial;
updateNavUI();
renderStageContent();

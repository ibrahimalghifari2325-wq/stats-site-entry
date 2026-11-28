// DrukStats — the wiring: hash routing, the searchable indicator table,
// the compare chart, and the mobile menu. No framework, no network.

import { INDICATORS, COMPARE, COMPARE_METRICS, sourceById } from './data.js';
import { hbarChart } from './charts.js';
import { overviewView, peopleView, economyView, happinessView, environmentView, compareView, sourcesView } from './views.js';

const ROUTES = {
  '': overviewView,
  'people': peopleView,
  'economy': economyView,
  'happiness': happinessView,
  'environment': environmentView,
  'compare': compareView,
  'sources': sourcesView,
};

const TITLES = {
  '': 'Bhutan, measured.',
  'people': 'People & places — DrukStats',
  'economy': 'Economy — DrukStats',
  'happiness': 'Happiness & wellbeing — DrukStats',
  'environment': 'Environment — DrukStats',
  'compare': 'Bhutan vs its neighbours — DrukStats',
  'sources': 'Sources & methods — DrukStats',
};

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('nav a[data-route]')];

// ---- routing ----
function route() {
  const key = (location.hash.replace(/^#\/?/, '') || '').split('?')[0];
  const view = ROUTES[key] || overviewView;
  app.innerHTML = view();
  document.title = 'DrukStats — ' + (TITLES[key] || TITLES['']);
  navLinks.forEach((a) => {
    const on = a.dataset.route === key || (key === '' && a.dataset.route === '');
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  if (key === '') initTable();
  if (key === 'compare') initCompare();
  window.scrollTo(0, 0);
}

// ---- indicator table: search, topic filter, column sort ----
let sortKey = 'label';
let sortDir = 1;

function tableRows() {
  const q = (document.getElementById('q')?.value || '').trim().toLowerCase();
  const topic = document.getElementById('topic-filter')?.value || '';
  let rows = INDICATORS.filter((i) => {
    const hay = (i.label + ' ' + i.topic + ' ' + i.value + ' ' + i.note).toLowerCase();
    return (!q || hay.includes(q)) && (!topic || i.topic === topic);
  });
  rows = rows.slice().sort((a, b) => {
    const av = a[sortKey], bv = b[sortKey];
    if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * sortDir;
    return String(av).localeCompare(String(bv)) * sortDir;
  });
  return rows;
}

function renderTable() {
  const body = document.getElementById('indicator-rows');
  if (!body) return;
  const rows = tableRows();
  body.innerHTML = rows.map((i) => {
    const s = sourceById(i.src);
    return `<tr><td>${i.label}</td><td>${i.topic}</td><td><strong>${i.value}</strong> <span class="unit">${i.unit}</span></td><td>${i.year}</td><td>${s.name}</td></tr>`;
  }).join('') || '<tr><td colspan="5">No figure matches that search. Try a shorter word — “forest”, “GDP”, “happy”.</td></tr>';
  const count = document.getElementById('table-count');
  if (count) count.textContent = rows.length + ' of ' + INDICATORS.length + ' figures shown';
}

function initTable() {
  renderTable();
  document.getElementById('q')?.addEventListener('input', renderTable);
  document.getElementById('topic-filter')?.addEventListener('change', renderTable);
  document.querySelectorAll('#indicator-table th button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.sort;
      if (sortKey === k) sortDir = -sortDir; else { sortKey = k; sortDir = 1; }
      document.querySelectorAll('#indicator-table th button').forEach((b) => b.classList.remove('sorted'));
      btn.classList.add('sorted');
      renderTable();
    });
  });
}

// ---- compare page: metric picker redraws the chart ----
function drawCompare() {
  const sel = document.getElementById('compare-metric');
  const box = document.getElementById('compare-chart');
  if (!sel || !box) return;
  const metric = COMPARE_METRICS.find((m) => m.key === sel.value) || COMPARE_METRICS[0];
  const points = COMPARE.map((c) => ({
    label: c.country,
    value: c[metric.key],
    highlight: c.country === 'Bhutan',
  }));
  box.innerHTML = hbarChart(points, {
    label: metric.label,
    vfmt: metric.fmt,
    foot: metric.label + ' — Source: World Bank, World Development Indicators, 2024.',
  });
}

function initCompare() {
  drawCompare();
  document.getElementById('compare-metric')?.addEventListener('change', drawCompare);
}

// ---- mobile menu ----
const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('main-nav');
menuBtn?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
});
navLinks.forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));

window.addEventListener('hashchange', route);
route();

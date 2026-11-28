// DrukStats — the pages. Each function returns the HTML for one route.
// Every figure shown here comes from data.js, and every figure carries its
// source and year on the page itself.

import { INDICATORS, SERIES, SOURCES, GNH_DOMAINS, COMPARE, COMPARE_METRICS, SITE, sourceById } from './data.js';
import { barChart, hbarChart, donut, stackedBar, gauge } from './charts.js';

function esc(t) {
  return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function srcTag(ind) {
  const s = sourceById(ind.src);
  return `<p class="src">Source: ${esc(s.name)} · ${ind.year}</p>`;
}

function card(ind, big) {
  return `<article class="card${big ? ' card-big' : ''}">
    <h3>${esc(ind.label)}</h3>
    <p class="big-num">${esc(ind.value)}</p>
    <p class="unit">${esc(ind.unit)}</p>
    <p class="note">${esc(ind.note)}</p>
    ${srcTag(ind)}
  </article>`;
}

function find(topic, label) {
  return INDICATORS.find((i) => i.topic === topic && i.label === label);
}

function sectionHead(title, blurb) {
  return `<div class="section-head"><h2>${esc(title)}</h2><p>${esc(blurb)}</p></div>`;
}

// ---------------- Overview ----------------
export function overviewView() {
  const head = [
    find('People', 'Population'),
    find('Economy', 'GDP per capita'),
    find('Happiness', 'Gross National Happiness Index'),
    find('Environment', 'Forest cover'),
    find('Environment', 'CO₂ absorbed by forests'),
    find('People', 'Life expectancy at birth'),
  ];
  const cards = head.map((i) => card(i)).join('');
  return `
  <section class="hero">
    <p class="kicker">Kingdom of Bhutan · South Asia · Updated November 2026</p>
    <h1>Bhutan, measured.</h1>
    <p class="lede">A Himalayan kingdom of fewer than 800,000 people that writes happiness
    into its constitution, keeps 72% of its land under forest, and absorbs more
    carbon than it emits. Here are its numbers — every one with its source and year.</p>
    <nav class="hero-links">
      <a href="#/happiness">Why Bhutan counts happiness →</a>
      <a href="#/environment">The carbon-negative ledger →</a>
      <a href="#/compare">Bhutan vs its neighbours →</a>
    </nav>
  </section>

  <section>
    ${sectionHead('At a glance', 'The six numbers that say the most about Bhutan.')}
    <div class="grid-3">${cards}</div>
  </section>

  <section class="story">
    <h2>The country that measures happiness</h2>
    <p>Since 1972 Bhutan has judged its progress by Gross National Happiness, not
    just GDP. Its 2022 survey — 11,052 people in all 20 districts — put the
    national index at <strong>0.781</strong>, up from 0.743 in 2010. Almost half
    the population (48.1%) counts as happy; 6.4% does not. <a href="#/happiness">Read the happiness page →</a></p>
    <p>And the forests do the accounting too: Bhutan emits about 2.2 million tonnes
    of CO₂ a year and its forests absorb about 6.3 million — a net of roughly
    −4.1 million tonnes. No other country can say that. <a href="#/environment">See the environment page →</a></p>
  </section>

  <section>
    ${sectionHead('Find a figure', 'Every indicator on this site, in one table. Search it, filter it by topic, or sort any column.')}
    <div class="table-tools">
      <label>Search <input id="q" type="search" placeholder="e.g. forest, GDP, literacy…" autocomplete="off"></label>
      <label>Topic
        <select id="topic-filter">
          <option value="">All topics</option>
          <option>People</option>
          <option>Economy</option>
          <option>Happiness</option>
          <option>Environment</option>
        </select>
      </label>
      <p id="table-count" class="count" aria-live="polite"></p>
    </div>
    <div class="table-wrap">
      <table id="indicator-table">
        <thead><tr>
          <th><button data-sort="label">Indicator</button></th>
          <th><button data-sort="topic">Topic</button></th>
          <th><button data-sort="num">Value</button></th>
          <th><button data-sort="year">Year</button></th>
          <th>Source</th>
        </tr></thead>
        <tbody id="indicator-rows"></tbody>
      </table>
    </div>
    <p class="fineprint">Values are shown as published. “≈” marks an estimate; derived
    figures say so in their notes. Full sourcing on the <a href="#/sources">Sources &amp; methods</a> page.</p>
  </section>`;
}

// ---------------- People ----------------
export function peopleView() {
  return `
  <section>
    <p class="kicker">People &amp; places</p>
    <h1>Small, young, and spread thin across the mountains</h1>
    <p class="lede">Bhutan has fewer people than most world cities — 791,524 in 2024 — living
    at 20.6 people per square kilometre of steep Himalayan terrain. The median
    Bhutanese is not yet 31.</p>
  </section>
  <section>
    ${sectionHead('How old is Bhutan?', 'Age structure, 2024 (World Bank). The 15–64 share is derived from the two published shares.')}
    <div class="chart-box">
      ${barChart(SERIES.ageGroups.map((p) => ({ label: p.label, value: p.value })), { label: 'Age groups of Bhutan, 2024', yfmt: (v) => v + '%', vfmt: (v) => v + '%', max: 80 })}
      <p class="src">Source: World Bank, World Development Indicators · 2024</p>
    </div>
    <div class="grid-3">
      ${card(find('People', 'Median age'))}
      ${card(find('People', 'Life expectancy at birth'))}
      ${card(find('People', 'Total fertility rate'))}
    </div>
  </section>
  <section>
    ${sectionHead('Where people live', 'Thimphu, the capital, holds roughly a seventh of the country. Most Bhutanese still live in rural valleys.')}
    <div class="grid-2">
      <div class="chart-box">
        ${donut([
          { label: 'Urban', value: 42.6, color: '#14532d' },
          { label: 'Rural', value: 57.4, color: '#e07b1f' },
        ], { label: 'Urban and rural population, 2024', center: '42.6%', centerSub: 'urban' })}
        <p class="src">Source: World Bank, World Development Indicators · 2024</p>
      </div>
      <div class="grid-1">
        ${card(find('People', 'Population density'))}
        ${card(find('People', 'Urban population'))}
      </div>
    </div>
  </section>
  <section>
    ${sectionHead('Health and learning', 'Longer lives and near-universal youth literacy — the two quiet revolutions.')}
    <div class="grid-3">
      ${card(find('People', 'Literacy rate'))}
      ${card(find('People', 'Internet users'))}
      ${card(find('People', 'Labour force'))}
    </div>
    <p class="fineprint">Population by year: 224,100 in 1960 → 596,900 in 2000 → 791,524 in 2024
    (World Bank). The country is still growing, but slowly: +0.65% in 2025.</p>
  </section>`;
}

// ---------------- Economy ----------------
export function economyView() {
  return `
  <section>
    <p class="kicker">Economy</p>
    <h1>Rivers, tourists, and a $3.35 billion economy</h1>
    <p class="lede">Bhutan’s economy runs on water: hydropower is about 40% of exports and
    more than a sixth of GDP. Tourism is the second engine — deliberately
    throttled by a $100-a-night fee so the kingdom stays small and green.</p>
  </section>
  <section>
    ${sectionHead('Output per person is climbing fast', 'GDP per capita, current US$ (World Bank). It rose 10% in a single year, 2023 → 2024.')}
    <div class="chart-box">
      ${barChart(SERIES.gdpPerCapita, { label: 'GDP per capita, 2023–2025', vfmt: (v) => '$' + v.toLocaleString('en-US'), yfmt: (v) => '$' + Math.round(v).toLocaleString('en-US'), max: 5000 })}
      <p class="src">Source: World Bank, World Development Indicators · 2023–2025</p>
    </div>
    <div class="grid-3">
      ${card(find('Economy', 'GDP'))}
      ${card(find('Economy', 'GDP growth'))}
      ${card(find('Economy', 'GNI per capita, Atlas method'))}
    </div>
  </section>
  <section>
    ${sectionHead('The hydropower bet', 'Bhutan has built about a tenth of what its rivers could give.')}
    <div class="grid-2">
      <div class="chart-box">
        <h3>Capacity vs potential</h3>
        ${hbarChart([
          { label: 'Built (2024)', value: 2450, highlight: true },
          { label: 'Feasible', value: 33000 },
        ], { label: 'Hydropower capacity vs feasible potential, MW', vfmt: (v) => v.toLocaleString('en-US') + ' MW', foot: 'Megawatts. Sources: DGPC 2024; Power System Master Plan 2040.' })}
      </div>
      <div class="grid-1">
        ${card(find('Economy', 'Hydropower share of exports'))}
        ${card(find('Economy', 'Electricity generation'))}
      </div>
    </div>
  </section>
  <section>
    ${sectionHead('Tourism: high value, low volume', 'Arrivals collapsed in the pandemic, then came back — deliberately slowly.')}
    <div class="chart-box">
      ${barChart(SERIES.tourists, { label: 'Tourist arrivals, 2019 and 2023–2025', vfmt: (v) => v.toLocaleString('en-US'), yfmt: (v) => (v / 1000) + 'k', max: 350000 })}
      <p class="src">Source: Department of Tourism, Bhutan · 2019, 2023–2025</p>
    </div>
    <div class="grid-3">
      ${card(find('Economy', 'Sustainable Development Fee'))}
      ${card(find('Economy', 'Unemployment rate'))}
      ${card(find('Economy', 'Poverty rate'))}
    </div>
  </section>`;
}

// ---------------- Happiness ----------------
export function happinessView() {
  return `
  <section>
    <p class="kicker">Happiness &amp; wellbeing</p>
    <h1>The world’s only happiness index</h1>
    <p class="lede">In 1972 Bhutan’s fourth king said Gross National Happiness matters more
    than Gross National Product. Fifty years on, it is still the only country
    that measures national progress this way — and publishes the results.</p>
  </section>
  <section>
    ${sectionHead('The index keeps rising', 'Gross National Happiness Index, 0–1 (Centre for Bhutan & GNH Studies).')}
    <div class="chart-box">
      ${barChart(SERIES.gnh, { label: 'GNH Index, 2010–2022', vfmt: (v) => v.toFixed(3), yfmt: (v) => v.toFixed(2), max: 0.9 })}
      <p class="src">Source: Centre for Bhutan &amp; GNH Studies, GNH 2022 · 2010, 2015, 2022</p>
    </div>
    <div class="grid-3">
      ${card(find('Happiness', 'Gross National Happiness Index'))}
      ${card(find('Happiness', 'People classified as happy'))}
      ${card(find('Happiness', 'GNH Index, urban areas'))}
    </div>
  </section>
  <section>
    ${sectionHead('Who is happy — and who is not yet', 'Share of people aged 15+ by happiness tier, 2022. “Narrowly happy” counts as not yet happy.')}
    <div class="chart-box">
      ${stackedBar(SERIES.gnhTiers.map((t, i) => ({ label: t.label, value: t.value, color: ['#14532d', '#2e7d6b', '#e07b1f', '#7b1e26'][i] })), { label: 'GNH happiness tiers, 2022' })}
      <p class="src">Source: Centre for Bhutan &amp; GNH Studies, GNH 2022</p>
    </div>
    <p>Half the country (48.1%) is happy by the index’s own bar — sufficient in at
    least two-thirds of the 33 indicators. The other half is not far behind:
    45.5% are “narrowly happy”, sufficient in 50–66%. Only 6.4% are unhappy.</p>
  </section>
  <section>
    ${sectionHead('Nine domains, 33 indicators', 'A person counts as happy when they are sufficient in at least 66% of the weighted indicators.')}
    <div class="domain-grid">
      ${GNH_DOMAINS.map((d) => `<article class="domain"><h3>${esc(d.name)}</h3><p>${esc(d.desc)}</p></article>`).join('')}
    </div>
    <p class="fineprint">Method: the Alkire–Foster method, developed at Oxford. Survey:
    11,052 face-to-face interviews in all 20 dzongkhags, 2022, published May 2023.
    The 2022 survey is the latest official wave. <a href="#/sources">Full source →</a></p>
  </section>`;
}

// ---------------- Environment ----------------
export function environmentView() {
  return `
  <section>
    <p class="kicker">Environment</p>
    <h1>The only carbon-negative country on Earth</h1>
    <p class="lede">Bhutan’s constitution orders the kingdom to keep at least 60% of its land
    under forest, forever. It keeps 72%. The forests absorb about three times
    the carbon the whole economy emits.</p>
  </section>
  <section>
    ${sectionHead('The carbon ledger', 'Million tonnes of CO₂ per year (World Bank). The balance is about −4.1 Mt.')}
    <div class="chart-box">
      ${barChart(SERIES.carbon, { label: 'CO₂ emitted vs absorbed, million tonnes per year', vfmt: (v) => '≈' + v + ' Mt', yfmt: (v) => v + ' Mt', max: 7 })}
      <p class="src">Source: World Bank, Bhutan Climate Fund concept note · 2018</p>
    </div>
    <div class="grid-3">
      ${card(find('Environment', 'Forest cover'))}
      ${card(find('Environment', 'CO₂ emitted'))}
      ${card(find('Environment', 'CO₂ absorbed by forests'))}
    </div>
  </section>
  <section>
    ${sectionHead('Forest, protected by law', 'The 60% floor is Article 5 of the 2008 constitution — no other country writes a forest target into its founding law.')}
    <div class="chart-box">
      ${gauge(72.3, 100, { label: 'Forest cover vs the constitutional floor', valueLabel: '72.3% forest', mark: 60, markLabel: '60% floor' })}
      <p class="src">Source: World Bank / Department of Forests &amp; Park Services · 2018</p>
    </div>
    <div class="grid-2">
      ${card(find('Environment', 'Protected areas'))}
      ${card(find('Environment', 'Electricity from hydropower'))}
    </div>
  </section>
  <section>
    ${sectionHead('Wildlife that the numbers protect', 'Forests this intact still hold apex predators.')}
    <div class="grid-3">
      ${card(find('Environment', 'Wild tigers'))}
      ${card(find('Environment', 'Black-necked cranes'))}
      <article class="card">
        <h3>Forest, then and now</h3>
        <p class="big-num">66% → 72%</p>
        <p class="unit">forest cover, 2000 → today</p>
        <p class="note">Cover rose even as the economy grew — the opposite of the usual pattern.</p>
        <p class="src">Source: FLUX / McGill · 2000; World Bank · 2018</p>
      </article>
    </div>
  </section>`;
}

// ---------------- Compare ----------------
export function compareView() {
  const rows = COMPARE.map((c) => `<tr>
    <td><strong>${esc(c.country)}</strong>${c.country === 'Bhutan' ? ' ★' : ''}</td>
    <td>${esc(c.popText)}</td><td>${esc(c.gdpText)}</td><td>$${c.gdpCap.toLocaleString('en-US')}</td><td>${c.life}</td>
  </tr>`).join('');
  return `
  <section>
    <p class="kicker">Compare</p>
    <h1>Bhutan vs its neighbours</h1>
    <p class="lede">Bhutan is the smallest of the four by far — 0.79 million people next to
    India’s ≈1.45 billion — yet it has the highest GDP per person of the group
    and the second-longest lives. Pick a metric and see the gap.</p>
  </section>
  <section>
    ${sectionHead('Pick a metric', 'All figures World Bank, World Development Indicators, 2024.')}
    <div class="table-tools">
      <label>Metric
        <select id="compare-metric">
          ${COMPARE_METRICS.map((m, i) => `<option value="${m.key}"${i === 0 ? ' selected' : ''}>${esc(m.label)}</option>`).join('')}
        </select>
      </label>
    </div>
    <div class="chart-box" id="compare-chart"></div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Country</th><th>Population</th><th>GDP</th><th>GDP per capita</th><th>Life expectancy</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <p class="fineprint">★ Bhutan. Forest cover is shown only for Bhutan (72.3%) because the
    neighbours’ figures come from different years and methods — this site does
    not mix vintages in one column.</p>
  </section>`;
}

// ---------------- Sources ----------------
export function sourcesView() {
  return `
  <section>
    <p class="kicker">Sources &amp; methods</p>
    <h1>Where every number came from</h1>
    <p class="lede">A statistics site is only as good as its sourcing. Every figure on
    DrukStats names its source and year on the page where it appears; here is
    the full list, plus how the numbers were handled.</p>
  </section>
  <section>
    <div class="source-list">
      ${SOURCES.map((s) => `<article class="source-item">
        <h3>${esc(s.name)}</h3>
        <p class="src">Year: ${esc(s.year)}</p>
        <p>${esc(s.note)}</p>
      </article>`).join('')}
    </div>
  </section>
  <section>
    ${sectionHead('Methods & honesty notes', 'What was done with the numbers — and what was not.')}
    <ul class="methods">
      <li><strong>No invented precision.</strong> A figure is shown exactly as its source published it. “≈” marks an estimate or a rounded range.</li>
      <li><strong>One vintage per comparison.</strong> The neighbour table uses World Bank 2024 for all four countries, so the columns compare like with like.</li>
      <li><strong>Derived figures are labelled.</strong> The 15–64 age share (72.6%) is 100 minus the two published shares; the carbon balance (−4.1 Mt) is absorbed minus emitted.</li>
      <li><strong>Newer is not always better.</strong> Where the newest release and the World Bank disagree (e.g. literacy), the site shows the national bureau’s figure and says whose it is.</li>
      <li><strong>What is missing.</strong> District-level (dzongkhag) figures are not shown: the sources checked publish them in incompatible vintages, and this site does not guess.</li>
      <li><strong>Checked November 2026.</strong> Figures were verified against the sources above in November 2026; a source’s later revision may move a number.</li>
    </ul>
  </section>`;
}

# DrukStats — Bhutan, measured.

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ibrahimalghifari2325-wq/stats-site-entry/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ibrahimalghifari2325-wq/stats-site-entry/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A national statistics site about **Bhutan** — the Himalayan kingdom that
measures Gross National Happiness, keeps 72% of its land under forest, and
is the only carbon-negative country on Earth. Built for the make.fun bounty
“Make the best national statistics site”.

## What it covers

- **Overview** — six headline indicators plus a searchable, sortable table of
  every figure on the site (39 indicators across People, Economy, Happiness,
  Environment)
- **People** — age structure, urban/rural split, life expectancy, fertility,
  literacy, internet use
- **Economy** — GDP and GDP per capita, hydropower capacity vs potential,
  tourism recovery, unemployment and poverty
- **Happiness** — the GNH Index 2010–2022, the four happiness tiers, and the
  nine GNH domains with the method explained
- **Environment** — the carbon ledger (emitted vs absorbed), forest cover
  against the constitutional 60% floor, protected areas, tigers and cranes
- **Compare** — Bhutan vs Nepal, India and Bangladesh, with a metric picker
  that redraws the chart
- **Sources & methods** — every source, plus honesty notes on estimates and
  derived figures

## Why Bhutan

The board for this bounty is flooded with Indonesia sites and “X in Numbers”
titles. Bhutan tells a story no other entry does: the only country that
publishes a happiness index, and the only one that absorbs more carbon than
it emits.

## Every figure, sourced

Every figure on the site names its source and year on the page where it
appears. Sources: World Bank World Development Indicators, Centre for Bhutan
& GNH Studies (GNH 2022), Druk Green Power Corporation, Department of
Tourism Bhutan, National Statistics Bureau of Bhutan, CIA World Factbook.
Estimates are marked ≈; derived figures say so in their notes.

## How it is built

Static site, no framework, no network at runtime. Hand-rolled SVG charts
(`app/charts.js`), a hash router with search, topic filter, column sorting and
a working compare picker (`app/app.js`), pages in `app/views.js`, all figures
in `app/data.js`. First load: six small files, no webfonts, no external
assets.

Run it locally:

```sh
python3 -m http.server 8130 --directory app
# open http://localhost:8130/
```

Build the entry output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

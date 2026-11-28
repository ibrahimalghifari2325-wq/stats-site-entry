// DrukStats — the data behind the site.
// Every figure below was checked against its named source in November 2026.
// Nothing here is invented: where a value is an estimate the label says so,
// and every figure carries the source and year it came from.

export const SITE = {
  name: 'DrukStats',
  tagline: 'Bhutan, measured.',
  country: 'Kingdom of Bhutan',
  localName: 'Druk Yul — Land of the Thunder Dragon',
  capital: 'Thimphu',
  currency: 'Ngultrum (Nu), pegged 1:1 to the Indian rupee',
  area: '38,394 km²',
  districts: '20 dzongkhags (districts)',
  government: 'Constitutional monarchy since 2008',
  updated: 'November 2026',
};

// Sources are numbered; every indicator and chart points at one of these.
export const SOURCES = [
  { id: 'wb', name: 'World Bank, World Development Indicators', year: '2024', note: 'Population, GDP, GDP per capita, growth, life expectancy, age structure, urban share, internet use. The backbone of this site.' },
  { id: 'gnh', name: 'Centre for Bhutan & GNH Studies, GNH 2022', year: '2022 (publ. May 2023)', note: 'National Gross National Happiness survey: 11,052 respondents aged 15+ in all 20 dzongkhags, 33 indicators across 9 domains.' },
  { id: 'dgpc', name: 'Druk Green Power Corporation, Company Profile 2024', year: '2024', note: 'Installed generation capacity, annual generation, hydropower share of GDP.' },
  { id: 'dot', name: 'Department of Tourism, Bhutan', year: '2024–2025', note: 'Visitor arrivals and Sustainable Development Fee receipts.' },
  { id: 'nsb', name: 'National Statistics Bureau of Bhutan', year: '2025', note: 'World Statistics Day 2025 release: literacy, labour, inflation, national accounts.' },
  { id: 'cia', name: 'CIA World Factbook, Bhutan', year: '2024–2025', note: 'Labour force, unemployment, fertility, poverty line, Gini index.' },
  { id: 'wbndc', name: 'World Bank, Bhutan Climate Fund concept note', year: '2018', note: 'Forest cover 72.3%, CO₂ emissions ≈2.2 Mt, forest sink ≈6.3 Mt, hydropower ≈40% of exports.' },
  { id: 'dofps', name: 'Department of Forests & Park Services, Key Forestry Facts', year: '2016', note: 'Protected areas 42.7% of land, 51.4% with biological corridors.' },
  { id: 'tiger', name: 'National Tiger Survey, Bhutan', year: '2021–22', note: 'Wild tiger count.' },
  { id: 'rspn', name: 'Royal Society for Protection of Nature, Bhutan', year: '2024–25', note: 'Black-necked crane count.' },
  { id: 'flux', name: 'FLUX: International Relations Review, McGill', year: '2023', note: 'Forest cover 66% in 2000, for the change over time.' },
  { id: 'psmp', name: 'Bhutan Power System Master Plan 2040', year: '2025', note: 'Feasible hydropower potential ≈33 GW of a 37 GW total.' },
];

export function sourceById(id) {
  return SOURCES.find((s) => s.id === id) || { name: 'Source not listed', year: '', note: '' };
}

// One row per figure. `value` is the display string; `num` is the sortable
// number (null when the figure is not numeric, e.g. a name).
export const INDICATORS = [
  { topic: 'People', label: 'Population', value: '791,524', num: 791524, unit: 'people', year: 2024, src: 'wb', note: 'De facto population, all residents.' },
  { topic: 'People', label: 'Population growth, 2024 → 2025', value: '+0.65%', num: 0.65, unit: '% per year', year: 2025, src: 'wb', note: '791,524 in 2024 to 796,682 in 2025.' },
  { topic: 'People', label: 'Median age', value: '30.9', num: 30.9, unit: 'years', year: 2024, src: 'wb', note: 'Half the population is younger than 31.' },
  { topic: 'People', label: 'Aged 0–14', value: '20.9%', num: 20.9, unit: '% of population', year: 2024, src: 'wb', note: 'One in five Bhutanese is a child.' },
  { topic: 'People', label: 'Aged 65 and over', value: '6.5%', num: 6.5, unit: '% of population', year: 2024, src: 'wb', note: 'The working-age share (15–64) is 72.6%, derived from the two age shares.' },
  { topic: 'People', label: 'Population density', value: '20.6', num: 20.6, unit: 'people per km²', year: 2023, src: 'wb', note: 'One of the least densely settled countries in Asia.' },
  { topic: 'People', label: 'Urban population', value: '42.6%', num: 42.6, unit: '% of population', year: 2024, src: 'wb', note: 'Most Bhutanese still live in rural valleys.' },
  { topic: 'People', label: 'Life expectancy at birth', value: '73.3', num: 73.3, unit: 'years', year: 2024, src: 'wb', note: 'Up from about 47 years in 1960.' },
  { topic: 'People', label: 'Total fertility rate', value: '1.75', num: 1.75, unit: 'children per woman', year: 2025, src: 'cia', note: 'Estimate; below replacement level (2.1).' },
  { topic: 'People', label: 'Literacy rate', value: '70.6%', num: 70.6, unit: '% of population', year: 2025, src: 'nsb', note: 'Youth literacy (ages 15–24) is 97.7%.' },
  { topic: 'People', label: 'Internet users', value: '91.3%', num: 91.3, unit: '% of population', year: 2024, src: 'wb', note: 'Mobile subscriptions stand at 99.8 per 100 people.' },
  { topic: 'People', label: 'Labour force', value: '406,500', num: 406500, unit: 'people aged 15+', year: 2024, src: 'cia', note: 'Labour-force participation is 64.9% of people aged 15+.' },
  { topic: 'Economy', label: 'GDP', value: '$3.35 billion', num: 3.35, unit: 'billion current US$', year: 2024, src: 'wb', note: 'Ranked about 179th of 214 economies.' },
  { topic: 'Economy', label: 'GDP per capita', value: '$4,228', num: 4228, unit: 'current US$', year: 2024, src: 'wb', note: '$3,831 in 2023; $4,493 in 2025.' },
  { topic: 'Economy', label: 'GDP growth', value: '7.5%', num: 7.5, unit: '% per year', year: 2024, src: 'wb', note: 'Real growth; NSB recorded 7.7% in Q1 2025.' },
  { topic: 'Economy', label: 'GNI per capita, Atlas method', value: '$3,740', num: 3740, unit: 'current US$', year: 2023, src: 'wb', note: 'World Bank Atlas method, for cross-country comparison.' },
  { topic: 'Economy', label: 'Hydropower installed capacity', value: '≈2,450 MW', num: 2450, unit: 'megawatts', year: 2024, src: 'dgpc', note: 'Punatsangchhu-II (1,020 MW) joined the grid in 2025, lifting the total past 3,400 MW.' },
  { topic: 'Economy', label: 'Hydropower potential, feasible', value: '≈33,000 MW', num: 33000, unit: 'megawatts', year: 2025, src: 'psmp', note: 'Only about a tenth of it is built so far.' },
  { topic: 'Economy', label: 'Hydropower share of exports', value: '≈40%', num: 40, unit: '% of exports', year: 2018, src: 'wbndc', note: 'Electricity sold to India is Bhutan’s biggest export.' },
  { topic: 'Economy', label: 'Electricity generation', value: '10,090 GWh', num: 10090, unit: 'gigawatt-hours', year: 2023, src: 'dgpc', note: '100% of it from hydropower; about 72% is exported.' },
  { topic: 'Economy', label: 'Tourist arrivals', value: '145,065', num: 145065, unit: 'visitors', year: 2024, src: 'dot', note: '103,066 in 2023; 209,376 in 2025; pre-pandemic peak ≈315,600 in 2019.' },
  { topic: 'Economy', label: 'Sustainable Development Fee', value: '$100', num: 100, unit: 'per person per night', year: 2024, src: 'dot', note: 'Halved from $200 in September 2023, until August 2027. SDF receipts: $29.35m in 2024.' },
  { topic: 'Economy', label: 'Unemployment rate', value: '2.9%', num: 2.9, unit: '% of labour force', year: 2024, src: 'cia', note: 'Youth unemployment (15–24) is 13.8%.' },
  { topic: 'Economy', label: 'Poverty rate', value: '12.4%', num: 12.4, unit: '% of population', year: 2022, src: 'cia', note: 'Below the national poverty line; Gini index 28.5.' },
  { topic: 'Economy', label: 'Inflation, consumer prices', value: '2.8%', num: 2.8, unit: '% per year', year: 2024, src: 'cia', note: 'NSB recorded 3.6–3.9% in mid-2025.' },
  { topic: 'Economy', label: 'Education spending', value: '5.8%', num: 5.8, unit: '% of GDP', year: 2023, src: 'wb', note: 'Mean years of schooling: 5.8.' },
  { topic: 'Happiness', label: 'Gross National Happiness Index', value: '0.781', num: 0.781, unit: 'index, 0–1', year: 2022, src: 'gnh', note: '0.743 in 2010; 0.756 in 2015. The only national index of its kind.' },
  { topic: 'Happiness', label: 'People classified as happy', value: '48.1%', num: 48.1, unit: '% of people 15+', year: 2022, src: 'gnh', note: 'Deeply happy 9.5%, extensively happy 38.6%.' },
  { topic: 'Happiness', label: 'Narrowly happy', value: '45.5%', num: 45.5, unit: '% of people 15+', year: 2022, src: 'gnh', note: 'Sufficient in 50–66% of the 33 indicators; counted as not yet happy.' },
  { topic: 'Happiness', label: 'Unhappy', value: '6.4%', num: 6.4, unit: '% of people 15+', year: 2022, src: 'gnh', note: 'Sufficient in fewer than half the indicators.' },
  { topic: 'Happiness', label: 'GNH Index, urban areas', value: '0.796', num: 0.796, unit: 'index, 0–1', year: 2022, src: 'gnh', note: 'Rural areas scored 0.771.' },
  { topic: 'Happiness', label: 'GNH survey respondents', value: '11,052', num: 11052, unit: 'people', year: 2022, src: 'gnh', note: 'Face-to-face interviews in all 20 dzongkhags.' },
  { topic: 'Environment', label: 'Forest cover', value: '72.3%', num: 72.3, unit: '% of land area', year: 2018, src: 'wbndc', note: 'Up from ≈66% in 2000. The constitution mandates at least 60% forest, forever.' },
  { topic: 'Environment', label: 'CO₂ emitted', value: '≈2.2 Mt', num: 2.2, unit: 'million tonnes per year', year: 2018, src: 'wbndc', note: 'Bhutan’s whole economy emits less than a small city.' },
  { topic: 'Environment', label: 'CO₂ absorbed by forests', value: '≈6.3 Mt', num: 6.3, unit: 'million tonnes per year', year: 2018, src: 'wbndc', note: 'Net balance ≈ −4.1 Mt: the world’s only carbon-negative country.' },
  { topic: 'Environment', label: 'Protected areas', value: '42.7%', num: 42.7, unit: '% of land area', year: 2016, src: 'dofps', note: '51.4% including biological corridors. 5 national parks, 4 sanctuaries, 1 strict reserve.' },
  { topic: 'Environment', label: 'Wild tigers', value: '131', num: 131, unit: 'animals', year: 2022, src: 'tiger', note: 'National Tiger Survey 2021–22.' },
  { topic: 'Environment', label: 'Black-necked cranes', value: '709', num: 709, unit: 'birds counted', year: 2025, src: 'rspn', note: 'Annual winter count, 2024–25 season.' },
  { topic: 'Environment', label: 'Electricity from hydropower', value: '100%', num: 100, unit: '% of generation', year: 2024, src: 'dgpc', note: 'Every kilowatt-hour Bhutan generates comes from its rivers.' },
];

// Series for the charts. Each point is {label, value, note}.
export const SERIES = {
  gdpPerCapita: [
    { label: '2023', value: 3831, note: 'World Bank WDI' },
    { label: '2024', value: 4228, note: 'World Bank WDI' },
    { label: '2025', value: 4493, note: 'World Bank WDI' },
  ],
  population: [
    { label: '1960', value: 224100, note: 'World Bank WDI' },
    { label: '2000', value: 596900, note: 'World Bank WDI' },
    { label: '2024', value: 791524, note: 'World Bank WDI' },
  ],
  tourists: [
    { label: '2019', value: 315600, note: 'Dept. of Tourism (pre-pandemic peak)' },
    { label: '2023', value: 103066, note: 'Dept. of Tourism' },
    { label: '2024', value: 145065, note: 'Dept. of Tourism' },
    { label: '2025', value: 209376, note: 'Dept. of Tourism' },
  ],
  gnh: [
    { label: '2010', value: 0.743, note: 'GNH Survey' },
    { label: '2015', value: 0.756, note: 'GNH Survey' },
    { label: '2022', value: 0.781, note: 'GNH Survey' },
  ],
  forest: [
    { label: '2000', value: 66, note: 'FLUX / McGill' },
    { label: '2024', value: 72.3, note: 'World Bank / DoFPS' },
  ],
  carbon: [
    { label: 'Emitted', value: 2.2, note: '≈2.2 Mt CO₂ per year' },
    { label: 'Absorbed', value: 6.3, note: '≈6.3 Mt CO₂ per year' },
  ],
  ageGroups: [
    { label: '0–14', value: 20.9, note: 'World Bank WDI, 2024' },
    { label: '15–64', value: 72.6, note: 'Derived from the two published shares' },
    { label: '65+', value: 6.5, note: 'World Bank WDI, 2024' },
  ],
  gnhTiers: [
    { label: 'Deeply happy', value: 9.5, note: 'Sufficient in 77%+ of indicators' },
    { label: 'Extensively happy', value: 38.6, note: 'Sufficient in 66–77%' },
    { label: 'Narrowly happy', value: 45.5, note: 'Sufficient in 50–66%' },
    { label: 'Unhappy', value: 6.4, note: 'Sufficient in under 50%' },
  ],
};

// The nine GNH domains (Centre for Bhutan & GNH Studies, 2022).
export const GNH_DOMAINS = [
  { name: 'Psychological wellbeing', desc: 'Life satisfaction, positive and negative emotions, spirituality.' },
  { name: 'Health', desc: 'Self-reported health, healthy days, disability, mental health.' },
  { name: 'Education', desc: 'Literacy, schooling, knowledge, values.' },
  { name: 'Time use', desc: 'Work hours, sleep, and time for family and leisure.' },
  { name: 'Cultural diversity & resilience', desc: 'Language, tradition, festivals, artisan skills.' },
  { name: 'Good governance', desc: 'Trust in government, rights, political participation.' },
  { name: 'Community vitality', desc: 'Family bonds, safety, trust, volunteering.' },
  { name: 'Ecological diversity & resilience', desc: 'Pollution, wildlife, responsibility for nature.' },
  { name: 'Living standards', desc: 'Income, housing, assets, hardship.' },
];

// Neighbour comparison (World Bank WDI, 2024, unless noted).
export const COMPARE = [
  { country: 'Bhutan', pop: 791524, popText: '0.79m', gdp: 3.35, gdpText: '$3.35bn', gdpCap: 4228, life: 73.3, forest: 72.3 },
  { country: 'Nepal', pop: 29651054, popText: '29.65m', gdp: 42.91, gdpText: '$42.91bn', gdpCap: 1447, life: 71, forest: null },
  { country: 'India', pop: 1450000000, popText: '≈1.45bn', gdp: 3909.89, gdpText: '$3,910bn', gdpCap: 2695, life: 72, forest: null },
  { country: 'Bangladesh', pop: 173562364, popText: '173.56m', gdp: 450.12, gdpText: '$450.12bn', gdpCap: 2593, life: 75, forest: null },
];

export const COMPARE_METRICS = [
  { key: 'gdpCap', label: 'GDP per capita (US$, 2024)', fmt: (v) => '$' + v.toLocaleString('en-US') },
  { key: 'life', label: 'Life expectancy (years, 2024)', fmt: (v) => v + ' years' },
  { key: 'pop', label: 'Population (2024)', fmt: (v) => v.toLocaleString('en-US') },
  { key: 'gdp', label: 'GDP (billion US$, 2024)', fmt: (v) => '$' + v.toLocaleString('en-US') + 'bn' },
];

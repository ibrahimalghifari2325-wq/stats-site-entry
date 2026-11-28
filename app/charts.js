// DrukStats — small hand-rolled SVG charts. No library, no network:
// every chart is a string of SVG built from plain numbers.

const PALETTE = ['#14532d', '#e07b1f', '#b8860b', '#7b1e26', '#2e7d6b', '#4a6fa5'];

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtNum(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 2) + 'm';
  if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'k';
  return String(n);
}

// Vertical bars. `points` is [{label, value, note}]; `max` caps the scale.
export function barChart(points, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 260;
  const padL = 52, padB = 34, padT = 30, padR = 10;
  const max = opts.max || Math.max(...points.map((p) => p.value)) * 1.12;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const slot = innerW / points.length;
  const barW = Math.min(64, slot * 0.58);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || 'Bar chart')}">`;
  // gridlines + y labels
  for (let g = 0; g <= 4; g++) {
    const v = (max / 4) * g;
    const y = padT + innerH - (v / max) * innerH;
    s += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e3dcc9" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6b6558">${esc(opts.yfmt ? opts.yfmt(v) : fmtNum(Math.round(v)))}</text>`;
  }
  points.forEach((p, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    const bh = (p.value / max) * innerH;
    const y = padT + innerH - bh;
    const color = PALETTE[i % PALETTE.length];
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${bh.toFixed(1)}" rx="4" fill="${color}"/>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 7).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e2b22">${esc(opts.vfmt ? opts.vfmt(p.value) : fmtNum(p.value))}</text>`;
    s += `<text x="${(x + barW / 2).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="12" fill="#4a4438">${esc(p.label)}</text>`;
  });
  s += '</svg>';
  return s;
}

// Horizontal bars, good for comparing countries or long labels.
export function hbarChart(points, opts = {}) {
  const w = opts.width || 560;
  const rowH = opts.rowHeight || 44;
  const h = points.length * rowH + 46;
  const padL = opts.labelWidth || 110, padR = 64, padT = 10;
  const max = opts.max || Math.max(...points.map((p) => p.value)) * 1.08;
  const innerW = w - padL - padR;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || 'Horizontal bar chart')}">`;
  points.forEach((p, i) => {
    const y = padT + i * rowH;
    const bw = Math.max(2, (p.value / max) * innerW);
    const color = p.highlight ? '#e07b1f' : PALETTE[i % PALETTE.length];
    s += `<text x="${padL - 10}" y="${y + 21}" text-anchor="end" font-size="13" font-weight="${p.highlight ? 700 : 400}" fill="#1e2b22">${esc(p.label)}</text>`;
    s += `<rect x="${padL}" y="${y + 6}" width="${bw.toFixed(1)}" height="20" rx="4" fill="${color}"/>`;
    s += `<text x="${(padL + bw + 8).toFixed(1)}" y="${y + 21}" font-size="12" font-weight="700" fill="#1e2b22">${esc(opts.vfmt ? opts.vfmt(p.value) : fmtNum(p.value))}</text>`;
  });
  s += `<text x="${padL}" y="${h - 8}" font-size="11" fill="#6b6558">${esc(opts.foot || '')}</text>`;
  s += '</svg>';
  return s;
}

// Donut: `parts` is [{label, value, color}]. Values are shares of a whole.
export function donut(parts, opts = {}) {
  const size = opts.size || 220;
  const c = size / 2;
  const r = size / 2 - 14;
  const hole = r * 0.62;
  const total = parts.reduce((a, p) => a + p.value, 0);
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(opts.label || 'Donut chart')}">`;
  let angle = -Math.PI / 2;
  parts.forEach((p) => {
    const frac = p.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = c + r * Math.cos(a0), y0 = c + r * Math.sin(a0);
    const x1 = c + r * Math.cos(a1), y1 = c + r * Math.sin(a1);
    const xi1 = c + hole * Math.cos(a1), yi1 = c + hole * Math.sin(a1);
    const xi0 = c + hole * Math.cos(a0), yi0 = c + hole * Math.sin(a0);
    s += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${hole.toFixed(1)} ${hole.toFixed(1)} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${p.color}"/>`;
    angle = a1;
  });
  s += `<text x="${c}" y="${c - 4}" text-anchor="middle" font-size="26" font-weight="800" fill="#1e2b22">${esc(opts.center || '')}</text>`;
  s += `<text x="${c}" y="${c + 18}" text-anchor="middle" font-size="11" fill="#6b6558">${esc(opts.centerSub || '')}</text>`;
  s += '</svg>';
  return s;
}

// 100% stacked bar with a legend underneath.
export function stackedBar(parts, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 96;
  const total = parts.reduce((a, p) => a + p.value, 0);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || 'Stacked bar')}">`;
  let x = 0;
  parts.forEach((p) => {
    const bw = (p.value / total) * w;
    s += `<rect x="${x.toFixed(1)}" y="8" width="${bw.toFixed(1)}" height="34" fill="${p.color}"/>`;
    if (bw > 56) {
      s += `<text x="${(x + bw / 2).toFixed(1)}" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${p.value}%</text>`;
    }
    x += bw;
  });
  // legend in two columns
  let lx = 0, ly = 58;
  parts.forEach((p, i) => {
    if (i === 2) { lx = w / 2; ly = 58; }
    s += `<rect x="${lx}" y="${ly}" width="12" height="12" fill="${p.color}"/>`;
    s += `<text x="${lx + 18}" y="${ly + 11}" font-size="12" fill="#1e2b22">${esc(p.label)} — ${p.value}%</text>`;
    ly += 20;
  });
  s += '</svg>';
  return s;
}

// A thin "progress" bar for one share, e.g. forest cover vs the 60% floor.
export function gauge(value, max, opts = {}) {
  const w = opts.width || 560;
  const h = 46;
  const fill = Math.min(100, (value / max) * 100);
  const mark = opts.mark != null ? (opts.mark / max) * 100 : null;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || 'Gauge')}">`;
  s += `<rect x="0" y="10" width="${w}" height="16" rx="8" fill="#e8e1cf"/>`;
  s += `<rect x="0" y="10" width="${(w * fill / 100).toFixed(1)}" height="16" rx="8" fill="#14532d"/>`;
  if (mark != null) {
    s += `<line x1="${(w * mark / 100).toFixed(1)}" y1="4" x2="${(w * mark / 100).toFixed(1)}" y2="32" stroke="#7b1e26" stroke-width="2"/>`;
    s += `<text x="${(w * mark / 100).toFixed(1)}" y="44" text-anchor="middle" font-size="11" fill="#7b1e26">${esc(opts.markLabel || '')}</text>`;
  }
  s += `<text x="${w}" y="8" text-anchor="end" font-size="12" font-weight="700" fill="#1e2b22">${esc(opts.valueLabel || (value + '%'))}</text>`;
  s += '</svg>';
  return s;
}

(() => {
const D = window.DATA, $ = s => document.querySelector(s), B = 'var(--blue)', R = 'var(--red)', G = 'var(--gold)', M = 'var(--mute)', INK = 'var(--ink)', LINE = 'var(--line)';
const num = (v, d = 1) => { const a = Math.abs(v).toFixed(d); return +a === 0 ? a : (v < 0 ? '−' : '+') + a; };
const rect = (x, y, w, h, c) => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0, w).toFixed(1)}" height="${Math.max(0, h).toFixed(1)}" fill="${c}"/>`;
const text = (x, y, t, a = 'start', c = '') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" class="${c}">${t}</text>`;
const line = (x1, y1, x2, y2, c = INK, w = 2, e = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${e}/>`;
const put = (id, w, h, s) => { $('#c-' + id).innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img">${s}</svg>`; };
const F = D.H.slice(0, 24).sort((a, b) => b.w - a.w);

{ // cover: one dot per company, 24 in gold
  let s = '', q = 7; const c = 40, pick = new Set(); while (pick.size < 24) { q = (q * 1103515245 + 12345) % 2147483648; pick.add(Math.floor(q / 65536) % 2012); } for (let i = 0; i < 2012; i++) { const g = pick.has(i); s += `<circle cx="${(i % c) * 14.4 + 7}" cy="${Math.floor(i / c) * 14.4 + 7}" r="${g ? 6.6 : 3.6}" fill="${g ? G : '#B9C6DF'}"/>`; } put('cover', 576, 735, s);
}
{ // timeline
  const P = [[110, 'Period A', 'We learn here', B], [550, 'Period B', 'We buy here', B], [990, 'Hidden date', 'We are scored here', 'none']];
  let s = line(110, 60, 550, 60, INK, 4) + line(550, 60, 990, 60, INK, 4, 'stroke-dasharray="4 14" stroke-linecap="round"') + text(330, 38, 'Four quarters', 'middle', 'h') + text(770, 38, 'Unknown', 'middle', 's');
  for (const [x, a, b, c] of P) s += `<circle cx="${x}" cy="60" r="20" fill="${c === 'none' ? '#fff' : c}" stroke="${c === 'none' ? INK : c}" stroke-width="4"/>` + text(x, 124, a, 'middle', 'l') + text(x, 156, b, 'middle', 's'); put('time', 1100, 170, s);
}
{ // size at A against size at B
  const W = 830, H = 620, x = v => 80 + (v + .8) / 7.2 * (W - 90), y = v => H - 70 - (v - 2) / 4.4 * (H - 90); let s = '';
  D.la.forEach((a, i) => { if (a != null) s += `<circle cx="${x(a).toFixed(1)}" cy="${y(D.lb[i]).toFixed(1)}" r="3.4" fill="${a < Math.log10(300) ? R : B}" fill-opacity=".55"/>`; });
  s += line(80, y(2), W, y(2), INK, 2.5) + text(W, y(2) - 14, 'Nobody below ₹100 Cr at Period B', 'end', 'h') + line(x(Math.log10(300)), 20, x(Math.log10(300)), y(2), INK, 2, 'stroke-dasharray="7 7"') + text(x(Math.log10(300)) - 12, 36, 'Our ₹300 Cr floor', 'end', 'h');
  [[0, '₹1 Cr'], [2, '₹100 Cr'], [4, '₹10,000 Cr'], [6, '₹10 lakh Cr']].forEach(([v, t]) => { s += text(x(v), y(2) + 28, t, 'middle', 's'); }); s += text((80 + W) / 2, y(2) + 60, 'Company size at Period A', 'middle', 's') + `<text class="s" text-anchor="middle" transform="translate(56 ${H / 2 - 30}) rotate(-90)">Company size at Period B</text>`; put('scatter', W, H, s);
}
{ // spread of 19 scores
  const N = ['Momentum', 'Latest-quarter sales growth', 'Cash conversion', 'Margin stability', 'Valuation', 'Low volatility', 'P/E', 'PEG', 'ROCE', 'Free cash flow yield', 'Debt / equity', 'Promoter holding', 'Market cap', 'Piotroski F', '3-year sales growth', 'ROE', 'Dividend yield', 'Altman Z', 'Beneish M'], h = 33.2, x0 = 505, k = 26; let s = '';
  D.K.forEach((d, i) => { const y = i * h, w = Math.abs(d.s) * k, f = [13, 17, 18].includes(i), c = d.role === 'Veto' ? R : d.role ? B : M; s += text(300, y + 23, N[i], 'end', f || i < 6 ? 'h' : 's') + rect(d.s < 0 ? x0 - w : x0, y + 4, w, h - 9, c) + text(d.s < 0 ? x0 - w - 9 : x0 + w + 9, y + 23, num(d.s), d.s < 0 ? 'end' : 'start', f || i < 6 ? 'h' : 's'); });
  s += line(x0, 0, x0, 19 * h, INK, 2) + line(0, 6 * h - 1, 900, 6 * h - 1, INK, 2, 'stroke-dasharray="7 7"') + text(900, 6 * h + 25, 'Cut-off', 'end', 'h'); put('spread', 900, 19 * h, s);
}
{ // worst and best fifth
  const N = [[1, 'Sales growth'], [3, 'Margin stability'], [4, 'Valuation'], [0, 'Momentum'], [2, 'Cash conversion'], [5, 'Volatility']], k = 22, y0 = 262; let s = '';
  s += text(10, 24, 'Selectors: the best fifth wins', 'start', 'l') + text(740, 24, 'Vetoes: the worst fifth loses', 'start', 'l');
  N.forEach(([m, n], i) => { const x = 20 + i * 226 + (i > 2 ? 52 : 0), sel = i < 3; [[D.K[m].b, 0, !sel, 'Worst'], [D.K[m].t, 1, sel, 'Best']].forEach(([v, j, on]) => { const h = Math.abs(v) * k, bx = x + j * 86; s += rect(bx, v > 0 ? y0 - h : y0, 76, h, on ? (sel ? B : R) : '#C9CFDB') + text(bx + 38, v > 0 ? y0 - h - 10 : y0 + h + 25, num(v), 'middle', on ? 'h' : 's'); }); s += text(x + 81, 492, n, 'middle', 'l') + text(x + 81, 522, 'worst, best fifth', 'middle', 's'); });
  s += line(0, y0, 1420, y0, INK, 2); put('roles', 1420, 530, s);
}
{ // confidence example
  let s = ''; [['Growth', 59.4], ['Quality', 84.2], ['Value', 96.3], ['Confidence', 80.0]].forEach(([n, v], i) => { const y = i * 84 + (i === 3 ? 22 : 0), c = i === 3 ? G : B; s += text(0, y + 32, n, 'start', i === 3 ? 'l' : '') + rect(170, y + 6, 420, 36, '#EDF0F5') + rect(170, y + 6, v * 4.2, 36, c) + text(660, y + 33, v.toFixed(1), 'end', 'l'); }); s += line(0, 260, 660, 260, INK, 2); put('score', 665, 330, s);
}
{ // funnel: heights are to scale
  const T = [['Worth ₹300 Cr', 'or more'], ['Data complete', 'for all our scores'], ['At most', 'one red flag'], ['Trade ₹0.25 Cr', 'or more a day'], ['One share costs', '₹25,000 or less'], ['Best scores with', 'beta 1 in reach']], N = [2012, 1583, 1134, 1013, 969, 962, 40], x = i => 140 + i * 213.3, cy = 275, h = v => v / 2012 * 175; let s = '';
  T.forEach((t, i) => { const a = N[i], b = N[i + 1], X = x(i), Y = x(i + 1);
    s += `<polygon points="${X},${cy - h(a)} ${Y},${(cy - h(b)).toFixed(1)} ${Y},${(cy + h(b)).toFixed(1)} ${X},${cy + h(a)}" fill="${B}" fill-opacity="${[1, .86, .74, .63, .53, .44][i]}"/>` + line(Y, 66, Y, 545, LINE, 2) + text(Y - 12, 24, t[0], 'end', 's') + text(Y - 12, 52, t[1], 'end', 's') + text(Y - 12, 505, b.toLocaleString('en-IN'), 'end', 'big') + text(Y - 12, 538, (b / 20.12).toFixed(1) + '%', 'end', 's'); });
  s += rect(x(6) - 5, cy - 10, 10, 20, G) + text(118, cy + 6, '2,012', 'end', 'big') + text(118, cy + 38, 'companies', 'end', 's'); put('funnel', 1425, 560, s);
}
{ // beta ranges, values from B/summary.json
  const x = v => 20 + (v - .8) / 1.2 * 620; let s = '';
  [['Top 40 by score', 1.2447, 1.9136, M, '1.24', '1.91'], ['Our 40', .98, 1.7671, B, '0.98', '1.77']].forEach(([n, a, b, c, p, q], i) => { const y = 48 + i * 74; s += rect(x(a), y, x(b) - x(a), 50, c) + text(x(a) - 10, y + 33, p, 'end', 'h') + text(x(b) + 10, y + 33, q, 'start', 'h') + `<text x="${((x(a) + x(b)) / 2).toFixed(1)}" y="${y + 33}" text-anchor="middle" class="h" style="fill:${i ? '#fff' : INK}">${n}</text>`; });
  s += line(x(1), 26, x(1), 208, INK, 3) + text(x(1), 16, 'Beta 1, the market', 'middle', 'h') + line(x(.8), 208, x(2), 208, INK, 2);
  [.8, 1, 1.2, 1.4, 1.6, 1.8, 2].forEach(v => { s += line(x(v), 208, x(v), 215, INK, 2) + text(x(v), 238, v.toFixed(1), 'middle', 's'); }); put('beta', 665, 245, s);
}
{ // 60 samples
  const c = {}; let s = ''; const x = r => 30 + (r + 4) / 22 * 740, W = 740 / 11, y0 = 500;
  [...D.C].sort((a, b) => a - b).forEach(r => { const b = Math.floor(r / 2) * 2; c[b] = (c[b] || 0) + 1; }); for (const b in c) { const v = +b; s += rect(x(v) + 2, y0 - c[b] * 44, W - 4, c[b] * 44, v < 0 ? R : B) + text(x(v) + W / 2, y0 - c[b] * 44 - 10, c[b], 'middle', 'h'); }
  s += line(20, y0, 780, y0, INK, 2); [-4, 0, 4, 8, 12, 16].forEach(v => { s += text(x(v), y0 + 30, v ? num(v, 0) + '%' : '0%', 'middle', 's'); }); s += text(400, y0 + 68, 'Return of each sample; bar height is the number of samples', 'middle', 's'); put('hist', 800, 575, s);
}
{ // ranked confidence
  const r = [...D.H].sort((a, b) => b.s - a.s), y = v => 520 - (v - 60) * 13.6; let s = line(0, y(80), 1420, y(80), INK, 2, 'stroke-dasharray="7 7"') + text(1420, y(80) - 12, 'Confidence 80', 'end', 'h');
  r.forEach((h, i) => { const x = 20 + i * 35.4, k = i < 24; s += line(x, 520, x, y(h.s), k ? G : LINE, 5) + `<circle cx="${x}" cy="${y(h.s).toFixed(1)}" r="11" fill="${k ? G : M}"/>`; if ([0, 23, 24, 39].includes(i)) s += text(x + (i === 23 ? 12 : i === 24 ? 8 : 0), y(h.s) - (i === 23 ? 34 : 20), h.s.toFixed(1), i === 23 ? 'end' : i === 24 ? 'start' : 'middle', 'h'); });
  s += line(0, 520, 1420, 520, INK, 2) + text(20 + 11.5 * 35.4, 558, '24 kept', 'middle', 'l') + text(20 + 31.5 * 35.4, 558, '16 removed', 'middle', 'l') + text(0, 558, 'Axis starts at 60', 'start', 's'); put('rank', 1420, 570, s);
}
{ // weights: optimiser weights of the 24 scaled to 100%, then final
  const k = 25, y0 = 350, tot = F.reduce((q, h) => q + h.cw, 0) / 100, n = v => v > 3.9 && Math.abs(v - Math.round(v)) < .05 ? Math.round(v) : v.toFixed(1);
  let s = line(0, y0 - 10 * k, 1420, y0 - 10 * k, INK, 2, 'stroke-dasharray="7 7"') + text(1420, y0 - 10 * k - 12, '10% limit', 'end', 'h') + rect(760, 8, 22, 22, '#C9CFDB') + text(792, 27, 'Code weights, scaled to 100%') + rect(1180, 8, 22, 22, G) + text(1212, 27, 'Final weights');
  F.forEach((h, i) => { const x = i * 59.4, g = h.cw / tot, t = (cx, y, v, c, z) => `<text x="${cx.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" class="${c}" style="font-size:${z}px">${v}</text>`;
    s += rect(x, y0 - g * k, 25, g * k, '#C9CFDB') + rect(x + 27, y0 - h.w * k, 27, h.w * k, G) + t(x + (i ? 12.5 : 9), y0 - g * k - 7, g.toFixed(1), 's', 16) + t(x + (i ? 40.5 : 43), y0 - h.w * k - 7, n(h.w), 'h', 18) + t(x + 27, y0 + 28, h.id.slice(3), 's', 18); });
  s += line(0, y0, 1420, y0, INK, 2); put('weights', 1420, 385, s);
}
{ // sectors
  const m = {}; F.forEach(h => m[h.sec] = (m[h.sec] || 0) + h.w); const a = Object.entries(m).sort((p, q) => q[1] - p[1]); let s = ''; a.forEach(([n, v], i) => { const y = i * 42; s += text(370, y + 26, n.replace('Automobile and Auto Components', 'Automobile and components'), 'end') + rect(388, y + 4, v * 21, 30, B) + text(388 + v * 21 + 10, y + 27, v.toFixed(1), 'start', 'h'); }); put('sector', 830, a.length * 42, s);
}
{ // holdings
  const inr = n => n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), sh = s => ({ 'Automobile and Auto Components': 'Automobile', 'Fast Moving Consumer Goods': 'FMCG', 'Oil, Gas & Consumable Fuels': 'Oil and gas', 'Information Technology': 'IT', 'Construction Materials': 'Construction' }[s] || s);
  $('#c-hold').innerHTML = [0, 12].map(o => `<table class="hold"><tr><th>AM-ID</th><th>Sector</th><th>Units</th><th>Price ₹</th><th>Cost ₹</th><th>%</th><th>Beta</th><th>Conf.</th></tr>${F.slice(o, o + 12).map(h => `<tr><td>${h.id.slice(3)}</td><td>${sh(h.sec)}</td><td>${h.u.toLocaleString('en-IN')}</td><td>${inr(h.p)}</td><td>${inr(h.cost)}</td><td>${h.w.toFixed(1)}</td><td>${h.b.toFixed(2)}</td><td>${h.s.toFixed(1)}</td></tr>`).join('')}</table>`).join('');
}

// ---- navigation
const root = document.documentElement, S = [...document.querySelectorAll('section')]; let cur = -1, lock;
const size = () => { root.style.fontSize = Math.min(innerWidth / 160, innerHeight / 90) + 'px'; }; size(); addEventListener('resize', size);
const show = i => { i = Math.max(0, Math.min(S.length - 1, i)); if (i === cur) return; cur = i; S.forEach((s, j) => { s.classList.toggle('on', j === i); s.setAttribute('aria-hidden', j !== i); }); const d = S[i].dataset; $('#who').innerHTML = `<b>${d.who}</b>${d.job}`; $('#num').textContent = `${i + 1} / ${S.length}`; document.body.classList.toggle('first', i === 0); history.replaceState(null, '', '#' + (i + 1)); };
const full = async () => { try { if (!document.fullscreenElement) await root.requestFullscreen({ navigationUI: 'hide' }); lock = await navigator.wakeLock?.request('screen'); } catch {} };
let started = false; const next = () => { if (cur === 0 && !started) { started = true; full(); } show(cur + 1); }, prev = () => show(cur - 1);
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key;
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); next(); } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
  else if (k === 'Home') show(0); else if (k === 'End') show(S.length - 1); else if (k === 'f' || k === 'F') document.fullscreenElement ? document.exitFullscreen() : full(); });
let tx = 0, sw = 0; addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true }); addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 45) { sw = Date.now(); d < 0 ? next() : prev(); } });
document.addEventListener('click', e => { if (Date.now() - sw < 500) return; cur > 0 && e.clientX < innerWidth * .2 ? prev() : next(); });
let t; addEventListener('mousemove', () => { root.classList.remove('nocur'); clearTimeout(t); t = setTimeout(() => root.classList.add('nocur'), 2200); });
show((parseInt(location.hash.slice(1)) || 1) - 1); window.__show = show; window.__n = S.length; window.__cur = () => cur;
})();

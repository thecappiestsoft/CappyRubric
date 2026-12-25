/* CappyRubric – punkty, oceny, analiza klasy, tekst dla ucznia. Bez ekranu, działa też w Node. */
(function (g) {
  'use strict';
  const R = g.RB = {}, e9 = 1e-9;
  R.maks = k => Math.max(0, ...k.levels.map(l => l.pts));
  R.poziom = (k, a) => a && a.levels && k.levels.find(l => l.id === a.levels[k.id]) || null;
  R.komentarz = (k, a) => { const w = a && a.comments && a.comments[k.id]; if (typeof w === 'string') return w; const l = R.poziom(k, a); return l ? l.comment : ''; };
  /* ocena: pierwszy próg od góry, który jest osiągnięty; z plusem w górnej, a z minusem w dolnej ćwiartce przedziału */
  R.ocena = (p, skala, pm) => { const s = skala.slice().sort((a, b) => b.min - a.min), i = s.findIndex(x => p >= x.min - e9); if (i < 0) return s.length ? s[s.length - 1].grade : ''; let z = ''; if (pm) { const g1 = i ? s[i - 1].min : 1, d = g1 - s[i].min; if (d > 0) { const c = (p - s[i].min) / d; if (c >= .75 - e9 && i > 0) z = '+'; else if (c < .25 - e9 && i < s.length - 1) z = '-'; } } return s[i].grade + z; };
  R.wynik = (r, a, skala, pm) => { let p = 0, m = 0, ile = 0; r.criteria.forEach(k => { const l = R.poziom(k, a); m += R.maks(k) * k.weight; if (l) { p += l.pts * k.weight; ile++; } }); p += a && +a.bonus || 0; p = Math.max(0, p); const pelny = ile === r.criteria.length && ile > 0, pr = m ? p / m : 0; return { p: Math.round(p * 100) / 100, m: Math.round(m * 100) / 100, pr, ile, pelny, ocena: pelny ? R.ocena(pr, skala, pm) : '' }; };
  /* cyfra = liczba punktów, a gdy punkty nie są różnymi cyframi – numer poziomu */
  R.klawisze = k => { const p = k.levels.map(l => l.pts), cyfry = p.every(x => Number.isInteger(x) && x >= 0 && x <= 9) && new Set(p).size === p.length; return k.levels.map((l, i) => cyfry ? String(l.pts) : i < 9 ? String(i + 1) : ''); };
  R.proc = (k, a) => { const l = R.poziom(k, a), m = R.maks(k); return l && m ? l.pts / m : null; };
  R.analiza = (r, prace) => r.criteria.map(k => { const w = prace.map(a => ({ s: a.student, p: R.proc(k, a) })).filter(x => x.p != null); return { k, n: w.length, sr: w.length ? w.reduce((a, x) => a + x.p, 0) / w.length : null, slabe: w.filter(x => x.p < .5).sort((a, b) => a.p - b.p).map(x => x.s) }; }).sort((a, b) => (a.sr == null ? 2 : a.sr) - (b.sr == null ? 2 : b.sr));
  R.liczba = (x, pl = true) => { const s = String(Math.round(x * 100) / 100); return pl ? s.replace('.', ',') : s; };
  R.tekst = (r, a, w, o) => { const l = [o.tytul + (o.imie ? ' – ' + o.imie : '')]; r.criteria.forEach(k => { const q = R.poziom(k, a); if (!q) return; const c = R.komentarz(k, a).trim(); l.push('• ' + k.name + (o.punkty ? ` (${R.liczba(q.pts * k.weight, o.pl)}/${R.liczba(R.maks(k) * k.weight, o.pl)})` : '') + ': ' + (c || q.desc)); }); if (a.note && a.note.trim()) l.push('', a.note.trim()); if (o.punkty) l.push('', (o.pl ? 'Punkty: ' : 'Points: ') + R.liczba(w.p, o.pl) + '/' + R.liczba(w.m, o.pl) + ' (' + Math.round(w.pr * 100) + '%)'); if (o.ocena && w.ocena) l.push((o.pl ? 'Ocena: ' : 'Grade: ') + w.ocena); return l.join('\n'); };
  R.SKALE = {
    zwykla: ['Zwykła 1–6|Usual 1–6', [[.95, '6'], [.85, '5'], [.7, '4'], [.5, '3'], [.3, '2'], [0, '1']]],
    lagodna: ['Łagodniejsza 1–6|Gentler 1–6', [[.91, '6'], [.75, '5'], [.6, '4'], [.45, '3'], [.3, '2'], [0, '1']]],
    litery: ['Litery A–F|Letters A–F', [[.9, 'A'], [.8, 'B'], [.7, 'C'], [.6, 'D'], [.5, 'E'], [0, 'F']]],
    zal: ['Zaliczone od 50%|Pass from 50%', [[.5, 'zal.'], [0, 'nzal.']]]
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
})(typeof window !== 'undefined' ? window : globalThis);

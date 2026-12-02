/* =========================================================================
   CE 414 exam prep: hand calculations with new numbers every time
   A week file asks for one with { type: "gen", gen: "idw", ... }. When a test
   is built, the test's own seeded random numbers pick the inputs, so the same
   test code gives the same numbers, and a new test gives new ones.
   Every generator returns { prompt, detail, choices, answer: 0, explain }.
   The wrong choices are the mistakes people really make (forgetting a step,
   swapping cut and fill, the midpoint instead of the mean), never random noise.
   ========================================================================= */
(function (root) {
  "use strict";

  const EX = root.EX || {};
  EX.gens = EX.gens || {};
  const gen = (name, fn) => (EX.gens[name] = fn);

  const fmt = (x, d = 0) => Number(x).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

  // Four distinct choices, the right one first (the test shuffles them).
  // Distractors that print the same as the answer or each other are dropped,
  // and the gap is filled with near misses so there are always four.
  function four(correct, wrongs, show) {
    const out = [show(correct)];
    for (const w of wrongs) {
      const s = show(w);
      if (Number.isFinite(w) && !out.includes(s) && out.length < 4) out.push(s);
    }
    for (let k = 1; out.length < 4 && k < 40; k++) {
      for (const f of [1 + 0.25 * k, 1 - 0.2 * k, 1 + 0.5 * k]) {
        const s = show(correct * f + (correct === 0 ? k : 0));
        if (!out.includes(s) && out.length < 4) out.push(s);
      }
    }
    return out;
  }
  EX.four = four;

  /* ---------------- Week 8: floods and HAND ---------------- */

  gen("gage-depth", (r) => {
    const g = r.int(560, 920) / 100; // gage height, ft
    const h = (g - 3.2) * 0.3048;
    const show = (x) => `${fmt(x, 3)} m`;
    return {
      prompt: `The rating gives a gage height of ${fmt(g, 2)} ft for your flow. The rating's zero-flow level is a gage height of 3.20 ft, and the gage datum is 4,493.22 ft above NAVD 88. What flood depth h goes into HAND?`,
      detail: "h = (gage height − zero-flow level) × 0.3048",
      choices: four(h, [g * 0.3048, g - 3.2, (g + 3.2) * 0.3048], show),
      answer: 0,
      explain: `h = (${fmt(g, 2)} − 3.20) × 0.3048 = ${show(h)}. Depth is measured from the zero-flow level, because HAND is measured from the stream. The datum cancels: h is the difference of two gage heights, so you never add it in.`,
    };
  });

  gen("hand-cells", (r) => {
    let p, q, pr, qr, h, hp, hq;
    do {
      pr = r.int(200, 260) / 10;
      qr = pr + r.int(5, 30) / 10;
      hp = r.int(3, 30) / 10;
      hq = r.int(3, 30) / 10;
      h = r.int(5, 25) / 10;
      p = pr + hp;
      q = qr + hq;
    } while (Math.abs(hp - h) < 0.15 || Math.abs(hq - h) < 0.15 || Math.abs(hp - hq) < 0.25);
    const wetP = hp <= h, wetQ = hq <= h;
    const opts = ["Only P", "Only Q", "Both P and Q", "Neither cell"];
    const right = wetP && wetQ ? 2 : wetP ? 0 : wetQ ? 1 : 3;
    const choices = [opts[right], ...opts.filter((_, k) => k !== right)];
    return {
      prompt: `Cell P is at ${fmt(p, 1)} m and drains (D8) to a river cell at ${fmt(pr, 1)} m. Cell Q is at ${fmt(q, 1)} m and drains to a river cell at ${fmt(qr, 1)} m. The flood depth is h = ${fmt(h, 1)} m. Which cells flood in the HAND model?`,
      detail: "A cell floods when its HAND ≤ h.",
      choices,
      answer: 0,
      explain: `HAND is the cell's elevation minus the river cell it drains to: P = ${fmt(p, 1)} − ${fmt(pr, 1)} = ${fmt(hp, 1)} m, Q = ${fmt(q, 1)} − ${fmt(qr, 1)} = ${fmt(hq, 1)} m. With h = ${fmt(h, 1)} m, a cell floods when its HAND is ${fmt(h, 1)} m or less: ${["only P floods", "only Q floods", "both flood", "neither floods"][right]}. Comparing the raw elevations (lower floods first) is the bathtub mistake.`,
    };
  });

  gen("skill-score", (r) => {
    let F, H, O;
    do {
      F = r.int(60, 160) / 100;
      H = r.int(60, 160) / 100;
      O = r.int(30, Math.floor(Math.min(F, H) * 100) - 5) / 100;
    } while (O <= 0.2);
    const hit = O / F, far = (H - O) / H, csi = O / (F + H - O), other = O / H;
    const ask = r.pick(["hit", "far", "csi"]);
    const show = (x) => fmt(x, 2);
    const name = { hit: "hit rate", far: "false-alarm ratio", csi: "critical success index (CSI)" }[ask];
    const val = { hit, far, csi }[ask];
    const wrong = { hit: [other, csi, far], far: [1 - hit, hit, (F - O) / F], csi: [hit, other, O / (F + H)] }[ask];
    const how = {
      hit: `hit rate = overlap ÷ FEMA = ${fmt(O, 2)} ÷ ${fmt(F, 2)}`,
      far: `false-alarm ratio = (HAND − overlap) ÷ HAND = (${fmt(H, 2)} − ${fmt(O, 2)}) ÷ ${fmt(H, 2)}`,
      csi: `CSI = hits ÷ (hits + misses + false alarms) = overlap ÷ (FEMA + HAND − overlap) = ${fmt(O, 2)} ÷ (${fmt(F, 2)} + ${fmt(H, 2)} − ${fmt(O, 2)})`,
    }[ask];
    return {
      prompt: `FEMA's floodplain covers ${fmt(F, 2)} km², your HAND flood covers ${fmt(H, 2)} km², and the two overlap on ${fmt(O, 2)} km². What is the ${name}?`,
      detail: "FEMA is the reference; HAND is the map being scored.",
      choices: four(val, wrong, show),
      answer: 0,
      explain: `${how} = ${show(val)}. Hit rate asks how much of FEMA's flood HAND found; false-alarm ratio asks how much of HAND's flood FEMA leaves dry; CSI counts both kinds of mistake (Lab 7: 0.548, 0.425 and 0.390).`,
    };
  });

  gen("return-period", (r) => {
    const T = r.pick([10, 25, 50, 100, 100, 500]);
    const n = r.pick([10, 20, 30, 30, 50]);
    const p = 1 - Math.pow(1 - 1 / T, n);
    const show = (x) => `${fmt(x * 100, x < 0.1 ? 1 : 0)} %`;
    return {
      prompt: `What is the chance of at least one ${T}-year flood (or bigger) in ${n} years?`,
      detail: `Each year is an independent ${fmt(100 / T, 1)} % chance.`,
      choices: four(p, [Math.min(n / T, 0.999), 1 / T, Math.pow(1 - 1 / T, n)], show),
      answer: 0,
      explain: `The chance of no ${T}-year flood in a year is ${fmt(1 - 1 / T, 3)}, so none in ${n} years is ${fmt(1 - 1 / T, 3)}^${n} = ${fmt(Math.pow(1 - 1 / T, n), 3)}, and at least one is 1 − that = ${show(p)}. Adding ${n} × ${fmt(1 / T, 3)} treats the years like cards that run out; the chance never reaches 100 %. (The deck's example: a 30-year mortgage sees a 100-year flood with about a 26 % chance.)`,
    };
  });

  /* ---------------- Week 9: interpolation and error ---------------- */

  gen("idw", (r) => {
    const k = r.pick([2, 2, 3]);
    const p = r.pick([1, 2]);
    let pts;
    do {
      pts = Array.from({ length: k }, () => ({ z: r.int(10, 90) * 10, d: r.int(1, 8) * 50 }));
    } while (new Set(pts.map((q) => q.d)).size < k || new Set(pts.map((q) => q.z)).size < k);
    const est = (pw) => {
      const w = pts.map((q) => 1 / Math.pow(q.d, pw));
      return pts.reduce((s, q, i) => s + q.z * w[i], 0) / w.reduce((a, b) => a + b, 0);
    };
    const z = est(p);
    const near = pts.slice().sort((a, b) => a.d - b.d)[0].z;
    const mean = pts.reduce((s, q) => s + q.z, 0) / k;
    const show = (x) => `${fmt(x, 1)} m`;
    const list = pts.map((q, i) => `${"ABC"[i]} = ${q.z} m at ${q.d} m`).join(", ");
    const w = pts.map((q) => `1/${q.d}${p === 2 ? "²" : ""}`).join(", ");
    return {
      prompt: `IDW with exponent (power) ${p}. Samples: ${list}. What is the estimate?`,
      detail: "Weight = 1 ÷ distance^power; estimate = Σ(weight × value) ÷ Σ(weight).",
      choices: four(z, [est(p === 1 ? 2 : 1), mean, near], show),
      answer: 0,
      explain: `Weights ${w}; the weighted average is ${show(z)}. With exponent ${p === 1 ? 2 : 1} it would be ${show(est(p === 1 ? 2 : 1))}: a higher exponent pulls the estimate toward the nearest sample (${near} m). The plain mean (${show(mean)}) is exponent 0. IDW can never leave the range of its samples.`,
    };
  });

  gen("rmse", (r) => {
    const n = r.pick([4, 5]);
    let e;
    do {
      e = Array.from({ length: n }, () => r.int(-8, 8));
    } while (e.filter((x) => x !== 0).length < 3 || Math.abs(e.reduce((a, b) => a + b, 0)) > n);
    const sq = e.map((x) => x * x);
    const mse = sq.reduce((a, b) => a + b, 0) / n;
    const rmse = Math.sqrt(mse);
    const me = e.reduce((a, b) => a + b, 0) / n;
    const mae = e.reduce((a, b) => a + Math.abs(b), 0) / n;
    const show = (x) => `${fmt(x, 2)} m`;
    return {
      prompt: `Errors (truth − surface) at ${n} hold-out points are ${e.map((x) => (x > 0 ? "+" + x : x === 0 ? "0" : "−" + -x)).join(", ")} m. What is the RMSE?`,
      detail: "Square, then mean, then square root.",
      choices: four(rmse, [me, mae, mse, Math.sqrt(sq.reduce((a, b) => a + b, 0))], show),
      answer: 0,
      explain: `Squares: ${sq.join(", ")}; mean = ${fmt(mse, 2)} m²; root = ${show(rmse)}. The mean error is ${show(me)} because too-high and too-low cancel, which is why RMSE squares first. Stopping before the root leaves square meters.`,
    };
  });

  /* ---------------- Week 10: cut, fill and volumes ---------------- */

  function padGrid(r) {
    const base = r.int(100, 140);
    let g;
    do {
      g = Array.from({ length: 9 }, () => base + r.int(-3, 3));
    } while (new Set(g).size < 4);
    return g;
  }
  const gridText = (g) => `${g.slice(0, 3).join(", ")} / ${g.slice(3, 6).join(", ")} / ${g.slice(6).join(", ")}`;

  gen("cut-fill", (r) => {
    let g, grade, cut, fill;
    do {
      g = padGrid(r);
      grade = g[r.int(0, 8)];
      cut = g.reduce((s, z) => s + Math.max(z - grade, 0), 0) * 100;
      fill = g.reduce((s, z) => s + Math.max(grade - z, 0), 0) * 100;
    } while (cut === fill || cut === 0 || fill === 0);
    const c = (a, b) => `Cut ${fmt(a)} m³, fill ${fmt(b)} m³`;
    const opts = [c(cut, fill), c(fill, cut), c(cut / 10, fill / 10), cut > fill ? `Cut ${fmt(cut - fill)} m³, no fill` : `Fill ${fmt(fill - cut)} m³, no cut`];
    const net = cut - fill;
    return {
      prompt: `A level pad at ${grade} m covers nine 10 m cells. Existing ground, row by row (m): ${gridText(g)}. How much cut and how much fill?`,
      detail: "Δz = ground − design; cell area 100 m².",
      choices: opts,
      answer: 0,
      explain: `Ground above ${grade} m is cut: ${fmt(cut / 100)} m of Δz × 100 m² = ${fmt(cut)} m³. Ground below is fill: ${fmt(fill / 100)} × 100 = ${fmt(fill)} m³. ${net > 0 ? `${fmt(net)} m³ more is dug than placed, so it is hauled away.` : `${fmt(-net)} m³ more is needed than is dug, so it is trucked in.`} Multiplying by 10 instead of 100 forgets that the cell area is 10 m × 10 m.`,
    };
  });

  gen("balance-grade", (r) => {
    let g, mean, mid, ctr, med;
    do {
      g = padGrid(r);
      mean = g.reduce((a, b) => a + b, 0) / 9;
      mid = (Math.min(...g) + Math.max(...g)) / 2;
      ctr = g[4];
      med = g.slice().sort((a, b) => a - b)[4];
    } while (Math.abs(mean - mid) < 0.15 || Math.abs(mean - ctr) < 0.15);
    const show = (x) => `${fmt(x, 1)} m`;
    return {
      prompt: `A level pad covers nine 10 m cells with existing ground, row by row (m): ${gridText(g)}. At what grade do cut and fill balance?`,
      choices: four(mean, [mid, ctr, med, Math.min(...g)], show),
      answer: 0,
      explain: `Balance is the mean ground height: ${g.reduce((a, b) => a + b, 0)} ÷ 9 = ${show(mean)}. The midpoint of the range (${show(mid)}) only matches on a uniform slope; the center cell (${show(ctr)}) is one cell, not the pad.`,
    };
  });

  gen("end-area", (r) => {
    const L = r.pick([10, 15, 20, 25, 30, 40, 50]);
    const a1 = r.int(4, 30) * 5, a2 = r.int(4, 30) * 5;
    const v = (L * (a1 + a2)) / 2;
    const show = (x) => `${fmt(x)} m³`;
    return {
      prompt: `Two road cross-sections ${L} m apart have ${a1} m² and ${a2} m² of cut. By average end area, how much cut lies between them?`,
      detail: "V ≈ L × (A₁ + A₂) ÷ 2",
      choices: four(v, [L * (a1 + a2), L * Math.max(a1, a2), (a1 + a2) / 2, L * Math.abs(a1 - a2)], show),
      answer: 0,
      explain: `${L} × (${a1} + ${a2}) ÷ 2 = ${show(v)}. Leaving out the ÷ 2 doubles it.`,
    };
  });

  gen("raster-volume", (r) => {
    const cs = r.pick([5, 10, 30]);
    const h = r.int(2, 60) * 5;
    const n = r.pick([1, 1, 20, 100, 400]);
    const v = h * cs * cs * n;
    const show = (x) => `${fmt(x)} m³`;
    const what = n === 1 ? `one ${cs} m cell that stands ${h} m above the base` : `${n} cells of ${cs} m that each stand ${h} m above the base`;
    return {
      prompt: `What is the volume of ${what}?`,
      detail: "Volume = height × cell area, summed.",
      choices: four(v, [h * cs * n, h * cs * cs * cs * n, (v / 1e3)], show),
      answer: 0,
      explain: `A ${cs} m cell is ${cs * cs} m², so each meter of height is ${cs * cs} m³: ${h} × ${cs * cs}${n > 1 ? ` × ${n}` : ""} = ${show(v)}. Height × cell size (not cell area) is the usual slip. In km³, divide by 1,000³.`,
    };
  });

  /* ---------------- Week 11: least cost paths ---------------- */

  gen("accum-row", (r) => {
    const cs = r.pick([10, 30]);
    const n = r.int(3, 4);
    const c = Array.from({ length: n + 1 }, () => r.int(1, 9));
    const entered = c.slice(1);
    const sum = entered.reduce((a, b) => a + b, 0);
    const v = sum * cs;
    const show = (x) => fmt(x);
    return {
      prompt: `${n + 1} cells of ${cs} m lie in a row, the source on the left. Their costs, left to right, are ${c.join(", ")} (the first is the source). Charging each move the cost of the cell you enter times the distance, what is the accumulated cost of the last cell?`,
      choices: four(v, [sum, (sum + c[0]) * cs, (sum + c[0] - c[n]) * cs, c[n] * cs], show),
      answer: 0,
      explain: `The source costs nothing to stand on. Entering the other cells costs (${entered.join(" + ")}) × ${cs} = ${show(v)}. Adding the source cell, or forgetting the ${cs} m step, are the two usual slips.`,
    };
  });

  gen("diagonal", (r) => {
    const cs = r.pick([10, 30]);
    const c = r.int(2, 9);
    const v = c * cs * 1.414;
    const show = (x) => fmt(x, 1);
    return {
      prompt: `A route steps diagonally into a ${cs} m cell with cost ${c}. How much does that step add to the accumulated cost?`,
      choices: four(v, [c * cs, c * cs * 2, c * 1.414], show),
      answer: 0,
      explain: `A diagonal step is √2 ≈ 1.414 cell widths long: ${c} × ${cs} × 1.414 = ${show(v)}. A straight step into the same cell adds ${c * cs}.`,
    };
  });

  /* ---------------- Week 12: networks ---------------- */

  gen("minutes-buffer", (r) => {
    const metric = r.next() < 0.5;
    const s = metric ? r.pick([40, 50, 60, 70, 80]) : r.pick([25, 30, 35, 40, 45, 50]);
    const m = r.pick([3, 4, 5, 6, 8, 10]);
    const km = metric ? (s * m) / 60 : (s * 1.609 * m) / 60;
    const show = (x) => `${fmt(x, 2)} km`;
    const wrong = metric ? [s * m / 100, (s * m) / 60 / 1.609, s / m] : [(s * m) / 60, (s * m) / 60 / 1.609, (s * 1.609) / m];
    return {
      prompt: `A fire engine is assumed to travel ${s} ${metric ? "km/h" : "mph"}. What buffer distance (radius) matches a ${m}-minute response?`,
      detail: metric ? "" : "1 mile = 1.609 km",
      choices: four(km, wrong, show),
      answer: 0,
      explain: `${metric ? `${s} km/h` : `${s} mph × 1.609 = ${fmt(s * 1.609, 1)} km/h`}, and ${m} minutes is ${m}/60 of an hour: ${fmt(metric ? s : s * 1.609, 1)} × ${m} ÷ 60 = ${show(km)}. A buffer reaches that far in every direction, across lakes and between roads, so it always looks better covered than the service area for the same minutes.`,
    };
  });

  if (typeof module !== "undefined" && module.exports) module.exports = EX;
  else root.EX = EX;
})(typeof window !== "undefined" ? window : globalThis);

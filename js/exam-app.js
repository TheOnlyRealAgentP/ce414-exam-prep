/* =========================================================================
   CE 414 exam prep: views (hub, study guide, full exam, drill, results).
   Routes live in the URL hash, like the GIS study hub:
     #/                          hub
     #/guide/1                   Exam 1 study guide (#/guide/1/w06 jumps to Week 6)
     #/exam/1                    the full practice exam in progress (100 questions, 3 hours)
     #/results/1                 results of the last full Exam 1
     #/drill?w=6,7&n=20&seed=123456&only=reading&instant=1
     #/materials                 class slides and lab pages, by week (#/materials/w08 jumps)
     #/view/w08-hand?with=lab07  one slide deck or lab page, optionally side by side (with=cards|notes)
     #/cards/all, #/cards/w08    lab flash cards
     #/answers/2                 every Exam 2 question with its answer
   ========================================================================= */
(function () {
  "use strict";

  const EX = window.EX;
  // An older cached index.html may not load js/materials.js; the viewer is then just empty
  EX.materials = EX.materials || [];
  EX.materialById = EX.materialById || (() => null);
  EX.materialsOf = EX.materialsOf || (() => []);
  const app = document.getElementById("app");
  const exams = () => EX.exams.slice().sort((a, b) => a.id - b.id);
  const weeks = () => EX.weeks.slice().sort((a, b) => a.num - b.num);
  const pad2 = (n) => String(n).padStart(2, "0");
  const FROM = { "self-check": "Self-check", reading: "Reading quiz", slides: "Class slides", lab: "Lab what-if", "hand-calc": "Hand calc" };

  /* ---------- Helpers ---------- */
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // Inline markup in content: **bold**, *italic* and `code`
  const md = (s) =>
    esc(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,;:]|$)/g, "$1<em>$2</em>");
  const icon = (n) => `<i class="ph ph-${n}" aria-hidden="true"></i>`;
  const LETTERS = "ABCDEFGHIJ";

  const store = {
    get(k, d) {
      try {
        const v = localStorage.getItem("ce414:" + k);
        return v ? JSON.parse(v) : d;
      } catch (_) {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem("ce414:" + k, JSON.stringify(v));
      } catch (_) {}
    },
    del(k) {
      try {
        localStorage.removeItem("ce414:" + k);
      } catch (_) {}
    },
  };

  let toastTimer = 0;
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function setTitle(t) {
    document.title = t ? `${t} · CE 414 Exam Prep` : "CE 414 Exam Prep";
  }

  const fmtTime = (ms) => {
    const s = Math.max(0, Math.floor(ms / 1000));
    return `${Math.floor(s / 3600)}:${pad2(Math.floor((s % 3600) / 60))}:${pad2(s % 60)}`;
  };
  const weekLabel = (n) => `W${pad2(n)}`;
  const choicesOf = (q) => (q.type === "mc" ? q.choices.map((t, k) => [k, t]) : [[true, "True"], [false, "False"]]);
  const keyText = (q) => (q.type === "mc" ? `${LETTERS[q.answer]}. ${q.choices[q.answer]}` : q.answer ? "True" : "False");

  // A question's figure (slide or lab screenshot), with its credit line
  const fig = (q) =>
    q.figure
      ? `<figure class="qfig"><img src="${esc(q.figure.src)}" alt="${esc(q.figure.alt || "")}" loading="lazy" /><figcaption>${esc(q.figure.credit || "")}</figcaption></figure>`
      : "";

  // The equations a hand calculation gives you, like the exam's equation sheet
  const given = (q) =>
    q.eq && q.eq.length
      ? `<div class="given"><span class="given-h">${icon("function")}Given</span>${q.eq.map((e) => `<code>${esc(e)}</code>`).join("")}</div>`
      : "";

  // A slide question's own slide: "w08-hand#20" is slide 20 of that deck. It opens
  // in place (the deck loads only when you open it) or on the course site.
  function slideBox(q) {
    if (!q.slide) return "";
    const [id, n] = q.slide.split("#");
    const m = EX.materialById(id);
    if (!m) return "";
    const url = `${m.url}#${n}`;
    return `<details class="slide-box"><summary>${icon("presentation-chart")}Show the slide <span class="muted">${esc(m.title)}, slide ${esc(n)}</span></summary>
      <div class="slide-frame" data-src="${esc(url)}"></div>
      <a class="linkish" href="${esc(url)}" target="_blank" rel="noopener">Open the deck at this slide${icon("arrow-square-out")}</a></details>`;
  }
  document.addEventListener(
    "toggle",
    (ev) => {
      const box = ev.target;
      if (!box.classList?.contains("slide-box") || !box.open) return;
      const f = box.querySelector(".slide-frame");
      if (f && !f.firstChild) f.innerHTML = `<iframe src="${esc(f.dataset.src)}" title="Class slide" loading="lazy" allow="fullscreen" allowfullscreen></iframe>`;
    },
    true
  );

  /* ---------- What you've answered before ----------
     hist[id] = { n: times answered, w: times wrong, last: 1 right / 0 wrong }.
     It feeds the "drill what I missed" buttons and puts least-seen questions
     first on a new full exam. Lives only in this browser. */
  function record(qs, oks) {
    const hist = store.get("hist", {});
    qs.forEach((q, i) => {
      const h = hist[q.id] || { n: 0, w: 0, last: 1 };
      h.n++;
      if (!oks[i]) h.w++;
      h.last = oks[i] ? 1 : 0;
      hist[q.id] = h;
    });
    store.set("hist", hist);
  }
  const seenCounts = () => {
    const hist = store.get("hist", {});
    const out = {};
    Object.keys(hist).forEach((id) => (out[id] = hist[id].n));
    return out;
  };
  // Questions in these weeks whose last answer was wrong. A drill takes at most
  // 50, round-robin across the weeks (most-missed first in each), so every week
  // with misses shows up.
  function missedIds(weekNums, cap = Infinity) {
    const hist = store.get("hist", {});
    const byWeek = new Map(weekNums.map((n) => [Number(n), []]));
    Object.entries(hist)
      .filter(([id, h]) => h.last === 0 && byWeek.has(+id.slice(1, 3)) && EX.findQuestion(id) && EX.findQuestion(id).q.from !== "lab")
      .sort((a, b) => b[1].w - a[1].w)
      .forEach(([id]) => byWeek.get(+id.slice(1, 3)).push(id));
    const lists = [...byWeek.values()].filter((l) => l.length);
    const out = [];
    for (let k = 0; out.length < cap && lists.some((l) => k < l.length); k++)
      lists.forEach((l) => k < l.length && out.length < cap && out.push(l[k]));
    return out;
  }
  // A saved test: rebuild from its ids when it has them (older saves don't)
  const savedTest = (e, rec) => (rec.ids ? EX.buildFromIds(rec.ids, rec.seed) : EX.buildExam(e.id, rec.seed).qs);

  /* ---------- Router ---------- */
  let tick = 0;
  let keyHandler = null; // the lab cards' keyboard shortcuts, dropped on every route change
  function route() {
    clearInterval(tick);
    if (keyHandler) document.removeEventListener("keydown", keyHandler);
    keyHandler = null;
    const h = location.hash.replace(/^#\/?/, "");
    const [path, query] = h.split("?");
    const parts = path.split("/").filter(Boolean);
    const params = new URLSearchParams(query || "");
    document.body.classList.remove("print-key", "wide");
    window.scrollTo(0, 0);
    if (!EX.weeks.length) return renderEmpty();
    if (parts[0] === "materials") return renderMaterials(parts[1]);
    if (parts[0] === "cards") return renderCards(parts[1], params);
    if (parts[0] === "view" && EX.materialById(parts[1])) return renderViewer(EX.materialById(parts[1]), params);
    const exam = EX.examById(+parts[1]);
    if (parts[0] === "guide" && exam) return renderGuide(exam, parts[2]);
    if (parts[0] === "exam" && exam) return renderExam(exam);
    if (parts[0] === "results" && exam) return renderResults(exam);
    if (parts[0] === "answers" && exam) return renderAnswers(exam, params);
    if (parts[0] === "drill") return renderDrill(params);
    return renderHub();
  }
  window.addEventListener("hashchange", route);

  function renderEmpty() {
    app.innerHTML = `<div class="panel empty">${icon("hourglass-medium")}<p>No study content loaded.</p></div>`;
  }

  /* =======================================================================
     Hub
     ======================================================================= */
  function renderHub() {
    setTitle("");
    const active = store.get("active", null);
    const drillScores = store.get("drillScores", {});
    const total = EX.weeks.reduce((s, w) => s + w.questions.filter(EX.onTests).length, 0);
    const count = (from) => EX.weeks.reduce((s, w) => s + w.questions.filter((q) => q.from === from).length, 0);

    app.innerHTML = `
      <header class="hub-head">
        <div class="eyebrow">CE 414 · Engineering Applications of GIS · Fall 2026</div>
        <h1>CE 414 Exam Prep</h1>
        <p class="lede">
          Study guides for both midterms and practice exams in the real format: 100 multiple-choice questions,
          grouped by week, with a 3-hour clock. Shorter drills for any week are below.
        </p>
        <div class="toolbar">
          <a class="btn primary" href="#/materials">${icon("presentation-chart")}Slides and labs</a>
          <a class="btn" href="#/cards/all" title="Visual flash cards of the lab what-ifs, Labs 7–11">${icon("cards")}Lab flash cards</a>
        </div>
        <div class="meta-row">
          <span class="pill">${icon("question")}<span>${total} questions</span></span>
          <span class="pill">${icon("check-square")}<span>${count("self-check")} from Dr. Ames's self-check quizzes</span></span>
          <span class="pill">${icon("book-open-text")}<span>${count("reading")} from the Learning Suite reading quizzes</span></span>
          <span class="pill">${icon("presentation-chart")}<span>${count("slides")} from the class slides</span></span>
          <span class="pill">${icon("cards")}<span>${count("lab")} lab flash cards (not on tests)</span></span>
          <span class="pill">${icon("calculator")}<span>${count("hand-calc")} hand calculations (their own quiz)</span></span>
        </div>
        <p class="class-note">${icon("info")}<span>Questions come from Dr. Ames's self-check quizzes, the course's Learning Suite
          reading quizzes, the class slides' discussion questions and hand calculations written for this page (many get new
          numbers every time), shared with permission. The lab flash cards are for study only and aren't on the tests. Slide and lab figures are
          © Daniel P. Ames, credited under each one.</span></p>
      </header>

      ${active ? resumePanel(active) : ""}

      <section class="exam-grid" aria-label="Exams">
        ${exams()
          .map((e) => {
            const last = store.get("last:" + e.id, null);
            const score = last ? lastScore(e, last) : null;
            const missed = missedIds(e.weeks);
            return `
          <article class="panel exam-card">
            <div class="ch-num">${icon("exam")}</div>
            <h2>${esc(e.title)} <span class="status${e.status === "open" ? " open" : ""}">${e.status === "open" ? "coming up" : "taken"}</span></h2>
            <div class="when">Weeks ${e.weeks[0]}–${e.weeks[e.weeks.length - 1]} · ${e.format.questions} questions · ${e.format.minutes / 60} hours</div>
            <p>${md(e.window)}</p>
            <div class="ch-meta"><span>${score !== null ? `Last full exam ${score}%` : "No full exam yet"}</span>${last ? `<a class="linkish" href="#/results/${e.id}">See results</a>` : ""}</div>
            <div class="ch-actions">
              <a class="act" href="#/guide/${e.id}">${icon("book-open")}Study guide</a>
              <button type="button" class="act" data-start="${e.id}">${icon("timer")}Full exam</button>
              <a class="act" href="#/drill?w=${e.weeks.join(",")}&n=20&seed=${EX.newSeed()}&instant=1">${icon("lightning")}Drill</a>
              ${e.focus ? `<a class="act" href="#/drill?w=${e.focus.weeks.join(",")}&n=all&seed=${EX.newSeed()}&only=self-check&instant=1" title="Every QR-code (self-check) quiz question from ${esc(e.focus.note)}">${icon("qr-code")}QR quizzes</a>` : ""}
              <a class="act" href="#/drill?w=${e.weeks.join(",")}&n=all&seed=${EX.newSeed()}&only=hand-calc&instant=1" title="Every hand calculation for these weeks, with the equations given">${icon("calculator")}Hand-calc quiz</a>
              <a class="act" href="#/answers/${e.id}" title="Every question for these weeks with its answer">${icon("list-checks")}All Q&amp;A</a>
              ${missed.length ? `<a class="act" href="#/drill?ids=${missedIds(e.weeks, 50).join(",")}&seed=${EX.newSeed()}&instant=1" title="A drill of up to 50 questions you got wrong the last time you answered them">${icon("arrow-counter-clockwise")}Missed last time (${missed.length})</a>` : ""}
            </div>
          </article>`;
          })
          .join("")}
      </section>

      <section class="panel builder" aria-labelledby="b-h">
        <div class="builder-top">
          <h2 id="b-h">${icon("lightning")}Build a drill</h2>
          <div class="sel-links">
            ${exams().map((e) => `<button type="button" class="linkish" data-sel="${e.weeks.join(",")}">${esc(e.title)} weeks</button>`).join("")}
            <button type="button" class="linkish" data-sel="">Clear</button>
          </div>
        </div>
        <div class="chips" id="chips">
          ${weeks()
            .map(
              (w) => `
            <label class="chip">
              <input type="checkbox" value="${w.num}" />
              <span><b>${weekLabel(w.num)}</b> ${esc(w.title)}</span>
            </label>`
            )
            .join("")}
        </div>
        <div class="builder-row">
          <label class="field">Questions
            <select id="b-n">${[10, 20, 30, 50].map((n) => `<option value="${n}"${n === 20 ? " selected" : ""}>${n}</option>`).join("")}<option value="all">All of them</option></select>
          </label>
          <label class="field">From
            <select id="b-only">
              <option value="">All quiz questions</option>
              <option value="self-check">QR-code (self-check) quizzes</option>
              <option value="reading">Reading quizzes</option>
              <option value="slides">Class slides</option>
              <option value="hand-calc">Hand calculations only</option>
            </select>
          </label>
          <label class="toggle"><input type="checkbox" id="b-instant" checked /> Show answers as I go</label>
          <div class="grow"></div>
          <button type="button" class="btn primary" id="b-start">${icon("play")}Start drill</button>
        </div>
      </section>

      <h2 class="sec-title">${icon("calendar-dots")}Weeks</h2>
      <section class="ch-grid" aria-label="Weeks">
        ${weeks()
          .map((w) => {
            const by = (f) => w.questions.filter((q) => q.from === f).length;
            const best = drillScores[w.num];
            return `
            <article class="panel ch">
              <div class="ch-num">${pad2(w.num)}</div>
              <h3>${esc(w.title)}</h3>
              <p>${md(w.blurb)}</p>
              <div class="ch-stats">
                <span>${[`${w.questions.filter(EX.onTests).length} quiz questions`, by("hand-calc") && `${by("hand-calc")} hand calc${by("hand-calc") > 1 ? "s" : ""}`, by("lab") && `${by("lab")} flash cards`].filter(Boolean).join(" · ")}</span>
                <span>${["self-check", "reading", "slides"].filter((f) => by(f)).map((f) => `${by(f)} ${FROM[f].toLowerCase()}`).join(" · ")}</span>
                ${w.reading || w.lab ? `<span>${esc([w.reading, w.lab].filter(Boolean).join(" · "))}</span>` : ""}
              </div>
              <div class="meter" title="Last drill score"><i style="width:${best ?? 0}%"></i></div>
              <div class="ch-meta">
                <span>Exam ${w.exam}</span>
                <span>${best !== undefined ? `Last drill ${best}%` : "No drill yet"}</span>
              </div>
              <div class="ch-actions">
                <a class="act" href="#/guide/${w.exam}/${w.id}">${icon("book-open")}Notes</a>
                ${EX.materialsOf(w.num).length ? `<a class="act" href="#/materials/${w.id}">${icon("presentation-chart")}${EX.materialsOf(w.num).some((m) => m.kind === "lab") ? "Slides, lab" : "Slides"}</a>` : ""}
                <a class="act" href="#/drill?w=${w.num}&n=15&seed=${EX.newSeed()}&instant=1">${icon("lightning")}Drill</a>
              </div>
            </article>`;
          })
          .join("")}
      </section>

      <section class="panel tip">
        ${icon("info")}
        <div>
          <strong>How the full exam is built.</strong> Each run picks 100 questions grouped by week, with four-choice
          questions first, since every real question has four, and the ones you've answered least before that. Two
          versions of the same question never land on one test. Hand calculations have their own quiz (with the
          equations given and new numbers each time), and the lab what-ifs are flash cards, so neither is on it.
          The course doesn't say how many questions come from each week, so the split is close to even; a week with too
          few questions passes its places to the others.
        </div>
      </section>`;

    const chipInputs = [...app.querySelectorAll("#chips input")];
    const saved = new Set(store.get("lastWeeks", []).map(String));
    chipInputs.forEach((i) => (i.checked = saved.has(i.value)));
    app.querySelectorAll("[data-sel]").forEach((b) =>
      b.addEventListener("click", () => {
        const on = new Set(b.dataset.sel.split(",").filter(Boolean));
        chipInputs.forEach((i) => (i.checked = on.has(i.value)));
      })
    );
    app.querySelector("#b-start").addEventListener("click", () => {
      const w = chipInputs.filter((i) => i.checked).map((i) => i.value);
      if (!w.length) return toast("Pick at least one week first.");
      store.set("lastWeeks", w);
      const only = app.querySelector("#b-only").value;
      const instant = app.querySelector("#b-instant").checked ? 1 : 0;
      location.hash = `#/drill?w=${w.join(",")}&n=${app.querySelector("#b-n").value}&seed=${EX.newSeed()}${only ? `&only=${only}` : ""}&instant=${instant}`;
    });
    app.querySelectorAll("[data-start]").forEach((b) =>
      b.addEventListener("click", () => {
        if (store.get("active", null) && !b.dataset.armed) {
          b.dataset.armed = "1";
          b.innerHTML = `${icon("warning")}Click again to replace the exam in progress`;
          return;
        }
        startExam(+b.dataset.start);
      })
    );
    app.querySelector("#r-discard")?.addEventListener("click", (e) => {
      if (!e.currentTarget.dataset.armed) {
        e.currentTarget.dataset.armed = "1";
        e.currentTarget.innerHTML = `${icon("trash")}Click again to discard`;
        return;
      }
      store.del("active");
      renderHub();
    });
  }

  function resumePanel(a) {
    const e = EX.examById(a.exam);
    const done = a.ans.filter((x) => x !== null && x !== undefined).length;
    return `
      <section class="panel resume">
        ${icon("timer")}
        <div><strong>${esc(e.title)} full exam in progress.</strong>
          <span class="muted">${done} of ${a.n} answered · ${fmtTime(a.end - Date.now())} left on the clock.</span></div>
        <div class="toolbar" style="margin:0">
          <a class="btn primary" href="#/exam/${e.id}">${icon("play")}Resume</a>
          <button type="button" class="btn" id="r-discard">${icon("trash")}Discard</button>
        </div>
      </section>`;
  }

  /* =======================================================================
     Study guide (one per exam, a section per week)
     ======================================================================= */
  function renderGuide(e, jump) {
    setTitle(`${e.title} study guide`);
    const ws = EX.weeksOf(e);
    const other = exams().find((x) => x.id !== e.id);
    const li = (b) =>
      typeof b === "string" ? `<li>${md(b)}</li>` : `<li>${md(b.text)}<ul>${b.sub.map((s) => `<li>${md(s)}</li>`).join("")}</ul></li>`;

    app.innerHTML = `
      <nav class="crumbs"><a href="#/">${icon("arrow-left")}Exam prep home</a></nav>
      <header class="g-head">
        <div class="eyebrow">${esc(e.title)} · ${esc(e.name)} · Study guide</div>
        <h1>Weeks ${e.weeks[0]}–${e.weeks[e.weeks.length - 1]}</h1>
        <p class="lede">${md(e.window)}</p>
        <div class="toolbar">
          <button type="button" class="btn primary" data-start="${e.id}">${icon("timer")}Full practice exam</button>
          <a class="btn" href="#/drill?w=${e.weeks.join(",")}&n=20&seed=${EX.newSeed()}&instant=1">${icon("lightning")}Drill these weeks</a>
          ${e.focus ? `<a class="btn" href="#/drill?w=${e.focus.weeks.join(",")}&n=all&seed=${EX.newSeed()}&only=self-check&instant=1">${icon("qr-code")}QR quizzes: ${esc(e.focus.note)}</a>` : ""}
          <a class="btn" href="#/drill?w=${e.weeks.join(",")}&n=all&seed=${EX.newSeed()}&only=hand-calc&instant=1">${icon("calculator")}Hand-calc quiz</a>
          <a class="btn" href="#/answers/${e.id}">${icon("list-checks")}All questions and answers</a>
          <button type="button" class="btn" id="print">${icon("printer")}Print guide</button>
        </div>
        <nav class="wk-jump" aria-label="Jump to a week">${ws.map((w) => `<a href="#/guide/${e.id}/${w.id}" data-jump="${w.id}">${weekLabel(w.num)} ${esc(w.title)}</a>`).join("")}</nav>
      </header>

      <section class="panel facts">
        <h2>${icon("target")}Exam facts</h2>
        <ul>${e.facts.map((f) => `<li>${md(f)}</li>`).join("")}</ul>
      </section>

      <div class="guide">
        ${ws
          .map(
            (w) => `
          <section class="g-sec" id="${w.id}">
            <h2><span class="idx">${weekLabel(w.num)}</span>${esc(w.title)}</h2>
            <p class="muted">${esc([w.reading, w.lab].filter(Boolean).join(" · ") || "Lecture week")} · ${w.questions.filter(EX.onTests).length} practice questions ·
              <a class="linkish" href="#/drill?w=${w.num}&n=15&seed=${EX.newSeed()}&instant=1">Drill this week</a> ·
              <a class="linkish" href="#/drill?w=${w.num}&n=all&seed=${EX.newSeed()}&instant=1">All of them</a></p>
            ${matLinks(w.num)}
            <ul>${w.notes.map(li).join("")}</ul>
          </section>`
          )
          .join("")}
      </div>

      <section class="panel drill">
        <h2>${icon("calculator")}Hand-calculation practice (do these without notes)</h2>
        <ol>${e.drill.map((d) => `<li>${md(typeof d === "string" ? d : d.text)}</li>`).join("")}</ol>
      </section>

      <section class="panel traps">
        <h2>${icon("warning")}Likely traps</h2>
        <ul>${e.traps.map(li).join("")}</ul>
      </section>

      <nav class="pager">
        <a class="btn" href="#/">${icon("arrow-left")}Home</a>
        ${other ? `<a class="btn" href="#/guide/${other.id}">${esc(other.title)} guide${icon("arrow-right")}</a>` : ""}
      </nav>`;

    app.querySelector("#print").addEventListener("click", () => window.print());
    app.querySelectorAll("[data-start]").forEach((b) => b.addEventListener("click", () => startExam(+b.dataset.start)));
    app.querySelectorAll("[data-jump]").forEach((a) =>
      a.addEventListener("click", (ev) => {
        ev.preventDefault();
        document.getElementById(a.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" });
      })
    );
    if (jump) setTimeout(() => document.getElementById(jump)?.scrollIntoView({ block: "start" }), 0);
  }

  /* =======================================================================
     Every question and its answer, for one exam's weeks (#/answers/2).
     Filter by source and search the text. A hand calculation shows one set
     of example numbers; on a quiz it gets new ones.
     ======================================================================= */
  function renderAnswers(e, params) {
    setTitle(`${e.title} questions and answers`);
    const ws = EX.weeksOf(e);
    const only = params.get("only") || "";
    const sources = ["self-check", "reading", "slides", "hand-calc", "lab"].filter((f) => ws.some((w) => w.questions.some((q) => q.from === f)));
    const label = { "self-check": "Self-check", reading: "Reading quizzes", slides: "Class slides", "hand-calc": "Hand calcs", lab: "Lab flash cards" };
    const item = (w, q) => {
      const src = q.type === "gen" ? Object.assign({}, q, EX.gens[q.gen](EX.rng(7)), { type: "mc" }) : q;
      const text = [src.prompt, src.detail, src.explain, ...(src.choices || [])].join(" ").toLowerCase();
      return `
        <article class="panel tq ans-item" data-from="${q.from}" data-text="${esc(text)}">
          <div class="tq-head"><span class="tag">${weekLabel(w.num)} · ${esc(FROM[q.from] || "")}${q.type === "gen" ? " · example numbers" : ""}</span></div>
          <p class="qp">${md(src.prompt)}</p>
          ${src.detail ? `<p class="qdetail">${md(src.detail)}</p>` : ""}
          ${given(q)}${slideBox(q)}
          ${fig(q)}
          <div class="tq-body">${choicesOf(src)
            .map(([v, t], k) => `<div class="choice${String(v) === String(src.answer) ? " is-answer" : " dim"}"><span class="letter">${src.type === "mc" ? LETTERS[k] : t[0]}</span><span>${md(t)}</span></div>`)
            .join("")}</div>
          <div class="feedback"><span class="right-ans" style="margin:0">Answer: ${md(keyText(src))}</span>
            <p>${md(src.explain)}</p><p class="src" style="margin:4px 0 0">${esc(q.source)}</p></div>
        </article>`;
    };

    app.innerHTML = `
      <nav class="crumbs"><a href="#/">${icon("arrow-left")}Exam prep home</a></nav>
      <header class="g-head">
        <div class="eyebrow">${esc(e.title)} · every question with its answer</div>
        <h1>Questions and answers, weeks ${e.weeks[0]}–${e.weeks[e.weeks.length - 1]}</h1>
        <p class="lede">Every question in the bank for these weeks, with the right answer marked and the reason.
          Hand calculations show one set of example numbers; on a quiz they get new ones.</p>
        <div class="ans-tools">
          <label class="ans-search">${icon("magnifying-glass")}<input type="search" id="a-q" placeholder="Search questions and answers" aria-label="Search questions and answers" /></label>
          <div class="ans-chips" role="group" aria-label="Show questions from">
            <button type="button" class="chip-btn${only ? "" : " on"}" data-only="">All</button>
            ${sources.map((f) => `<button type="button" class="chip-btn${only === f ? " on" : ""}" data-only="${f}">${esc(label[f])}</button>`).join("")}
          </div>
          <button type="button" class="btn" id="a-print">${icon("printer")}Print</button>
        </div>
        <p class="muted" id="a-count"></p>
        <nav class="wk-jump" aria-label="Jump to a week">${ws.map((w) => `<a href="#/answers/${e.id}" data-jump="a-${w.id}">${weekLabel(w.num)} ${esc(w.title)}</a>`).join("")}</nav>
      </header>
      ${ws
        .map(
          (w) => `
        <section class="ans-week" id="a-${w.id}">
          <h2 class="sec-title"><span class="idx">${weekLabel(w.num)}</span>${esc(w.title)}</h2>
          <div class="test">${w.questions.map((q) => item(w, q)).join("")}</div>
        </section>`
        )
        .join("")}`;

    let from = only;
    const input = app.querySelector("#a-q");
    function apply() {
      const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      app.querySelectorAll(".ans-item").forEach((el) => {
        const ok = (!from || el.dataset.from === from) && words.every((x) => el.dataset.text.includes(x));
        el.hidden = !ok;
        if (ok) shown++;
      });
      app.querySelectorAll(".ans-week").forEach((s) => (s.hidden = !s.querySelector(".ans-item:not([hidden])")));
      app.querySelector("#a-count").textContent = `${shown} question${shown === 1 ? "" : "s"} shown`;
    }
    input.addEventListener("input", apply);
    app.querySelectorAll("[data-only]").forEach((b) =>
      b.addEventListener("click", () => {
        from = b.dataset.only;
        app.querySelectorAll("[data-only]").forEach((x) => x.classList.toggle("on", x === b));
        apply();
      })
    );
    app.querySelector("#a-print").addEventListener("click", () => window.print());
    app.querySelectorAll("[data-jump]").forEach((a) =>
      a.addEventListener("click", (ev) => {
        ev.preventDefault();
        document.getElementById(a.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" });
      })
    );
    apply();
  }


  /* =======================================================================
     Slides and labs. The pages live on Dr. Ames's course site (js/materials.js);
     this frames them, one at a time or a deck and its lab side by side.
     ======================================================================= */
  const matIcon = (m) => icon(m.kind === "lab" ? "flask" : "presentation-chart");
  const labQs = (num) => (EX.weekByNum(num)?.questions || []).filter((q) => q.from === "lab").length;
  const labOf = (num) => EX.materialsOf(num).find((m) => m.kind === "lab");

  function matLinks(num) {
    const ms = EX.materialsOf(num);
    return ms.length ? `<div class="mat-links">${ms.map((m) => `<a href="#/view/${m.id}">${matIcon(m)}${esc(m.title)}</a>`).join("")}</div>` : "";
  }

  function renderMaterials(jump) {
    setTitle("Slides and labs");
    const card = (w) => `
      <article class="panel ch mat-card" id="${w.id}">
        <div class="ch-num">${pad2(w.num)}</div>
        <h3>${esc(w.title)}</h3>
        <ul class="mat-list">${EX.materialsOf(w.num)
          .map((m) => `<li><a href="#/view/${m.id}">${matIcon(m)}<span>${esc(m.title)}</span></a></li>`)
          .join("") || `<li class="muted">No slides or lab this week</li>`}</ul>
        <div class="ch-actions">
          <a class="act" href="#/guide/${w.exam}/${w.id}">${icon("book-open")}Notes</a>
          ${
            labQs(w.num) && labOf(w.num)
              ? `<a class="act" href="#/cards/${w.id}" title="Visual flash cards of this lab's what-ifs">${icon("cards")}Flash cards</a>`
              : ""
          }
          <a class="act" href="#/drill?w=${w.num}&n=15&seed=${EX.newSeed()}&instant=1">${icon("lightning")}Drill</a>
        </div>
      </article>`;

    app.innerHTML = `
      <nav class="crumbs"><a href="#/">${icon("arrow-left")}Exam prep home</a></nav>
      <header class="g-head">
        <div class="eyebrow">CE 414 · Class slides and lab pages</div>
        <h1>Slides and labs</h1>
        <p class="lede">Every slide deck and lab handout from weeks 1–12. They load straight from Dr. Ames's course site,
          so they match what's posted there. Open one to read it here, or put a week's slides and its lab side by side.</p>
        <nav class="wk-jump" aria-label="Jump to a week">${weeks().map((w) => `<a href="#/materials/${w.id}" data-jump="${w.id}">${weekLabel(w.num)} ${esc(w.title)}</a>`).join("")}</nav>
      </header>
      ${exams()
        .map(
          (e) => `
        <h2 class="sec-title">${icon("exam")}${esc(e.title)} · weeks ${e.weeks[0]}–${e.weeks[e.weeks.length - 1]}</h2>
        <section class="ch-grid">${EX.weeksOf(e).map(card).join("")}</section>`
        )
        .join("")}
      <section class="panel tip">${icon("info")}<div>Slides and lab pages are © Daniel P. Ames and load from
        <a class="linkish" href="${EX.materialsSite}/" target="_blank" rel="noopener">the CE 414 course site</a>. Nothing is copied here.</div></section>`;

    app.querySelectorAll("[data-jump]").forEach((a) =>
      a.addEventListener("click", (ev) => {
        ev.preventDefault();
        document.getElementById(a.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" });
      })
    );
    if (jump) setTimeout(() => document.getElementById(jump)?.scrollIntoView({ block: "start" }), 0);
  }

  function renderViewer(m, params) {
    document.body.classList.add("wide");
    const w = EX.weekByNum(m.week);
    setTitle(m.title);
    const sib = EX.materialsOf(m.week);
    const withId = params.get("with") || "";
    // The right pane: another deck or lab page, the lab cards, or the week's notes
    const side = (withId === "cards" && labQs(w.num)) || withId === "notes" ? withId : null;
    // With the lab cards open, previous/next go lab to lab
    const all = side === "cards" && m.kind === "lab" ? EX.materials.filter((x) => x.kind === "lab" && labQs(x.week)) : EX.materials;
    const i = all.indexOf(m);
    const prev = all[i - 1];
    const next = all[i + 1];
    let other = side ? null : EX.materialById(withId);
    if (other === m) other = null;
    const pair = sib.find((x) => x.kind !== m.kind);
    const href = (x, wid) => `#/view/${x.id}${wid ? `?with=${wid}` : ""}`;
    // In side-by-side, a tab of the same kind changes the left pane, the other kind the right
    const tabHref = (x) => (side ? href(x, side) : !other ? href(x) : x.kind === m.kind ? href(x, other.id) : href(m, x.id));
    const nCards = labQs(w.num);
    const sideTitle = { cards: `Flash cards (${nCards})`, notes: "Week notes" }[side];
    // Previous/next keep the notes or cards pane open where the next week has one
    const keep = (x) => (side === "notes" || (side === "cards" && labQs(x.week)) ? side : "");
    const step = (x, label, ic, after) =>
      x
        ? `<a class="btn" href="${href(x, keep(x))}" title="${esc(x.title)}">${after ? "" : icon(ic)}${label}${after ? icon(ic) : ""}</a>`
        : `<button type="button" class="btn" disabled>${after ? "" : icon(ic)}${label}${after ? icon(ic) : ""}</button>`;
    const frame = (x) => `
      <div class="vframe">
        <div class="vframe-bar"><span>${matIcon(x)}${esc(x.title)}</span>
          <a href="${esc(x.url)}" target="_blank" rel="noopener" title="Open on the course site">${icon("arrow-square-out")}</a></div>
        <iframe src="${esc(x.url)}" title="${esc(x.title)}" allow="fullscreen" allowfullscreen></iframe>
      </div>`;

    app.innerHTML = `
      <nav class="crumbs"><a href="#/materials/${w.id}">${icon("arrow-left")}Slides and labs</a></nav>
      <header class="v-head">
        <div>
          <div class="eyebrow">${weekLabel(w.num)} · ${esc(w.title)} · Exam ${w.exam}</div>
          <h1>${esc(other ? `${m.title} + ${other.title}` : side ? `${m.title} + ${sideTitle.replace(/ \(\d+\)$/, "")}` : m.title)}</h1>
        </div>
        <div class="toolbar">
          ${step(prev, "Previous", "arrow-left", false)}
          ${step(next, "Next", "arrow-right", true)}
          <button type="button" class="btn" id="v-fs">${icon("corners-out")}Full screen</button>
          <a class="btn" href="#/guide/${w.exam}/${w.id}">${icon("book-open")}Notes</a>
          ${
            m.kind === "lab" && labQs(w.num)
              ? `<a class="btn" href="#/cards/${w.id}">${icon("cards")}Flash cards</a>`
              : `<a class="btn" href="#/drill?w=${w.num}&n=15&seed=${EX.newSeed()}&instant=1">${icon("lightning")}Drill</a>`
          }
        </div>
      </header>
      <nav class="v-tabs" aria-label="This week's slides and lab">
        ${sib.map((x) => `<a class="${x === m || x === other ? "on" : ""}" href="${tabHref(x)}">${matIcon(x)}${esc(x.title)}</a>`).join("")}
        <span class="v-sep" aria-hidden="true"></span>
        ${nCards ? `<a class="study${side === "cards" ? " on" : ""}" href="${href(m, side === "cards" ? "" : "cards")}">${icon("cards")}Flash cards (${nCards})</a>` : ""}
        <a class="study${side === "notes" ? " on" : ""}" href="${href(m, side === "notes" ? "" : "notes")}">${icon("note")}Week notes</a>
        ${
          other || side
            ? `<a class="split-btn on" href="${href(m)}">${icon("square")}One at a time</a>`
            : pair
              ? `<a class="split-btn" href="${href(m, pair.id)}">${icon("columns")}Side by side with ${pair.kind === "lab" ? "the lab" : "the slides"}</a>`
              : ""
        }
      </nav>
      <div class="viewer${other || side ? " split" : ""}">${frame(m)}${other ? frame(other) : ""}${
        side
          ? `<div class="vframe"><div class="vframe-bar"><span>${icon(side === "cards" ? "cards" : "note")}${esc(sideTitle)} · ${weekLabel(w.num)}</span>
              <a href="${href(m)}" title="Close this pane">${icon("x")}</a></div><div class="vpane" id="vpane"></div></div>`
          : ""
      }</div>
      <p class="muted v-hint">Click a slide, then use the arrow keys to move through the deck. If a page won't load here,
        use ${icon("arrow-square-out")} to open it on the course site.</p>`;

    app.querySelector("#v-fs").addEventListener("click", () => {
      const el = app.querySelector(".viewer");
      (el.requestFullscreen || el.webkitRequestFullscreen || (() => toast("Full screen isn't available here."))).call(el);
    });
    const pane = app.querySelector("#vpane");
    if (side === "notes") pane.innerHTML = notesPane(w);
    if (side === "cards") {
      pane.innerHTML = `<div class="vpane-in fc-pane"></div>`;
      mountCards(pane.firstChild, w.questions.filter((q) => q.from === "lab"), parseInt(params.get("seed"), 10) || EX.newSeed(), { scroller: pane });
    }
  }

  const noteLi = (b) =>
    typeof b === "string" ? `<li>${md(b)}</li>` : `<li>${md(b.text)}<ul>${b.sub.map((s) => `<li>${md(s)}</li>`).join("")}</ul></li>`;
  function notesPane(w) {
    return `<div class="vpane-in notes-pane">
      <p class="muted">${esc([w.reading, w.lab].filter(Boolean).join(" · ") || "Lecture week")}</p>
      <ul>${w.notes.map(noteLi).join("")}</ul>
      <p><a class="linkish" href="#/guide/${w.exam}/${w.id}">Open in the study guide</a></p></div>`;
  }

  /* ---------- Lab flash cards ----------
     Each lab question becomes a visual card. Front: the lab step, the figure from
     that step of the lab page (js/lab-cards.js) and the what-if. Back: what happens
     and why. "Again" puts the card at the back of the pile.
     Space flips, 1 = again, 2 = got it (when the page, not a frame, has focus). */
  const labList = () => weeks().filter((w) => labQs(w.num));
  const cardAnswer = (q) => (q.type === "mc" ? q.choices[q.answer] : q.answer ? "True" : "False");
  function cardFig(q, small) {
    const c = (EX.labCards || {})[q.id] || {};
    const src = q.figure ? q.figure.src : c.img;
    if (!src) return "";
    const alt = q.figure ? q.figure.alt : c.alt;
    const note = q.figure ? q.figure.credit : c.figFrom && c.figFrom !== c.step ? `Figure from ${c.figFrom}` : "";
    return `<figure class="fc-fig${small ? " small" : ""}"><img src="${esc(src)}" alt="${esc(alt || "")}" loading="lazy" />
      ${small ? "" : `<a class="fc-zoom" href="${esc(src)}" target="_blank" rel="noopener" title="Open the full-size figure">${icon("magnifying-glass-plus")}</a>`}
      ${note && !small ? `<figcaption>${esc(note)}</figcaption>` : ""}</figure>`;
  }
  function cardTag(q) {
    const c = (EX.labCards || {})[q.id];
    const lab = c ? c.lab : (q.source.match(/Lab (\d+)/) || [])[1];
    return `${icon("flask")}<span>Lab ${esc(lab)}${c ? ` · ${esc(c.step)}` : ""}</span>`;
  }

  function mountCards(el, qs, seed, opts) {
    opts = opts || {};
    const cards = EX.rng(seed).shuffle(qs);
    const queue = cards.map((_, k) => k);
    let flipped = false;
    let got = 0;
    const missed = new Set();

    function draw() {
      if (!queue.length) {
        el.innerHTML = `<div class="fc-done">${icon("check-circle")}<h2>All ${cards.length} cards done</h2>
          <p>${missed.size ? `${missed.size} needed a second look.` : "You knew every one the first time."}</p>
          <div class="toolbar center"><button type="button" class="btn primary" id="fc-again">${icon("shuffle")}Shuffle and go again</button>
          ${opts.drill ? `<a class="btn" href="${opts.drill}">${icon("lightning")}Quiz me on these</a>` : ""}</div></div>`;
        el.querySelector("#fc-again").addEventListener("click", () => {
          const p = new URLSearchParams(location.hash.split("?")[1] || "");
          p.set("seed", EX.newSeed());
          location.hash = location.hash.split("?")[0] + "?" + p.toString();
        });
        return;
      }
      const q = cards[queue[0]];
      el.innerHTML = `
        <div class="fc-bar"><span>${got} of ${cards.length} known</span><span>${queue.length} left</span></div>
        <div class="meter"><i style="width:${Math.round((got / cards.length) * 100)}%"></i></div>
        <div class="fcard${flipped ? " flipped" : ""}" role="button" tabindex="0" aria-label="Flash card. Click to flip.">
          <div class="fface front" aria-hidden="${flipped}">
            <div class="fc-tag">${cardTag(q)}</div>
            ${cardFig(q)}
            <p class="fc-q">${md(q.prompt)}</p>
            ${q.detail ? `<p class="qdetail">${md(q.detail)}</p>` : ""}
            <span class="fc-hint">Say what happens, then click to flip</span>
          </div>
          <div class="fface back" aria-hidden="${!flipped}">
            <div class="fc-tag">${icon("lightbulb")}<span>What happens</span></div>
            <p class="fc-a">${md(cardAnswer(q))}</p>
            <p class="fc-why">${md(q.explain)}</p>
            ${cardFig(q, true)}
            <p class="src">${esc(q.source)}</p>
          </div>
        </div>
        <div class="fc-actions">
          <button type="button" class="btn again" id="fc-no" ${flipped ? "" : "disabled"}>${icon("arrow-counter-clockwise")}Again</button>
          <button type="button" class="btn${flipped ? "" : " primary"}" id="fc-flip">${icon("arrows-clockwise")}Flip</button>
          <button type="button" class="btn got" id="fc-yes" ${flipped ? "" : "disabled"}>${icon("check")}Got it</button>
        </div>
        <p class="kbd-hint"><kbd>Space</kbd> flip · <kbd>1</kbd> again · <kbd>2</kbd> got it</p>`;
      // Fetch the next card's figure now, so it's there when you get to it
      const nq = cards[queue[1]];
      const nsrc = nq && (nq.figure ? nq.figure.src : (EX.labCards || {})[nq.id]?.img);
      if (nsrc) new Image().src = nsrc;
      const card = el.querySelector(".fcard");
      card.addEventListener("click", (ev) => !ev.target.closest(".fc-zoom") && flip());
      card.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          flip();
        }
      });
      el.querySelector("#fc-flip").addEventListener("click", flip);
      el.querySelector("#fc-no").addEventListener("click", () => next(false));
      el.querySelector("#fc-yes").addEventListener("click", () => next(true));
    }
    // Flip in place, so the card turns over instead of being redrawn
    function flip() {
      flipped = !flipped;
      const card = el.querySelector(".fcard");
      card.classList.toggle("flipped", flipped);
      card.querySelector(".front").setAttribute("aria-hidden", flipped);
      card.querySelector(".back").setAttribute("aria-hidden", !flipped);
      el.querySelector("#fc-no").disabled = !flipped;
      el.querySelector("#fc-yes").disabled = !flipped;
      el.querySelector("#fc-flip").classList.toggle("primary", !flipped);
    }
    function next(knew) {
      const k = queue.shift();
      if (knew) got++;
      else {
        missed.add(k);
        queue.push(k);
      }
      flipped = false;
      draw();
      if (opts.scroller) opts.scroller.scrollTop = 0;
      else el.scrollIntoView({ block: "nearest" });
    }
    keyHandler = (ev) => {
      if (!el.isConnected || !queue.length || ev.ctrlKey || ev.metaKey || ev.altKey || ev.target.closest?.("input, select, textarea, a, button")) return;
      if (ev.key === " ") {
        ev.preventDefault();
        flip();
      } else if (flipped && ev.key === "1") next(false);
      else if (flipped && ev.key === "2") next(true);
    };
    document.addEventListener("keydown", keyHandler);
    draw();
  }

  /* ---------- The flash card page: #/cards/all or #/cards/w08 ---------- */
  function renderCards(key, params) {
    const list = labList();
    if (!list.length) return renderHub();
    const one = key && key !== "all" ? list.find((w) => w.id === key) : null;
    const ws = one ? [one] : list;
    const qs = ws.flatMap((w) => w.questions.filter((q) => q.from === "lab"));
    const seed = parseInt(params.get("seed"), 10) || EX.newSeed();
    const lab = one && labOf(one.num);
    setTitle(one ? `${lab ? lab.title.split(":")[0] : weekLabel(one.num)} flash cards` : "Lab flash cards");

    app.innerHTML = `
      <nav class="crumbs"><a href="#/">${icon("arrow-left")}Exam prep home</a></nav>
      <header class="g-head small">
        <div class="eyebrow">Lab flash cards · ${qs.length} cards</div>
        <h1>${esc(one ? (lab ? lab.title : one.title) : `Labs ${labOf(list[0].num)?.title.match(/\d+/)[0]}–${labOf(list[list.length - 1].num)?.title.match(/\d+/)[0]}, all mixed`)}</h1>
        <p class="lede">Each card is one lab step: the figure from that step of the lab page and a question about
          skipping or changing it. Say what happens, then flip. These are for study only and never show up on the practice exams.</p>
        <nav class="wk-jump" aria-label="Pick a lab">
          <a href="#/cards/all" class="${one ? "" : "on"}">All labs (${list.reduce((s, w) => s + labQs(w.num), 0)})</a>
          ${list.map((w) => `<a href="#/cards/${w.id}" class="${w === one ? "on" : ""}">${esc(labOf(w.num)?.title.split(":")[0] || weekLabel(w.num))} (${labQs(w.num)})</a>`).join("")}
        </nav>
        <div class="toolbar">
          ${lab ? `<a class="btn" href="#/view/${lab.id}?with=cards">${icon("columns")}Lab page beside the cards</a>` : ""}
        </div>
      </header>
      <section class="fc-page" id="fc"></section>`;
    mountCards(app.querySelector("#fc"), qs, seed);
  }

  /* =======================================================================
     Full practice exam: 100 questions, grouped by week, 3-hour clock.
     The exam in progress is saved in this browser, so a reload or a closed tab
     picks up where you left off, with the clock still running.
     ======================================================================= */
  function startExam(id) {
    const e = EX.examById(id);
    const seed = EX.newSeed();
    const { qs, ids } = EX.buildExam(id, seed, seenCounts());
    const now = Date.now();
    store.set("active", { exam: id, seed, ids, n: qs.length, start: now, end: now + e.format.minutes * 60000, i: 0, ans: qs.map(() => null), flags: [] });
    if (location.hash === `#/exam/${id}`) route();
    else location.hash = `#/exam/${id}`;
  }

  function renderExam(e) {
    const a = store.get("active", null);
    if (!a || a.exam !== e.id) {
      app.innerHTML = `
        <nav class="crumbs"><a href="#/">${icon("arrow-left")}Exam prep home</a></nav>
        <div class="panel empty">${icon("timer")}<p>No ${esc(e.title)} exam in progress.</p>
          <div class="toolbar center"><button type="button" class="btn primary" id="go">${icon("play")}Start the 3-hour exam</button></div></div>`;
      app.querySelector("#go").addEventListener("click", () => startExam(e.id));
      return;
    }
    const qs = savedTest(e, a);
    let confirming = false;
    setTitle(`${e.title} full exam`);

    function save() {
      store.set("active", a);
    }
    function submit(over) {
      clearInterval(tick);
      store.set("last:" + e.id, { seed: a.seed, ids: a.ids, ans: a.ans, start: a.start, finish: Math.min(Date.now(), a.end), over: !!over });
      record(qs, qs.map((q, i) => EX.grade(q, a.ans[i])));
      store.del("active");
      location.hash = `#/results/${e.id}`;
    }
    if (Date.now() >= a.end) return submit(true);

    function draw() {
      const q = qs[a.i];
      const answered = a.ans.filter((x) => x !== null).length;
      let lastWeek = 0;
      const grid = qs
        .map((qq, k) => {
          const brk = qq.week !== lastWeek ? `<span class="wk-break">Week ${qq.week}</span>` : "";
          lastWeek = qq.week;
          const cls = [a.ans[k] !== null ? "done" : "", k === a.i ? "cur" : "", a.flags[k] ? "flag" : ""].join(" ");
          return `${brk}<button type="button" class="${cls}" data-go="${k}" aria-label="Question ${k + 1}${a.flags[k] ? ", flagged" : ""}">${k + 1}</button>`;
        })
        .join("");
      app.innerHTML = `
        <nav class="crumbs"><a href="#/">${icon("arrow-left")}Exam prep home (the clock keeps running)</a></nav>
        <div class="panel exam-bar">
          <div><div class="eyebrow" style="margin:0">${esc(e.title)} · closed book</div>
            <div class="timer${a.end - Date.now() < 600000 ? " low" : ""}" id="timer" role="timer" aria-label="Time left">${fmtTime(a.end - Date.now())}</div></div>
          <span class="muted">${answered} of ${qs.length} answered</span>
        </div>
        <p class="legend"><b>Grid:</b> blue = answered · yellow underline = flagged · outlined = this question</p>
        <div class="navgrid" role="group" aria-label="Jump to a question">${grid}</div>
        <fieldset class="panel tq">
          <legend class="sr-only">Question ${a.i + 1}</legend>
          <div class="tq-head"><span class="qn">${a.i + 1}</span><span class="tag">Week ${q.week} · ${esc(EX.weekByNum(q.week).title)}</span></div>
          <p class="qp">${md(q.prompt)}</p>
          ${q.detail ? `<p class="qdetail">${md(q.detail)}</p>` : ""}
          ${given(q)}${slideBox(q)}
          ${fig(q)}
          <div class="tq-body">${choicesOf(q)
            .map(
              ([v, t], k) => `<label class="choice"><input type="radio" name="q" value="${v}" ${String(a.ans[a.i]) === String(v) ? "checked" : ""}/><span class="letter">${q.type === "mc" ? LETTERS[k] : t[0]}</span><span>${md(t)}</span></label>`
            )
            .join("")}</div>
          <div class="nav-row">
            <button type="button" class="btn" id="prev" ${a.i === 0 ? "disabled" : ""}>${icon("arrow-left")}Back</button>
            <div class="right">
              <button type="button" class="btn" id="flag">${icon("flag")}${a.flags[a.i] ? "Unflag" : "Flag"}</button>
              ${a.i < qs.length - 1 ? `<button type="button" class="btn primary" id="next">Next${icon("arrow-right")}</button>` : ""}
              <button type="button" class="btn${a.i === qs.length - 1 ? " primary" : ""}" id="submit">${icon("check-circle")}Submit exam</button>
            </div>
          </div>
          ${
            confirming
              ? `<div class="confirm"><strong>Submit the exam?</strong> ${qs.length - answered} question${qs.length - answered === 1 ? " is" : "s are"} unanswered. Answers can't change after you submit.
                  <div class="toolbar"><button type="button" class="btn primary" id="yes">${icon("check")}Submit now</button><button type="button" class="btn" id="no">Keep working</button></div></div>`
              : ""
          }
        </fieldset>`;

      app.querySelectorAll('input[name="q"]').forEach((inp) =>
        inp.addEventListener("change", () => {
          a.ans[a.i] = q.type === "mc" ? +inp.value : inp.value === "true";
          save();
          const btn = app.querySelector(`[data-go="${a.i}"]`);
          btn?.classList.add("done");
          app.querySelector(".exam-bar .muted").textContent = `${a.ans.filter((x) => x !== null).length} of ${qs.length} answered`;
        })
      );
      const go = (i) => {
        a.i = i;
        confirming = false;
        save();
        draw();
        window.scrollTo(0, 0);
      };
      app.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => go(+b.dataset.go)));
      app.querySelector("#prev").addEventListener("click", () => a.i > 0 && go(a.i - 1));
      app.querySelector("#next")?.addEventListener("click", () => go(a.i + 1));
      app.querySelector("#flag").addEventListener("click", () => {
        a.flags[a.i] = !a.flags[a.i];
        save();
        draw();
      });
      app.querySelector("#submit").addEventListener("click", () => {
        confirming = true;
        draw();
        app.querySelector(".confirm")?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      app.querySelector("#no")?.addEventListener("click", () => {
        confirming = false;
        draw();
      });
      app.querySelector("#yes")?.addEventListener("click", () => submit(false));
    }

    draw();
    tick = setInterval(() => {
      const left = a.end - Date.now();
      const el = document.getElementById("timer");
      if (el) {
        el.textContent = fmtTime(left);
        el.classList.toggle("low", left < 600000);
      }
      if (left <= 0) submit(true);
    }, 1000);
  }

  function lastScore(e, last) {
    const qs = savedTest(e, last);
    const right = qs.filter((q, i) => EX.grade(q, last.ans[i])).length;
    return Math.round((right / qs.length) * 100);
  }

  /* =======================================================================
     Results of the last full exam
     ======================================================================= */
  function renderResults(e) {
    const last = store.get("last:" + e.id, null);
    if (!last) return renderHub();
    setTitle(`${e.title} results`);
    const qs = savedTest(e, last);
    const ok = qs.map((q, i) => EX.grade(q, last.ans[i]));
    const right = ok.filter(Boolean).length;
    const pct = Math.round((right / qs.length) * 100);
    const per = {};
    qs.forEach((q, i) => {
      per[q.week] = per[q.week] || { right: 0, total: 0 };
      per[q.week].total++;
      if (ok[i]) per[q.week].right++;
    });

    app.innerHTML = `
      <nav class="crumbs"><a href="#/">${icon("arrow-left")}Exam prep home</a></nav>
      <header class="g-head small">
        <div class="eyebrow">${esc(e.title)} · full practice exam · results</div>
        <h1>${right} of ${qs.length} correct</h1>
        <p class="muted">Time used ${fmtTime(last.finish - last.start)} of ${fmtTime(e.format.minutes * 60000)}${last.over ? ". Time ran out, so the exam was submitted for you." : "."}</p>
      </header>
      <div class="panel score">
        <div class="big">${pct}%</div>
        <div>
          <h2>By week</h2>
          <table class="breakdown">
            ${Object.entries(per)
              .map(([w, v]) => {
                const p = Math.round((v.right / v.total) * 100);
                const wk = EX.weekByNum(+w);
                return `<tr><td>${weekLabel(+w)} · ${esc(wk.title)}</td><td class="num">${v.right}/${v.total}</td><td class="bar"><i style="width:${p}%"></i></td><td><a href="#/guide/${e.id}/${wk.id}">Review</a></td></tr>`;
              })
              .join("")}
          </table>
          <div class="toolbar">
            <button type="button" class="btn" id="r-missed">${icon("funnel")}Show only missed</button>
            <a class="btn" href="#/drill?ids=${qs.filter((q, i) => !ok[i]).map((q) => q.id).join(",")}&seed=${EX.newSeed()}&instant=1">${icon("arrow-counter-clockwise")}Drill the ${qs.length - right} I missed</a>
            <button type="button" class="btn primary" data-start="${e.id}">${icon("timer")}New full exam</button>
          </div>
        </div>
      </div>
      <div class="test" id="review">${qs.map((q, i) => reviewItem(q, i, last.ans[i], ok[i])).join("")}</div>`;

    app.querySelector("#r-missed").addEventListener("click", (ev) => {
      const on = app.querySelector("#review").classList.toggle("only-missed");
      ev.currentTarget.innerHTML = on ? `${icon("list")}Show all` : `${icon("funnel")}Show only missed`;
    });
    app.querySelectorAll("[data-start]").forEach((b) => b.addEventListener("click", () => startExam(+b.dataset.start)));
  }

  function reviewItem(q, i, resp, ok) {
    return `
      <fieldset class="panel tq ${ok ? "ok" : "miss"}">
        <legend class="sr-only">Question ${i + 1}</legend>
        <div class="tq-head"><span class="qn">${i + 1}</span><span class="tag">Week ${q.week} · ${esc(FROM[q.from] || "")}</span></div>
        <p class="qp">${md(q.prompt)}</p>
        ${q.detail ? `<p class="qdetail">${md(q.detail)}</p>` : ""}
        ${given(q)}${slideBox(q)}
        ${fig(q)}
        <div class="tq-body">${choicesOf(q)
          .map(
            ([v, t], k) => `<label class="choice${String(v) === String(q.answer) ? " is-answer" : ""}"><input type="radio" disabled ${resp !== null && resp !== undefined && String(resp) === String(v) ? "checked" : ""}/><span class="letter">${q.type === "mc" ? LETTERS[k] : t[0]}</span><span>${md(t)}</span></label>`
          )
          .join("")}</div>
        <div class="feedback"><strong>${ok ? icon("check-circle") + "Correct" : icon("x-circle") + (resp === null || resp === undefined ? "Left blank" : "Incorrect")}</strong>
          ${!ok ? `<span class="right-ans">Answer: ${md(keyText(q))}</span>` : ""}
          <p>${md(q.explain)}</p><p class="src" style="margin:4px 0 0">${esc(q.source)}</p></div>
      </fieldset>`;
  }

  /* =======================================================================
     Drill: a shorter test from chosen weeks (or a list of missed questions)
     ======================================================================= */
  function renderDrill(params) {
    const seed = parseInt(params.get("seed"), 10) || EX.newSeed();
    const instant = params.get("instant") === "1";
    const only = params.get("only") || "";
    let qs, nums, title;
    if (params.get("ids")) {
      // Grouped by week, in bank order, whatever order the ids came in
      const want = new Set(params.get("ids").split(","));
      const ids = [];
      weeks().forEach((w) => w.questions.forEach((q) => want.has(q.id) && q.from !== "lab" && ids.push(q.id)));
      qs = EX.buildFromIds(ids, seed);
      nums = [...new Set(qs.map((q) => q.week))];
      title = "Questions I missed";
    } else {
      nums = (params.get("w") || "").split(",").map(Number).filter((n) => EX.weekByNum(n));
      if (!nums.length) return renderHub();
      // n=all takes every question in the chosen weeks (one of each near-duplicate pair)
      const n = params.get("n") === "all" ? Infinity : Math.max(1, Math.min(100, parseInt(params.get("n"), 10) || 20));
      qs = EX.buildDrill({ weekNums: nums, count: n, seed, only });
      title = nums.length <= 2 ? nums.map((w) => `${weekLabel(w)}: ${EX.weekByNum(w).title}`).join(" · ") : `Weeks ${nums.join(", ")}`;
      if (only === "self-check") title = `QR-code quizzes · ${nums.length <= 2 ? title : `weeks ${nums.join(", ")}`}`;
      if (only === "hand-calc") title = `Hand-calculation quiz · ${nums.length <= 2 ? title : `weeks ${nums[0]}–${nums[nums.length - 1]}`}`;
    }
    if (!qs.length) {
      app.innerHTML = `<nav class="crumbs"><a href="#/">${icon("arrow-left")}Exam prep home</a></nav><div class="panel empty">${icon("question")}<p>No questions match that drill.</p></div>`;
      return;
    }
    setTitle("Drill");
    const again = () => {
      const p = new URLSearchParams(params);
      p.set("seed", EX.newSeed());
      location.hash = "#/drill?" + p.toString();
    };

    app.innerHTML = `
      <nav class="crumbs"><a href="#/">${icon("arrow-left")}Exam prep home</a></nav>
      <header class="g-head small">
        <div class="eyebrow">Drill · ${qs.length} questions${only ? ` · ${esc(FROM[only])} only` : ""}${instant ? " · answers as you go" : ""}</div>
        <h1>${esc(title)}</h1>
        <p class="print-only">Name: ______________________________ &nbsp; Test code: ${seed}</p>
        <div class="toolbar">
          <button type="button" class="btn" id="t-new">${icon("shuffle")}New questions</button>
          <button type="button" class="btn" id="t-print">${icon("printer")}Print</button>
          <button type="button" class="btn" id="t-print-key">${icon("key")}Print with answer key</button>
        </div>
      </header>
      <form id="test" class="test" novalidate>
        ${qs
          .map(
            (q, i) => `
          <fieldset class="panel tq" data-i="${i}">
            <legend class="sr-only">Question ${i + 1}</legend>
            <div class="tq-head"><span class="qn">${i + 1}</span><span class="tag">${weekLabel(q.week)} · ${esc(FROM[q.from] || "")}</span></div>
            <p class="qp">${md(q.prompt)}</p>
            ${q.detail ? `<p class="qdetail">${md(q.detail)}</p>` : ""}
            ${given(q)}${slideBox(q)}
            ${fig(q)}
            <div class="tq-body">${choicesOf(q)
              .map(([v, t], k) => `<label class="choice"><input type="radio" name="q${i}" value="${v}"/><span class="letter">${q.type === "mc" ? LETTERS[k] : t[0]}</span><span>${md(t)}</span></label>`)
              .join("")}</div>
            <div class="feedback" hidden></div>
          </fieldset>`
          )
          .join("")}
        <div class="submit-row">
          <span class="muted" id="answered">0 of ${qs.length} answered</span>
          <button type="submit" class="btn primary">${icon("check-circle")}${instant ? "Finish and see score" : "Submit and grade"}</button>
        </div>
      </form>
      <section id="result" hidden></section>
      <section class="answer-key">
        <h2>Answer key · test code ${seed}</h2>
        <ol>${qs.map((q) => `<li>${md(keyText(q))}</li>`).join("")}</ol>
      </section>`;

    const form = app.querySelector("#test");
    const value = (i) => {
      const el = form.querySelector(`input[name="q${i}"]:checked`);
      return el ? el.value : "";
    };
    const shown = new Set();
    function reveal(i) {
      const q = qs[i];
      const resp = value(i);
      const ok = EX.grade(q, resp);
      const box = form.querySelector(`.tq[data-i="${i}"]`);
      box.classList.remove("ok", "miss");
      box.classList.add(ok ? "ok" : "miss");
      box.querySelectorAll("input").forEach((x) => (x.disabled = true));
      box.querySelector(`input[value="${q.answer}"]`)?.closest(".choice").classList.add("is-answer");
      const fb = box.querySelector(".feedback");
      fb.hidden = false;
      fb.innerHTML = `<strong>${ok ? icon("check-circle") + "Correct" : icon("x-circle") + (resp === "" ? "Left blank" : "Incorrect")}</strong>
        ${!ok ? `<span class="right-ans">Answer: ${md(keyText(q))}</span>` : ""}
        <p>${md(q.explain)}</p><p class="src" style="margin:4px 0 0">${esc(q.source)}</p>`;
      shown.add(i);
      return ok;
    }

    form.addEventListener("change", (ev) => {
      const box = ev.target.closest(".tq");
      if (instant && box) reveal(+box.dataset.i);
      const done = qs.filter((_, i) => value(i) !== "").length;
      app.querySelector("#answered").textContent = `${done} of ${qs.length} answered`;
    });
    app.querySelector("#t-new").addEventListener("click", again);
    app.querySelector("#t-print").addEventListener("click", () => {
      document.body.classList.remove("print-key");
      window.print();
    });
    app.querySelector("#t-print-key").addEventListener("click", () => {
      document.body.classList.add("print-key");
      window.print();
      setTimeout(() => document.body.classList.remove("print-key"), 500);
    });

    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      let right = 0;
      const per = {};
      const oks = [];
      qs.forEach((q, i) => {
        const ok = shown.has(i) ? EX.grade(q, value(i)) : reveal(i);
        oks.push(ok);
        if (ok) right++;
        per[q.week] = per[q.week] || { right: 0, total: 0 };
        per[q.week].total++;
        if (ok) per[q.week].right++;
      });
      const pct = Math.round((right / qs.length) * 100);
      const scores = store.get("drillScores", {});
      Object.entries(per).forEach(([w, v]) => (scores[w] = Math.round((v.right / v.total) * 100)));
      store.set("drillScores", scores);
      record(qs, oks);

      const res = app.querySelector("#result");
      res.hidden = false;
      res.innerHTML = `
        <div class="panel score">
          <div class="big">${pct}%</div>
          <div>
            <h2>${right} of ${qs.length} correct</h2>
            <table class="breakdown">
              ${Object.entries(per)
                .map(([w, v]) => {
                  const p = Math.round((v.right / v.total) * 100);
                  const wk = EX.weekByNum(+w);
                  return `<tr><td>${weekLabel(+w)} · ${esc(wk.title)}</td><td class="num">${v.right}/${v.total}</td><td class="bar"><i style="width:${p}%"></i></td><td><a href="#/guide/${wk.exam}/${wk.id}">Review</a></td></tr>`;
                })
                .join("")}
            </table>
            <div class="toolbar">
              <button type="button" class="btn" id="r-missed">${icon("funnel")}Show only missed</button>
              <button type="button" class="btn primary" id="r-new">${icon("shuffle")}New drill, same weeks</button>
            </div>
          </div>
        </div>`;
      form.querySelector(".submit-row").hidden = true;
      res.querySelector("#r-new").addEventListener("click", again);
      res.querySelector("#r-missed").addEventListener("click", (e2) => {
        const on = form.classList.toggle("only-missed");
        e2.currentTarget.innerHTML = on ? `${icon("list")}Show all` : `${icon("funnel")}Show only missed`;
      });
      form.before(res);
      res.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  route();
})();

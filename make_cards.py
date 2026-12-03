"""Pick a figure from the lab handout for each lab question, for the visual flash cards.
Writes js/lab-cards.js in the repo. Run: python -I make_cards.py . <folder with lab07.md ... lab11.md, the lab READMEs from the course repo>"""
import json, math, os, re, sys, collections

REPO, RD = sys.argv[1], sys.argv[2]
sys.path.insert(0, REPO)
import validate  # noqa: E402

SITE = "https://byu-hydroinformatics.github.io/ce414-gis-applications"
STOP = set("""that this with from into each what which when then than they their there have been were will would
about after because before every other only same also just more most much does doesn your here where while
these those them over under between first second step lab lab's page model tool tools""".split())
words = lambda s: [w for w in re.findall(r"[a-z][a-z_0-9]{3,}", s.lower()) if w not in STOP]


def sections(md, lab):
    """[(heading, step number or None, [(src, alt)])] in page order."""
    out, cur = [], ("Intro", None, [])
    for line in md.splitlines():
        h = re.match(r"^#{2,3}\s+(.*)", line)
        if h:
            out.append(cur)
            title = h.group(1).strip()
            m = re.match(r"Step (\d+)", title)
            cur = (title, int(m.group(1)) if m else None, [])
            continue
        for alt, src in re.findall(r"!\[(.*?)\]\(([^)\s]+)\)", line):
            if "icon-" in src or src.startswith("http"):
                continue
            cur[2].append((f"{SITE}/assignments/lab-{lab:02d}/{src}", alt))
    out.append(cur)
    return out


cards, report = {}, []
for f in sorted(os.listdir(os.path.join(REPO, "data"))):
    if not f.startswith("w"):
        continue
    _, wk = validate.load(os.path.join(REPO, "data", f))
    for q in wk["questions"]:
        if q["from"] != "lab":
            continue
        m = re.match(r"Lab (\d+) page: (?:Steps? (\d+)|(Background))", q["source"])
        lab = int(re.match(r"Lab (\d+)", q["source"]).group(1))
        secs = sections(open(os.path.join(RD, f"lab{lab:02d}.md"), encoding="utf8").read(), lab)
        allimgs = [(s[0], i) for s in secs for i in s[2]]
        df = collections.Counter(w for _, (_, alt) in allimgs for w in set(words(alt)))
        idf = lambda w: math.log((len(allimgs) + 1) / (df[w] + 1)) + 0.2
        text = q["prompt"] + " " + q["choices"][q["answer"]] + " " + q["explain"]
        tw = set(words(text))
        score = lambda alt: sum(idf(w) for w in tw & set(words(alt)))
        if m and m.group(2):
            step = int(m.group(2))
            sec = next((s for s in secs if s[1] == step), None)
        else:
            sec = next((s for s in secs if s[0].startswith("Background")), None)
        heading = sec[0] if sec else "Background"
        pool = [(heading, i) for i in sec[2]] if sec and sec[2] else []
        best = max(pool, key=lambda p: score(p[1][1]), default=None)
        # No figure in that step: borrow the best match from anywhere in the lab, if it's a clear match
        if not best:
            cand = max(allimgs, key=lambda p: score(p[1][1]), default=None)
            if cand and score(cand[1][1]) >= 6:
                best = cand
        card = {"lab": lab, "step": heading}
        if best:
            card.update(img=best[1][0], alt=best[1][1], figFrom=best[0])
        cards[q["id"]] = card
        report.append(f'{q["id"]} {heading[:28]:28} -> {best[1][0].rsplit("/",1)[1] if best else "-"} ({score(best[1][1]):.1f})' if best else f'{q["id"]} {heading[:28]:28} -> none')

js = ("/* Visual flash cards for the lab questions: for each question id, its lab step and the\n"
      "   figure from that step of the lab page on the course site (made by make_cards.py,\n"
      "   which matches the question's words to each figure's description). */\n"
      "(function (root) {\n  root.EX.labCards = " + json.dumps(cards, indent=1, ensure_ascii=False) + ";\n"
      "})(typeof window !== \"undefined\" ? window : globalThis);\n")
open(os.path.join(REPO, "js", "lab-cards.js"), "w", encoding="utf8").write(js)
print("\n".join(report))
print(len(cards), "cards,", sum("img" in c for c in cards.values()), "with figures")

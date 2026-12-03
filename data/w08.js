EX.week({
  id: "w08",
  num: 8,
  exam: 2,
  title: "Flood Mapping and HAND",
  reading: "",
  lab: "Lab 7",
  blurb: "The 100-year flood, gages and rating curves, bathtub versus river, HAND, and scoring one flood map against another.",
  notes: [
    "**100-year flood = a 1% chance of being exceeded in any one year.** The probability resets every year. Two can come back to back, and a 100-year record need not contain one. A gage's record of annual peaks can top the 100-year flow.",
    "**FEMA maps as GIS:** the AE zone is the 1%-annual-chance floodplain, and shaded X marks the moderate-risk (0.2%-annual-chance) area outside it. (Week 8 slides: every zone is a return period.) Utah County's new FIRM took effect June 23, 2026.",
    "**Stream gage:** measures **stage** (water level). The **rating curve** (built from field flow measurements at that gage, since every channel is different) converts stage ↔ flow. A flood flow above the top of the rating is **the least certain number** in the model, because it is extrapolated.",
    "**Lab 7 Step 1** reads the rating backwards: flow → gage height → flood depth **h** above the river. Keep **gage height, gage datum and zero-flow level** apart, and know which one h is measured from.",
    "**Bathtub model** (one flat water elevation) is right for a **lake**. A river's surface slopes downhill, so a flat elevation drowns low ground near the mouth and never reaches the river upstream.",
    { text: "**HAND (Height Above Nearest Drainage)** = a cell's elevation minus the elevation of the stream cell **it drains to** (measured along the flow path). A cell floods if **HAND ≤ h**, one threshold for the whole river.", sub: [
      "Example: cell A at 22.8 m drains to a river cell at 21.8 m, so HAND = 1.0 m. Cell B at 22.0 m drains to a river cell at 20.0 m, so HAND = 2.0 m. River rises 1.5 m, so **only A floods** (what counts is height above *its* river cell, not elevation).",
      "Built from Lab 5's chain (Fill → Flow Direction → Flow Accumulation → stream) plus **Flow Distance with the vertical option**. Euclidean Distance ignores flow, and Flow Accumulation only counts cells.",
      "**The stream definition is the biggest choice.** Call every gully a stream and every cell near a gully gets a small HAND, so one river depth floods them all and the 1% flood grows.",
      "Where HAND breaks: it's one threshold with no hydraulics. 1-D and 2-D hydraulic models add the water-surface slope, structures and timing."
    ] },
    { text: "**Scoring one flood map against another** (HAND vs. FEMA):", sub: [
      "**Hit rate** = share of FEMA's floodplain you caught (a map that floods everything gets a perfect hit rate).",
      "**False-alarm ratio** = share of *your* flooded area that FEMA calls dry.",
      "**CSI** = overlap ÷ (union of both maps), so it counts both errors at once."
    ] },
    { text: "**Lab 7 is two models** (HAND Builder, Flood Loop) because an iterator reruns *every tool in its model*. One model would rebuild HAND for each flood. HAND is the one thing passed between them.", sub: [
      "The loop runs in **centimeters** (H_CM = 153) because `flood_%Value%` would become `flood_1.53`, and a geodatabase raster name can't contain a period. The expression divides back: `Con(\"HAND\" <= %Value% / 100, 1)`.",
      "If Floods has **one row instead of five**, Merge wasn't fed by **Collect Values** and kept only the last pass. An unchecked multipart box does the opposite: dozens of rows per flood.",
      "Also know what the Extent environment, Raster to Polygon's settings and Spatial Join each do."
    ] }
  ],
  questions: [
    {
      id: "w08-q01",
      same: "w08-100yr",
      from: "self-check",
      source: "Self-check quiz: How Big, How High?",
      type: "mc",
      prompt: "What does \"the 100-year flood\" mean?",
      choices: [
        "A 1% chance of being exceeded each year",
        "A flood that happens once every hundred years",
        "The largest flow measured in the last century",
        "A flood that cannot recur for another century"
      ],
      answer: 0,
      explain: "It is a probability that resets every year, which is why FEMA writes \"1% annual chance\". Two such floods can come in back-to-back years; a 100-year record need not contain one."
    },
    {
      id: "w08-q02",
      same: "w08-rating",
      from: "self-check",
      source: "Self-check quiz: How Big, How High?",
      type: "mc",
      prompt: "A stream gage measures stage, the water level. How does that reading become a flow?",
      choices: [
        "Through the gage's rating curve, built from field measurements",
        "The gage measures the flow directly with a sensor in the water",
        "Stage times the width of the river gives the flow",
        "FEMA's flood study converts each reading to a flow"
      ],
      answer: 0,
      explain: "The USGS measures the flow by hand many times, across low and high water, and fits a stage-to-flow curve for that gage: the rating curve. Every gage has its own, because every channel is different. For a flood, Lab 7 reads it backwards: flow to stage, then stage to a depth above the river."
    },
    {
      id: "w08-q03",
      same: "w08-bathtub",
      from: "self-check",
      source: "Self-check quiz: How Big, How High?",
      type: "mc",
      prompt: "When is a bathtub model (one flat water elevation) the right flood model?",
      choices: [
        "A steep mountain river",
        "Any river, if the DEM is fine enough",
        "A river just below a dam",
        "A lake with a level surface"
      ],
      answer: 3,
      explain: "A lake's surface really is flat, which is why Lab 6's shorelines were bathtubs. A river's surface slopes downhill, so one flat elevation drowns the low ground near its mouth and never reaches the river upstream."
    },
    {
      id: "w08-q04",
      same: "w08-skill-pick",
      from: "self-check",
      source: "Self-check quiz: How Big, How High?",
      type: "mc",
      prompt: "Your flood map and FEMA's overlap well, but yours also floods a lot of land FEMA calls dry. Which score shows that?",
      choices: ["A high false-alarm ratio", "A high hit rate", "A low number of misses"],
      answer: 0,
      explain: "The false-alarm ratio is the share of your flooded area that FEMA calls dry. The hit rate only asks how much of FEMA's floodplain you caught, so a map that floods everything scores a perfect hit rate; CSI counts both errors at once."
    },
    {
      id: "w08-q05",
      same: "w08-cm",
      from: "self-check",
      source: "Self-check quiz: How Big, How High?",
      type: "mc",
      prompt: "Lab 7's Flood Loop iterates over H_CM, each depth in whole centimeters (153), not H_M in meters (1.53). Why?",
      choices: [
        "Iterate Field Values can only read whole numbers from a table",
        "flood_%Value% would become flood_1.53, which is not a legal raster name",
        "HAND is stored in centimeters, so the threshold has to match it",
        "Raster Calculator rounds a decimal threshold to the nearest meter"
      ],
      answer: 1,
      explain: "%Value% goes into the output name as well as the expression, and a geodatabase raster name cannot contain a period: flood_153 works, flood_1.53 does not. The expression divides it back, Con(\"HAND\" <= %Value% / 100, 1), so the flood is still measured in meters."
    },
    {
      id: "w08-q06",
      same: "w08-rows-one",
      from: "self-check",
      source: "Self-check quiz: How Big, How High?",
      type: "mc",
      prompt: "Your Flood Loop runs, but Floods has one row instead of five. The stage table has five rows. What went wrong?",
      choices: [
        "Merge was not fed by Collect Values, so it kept only the last pass",
        "Create multipart features was unchecked in Raster to Polygon",
        "Raster to Polygon simplified the polygons and merged the floods together",
        "HAND was built without the Extent environment set to the DEM"
      ],
      answer: 0,
      explain: "Collect Values gathers one polygon per pass, and Merge, fed from its Output Values, combines all five at the end. Fed straight from Calculate Field, Merge sees only the current pass and keeps the last flood. An unchecked multipart box does the opposite: dozens of rows per flood."
    },
    {
      id: "w08-q07",
      from: "self-check",
      source: "Self-check quiz: Height Above What?",
      type: "mc",
      prompt: "What does a cell's HAND value measure?",
      choices: [
        "Its elevation above sea level",
        "Its straight-line distance to the river",
        "Its drop to the stream it drains to"
      ],
      answer: 2,
      explain: "HAND follows the path the water takes (the flow direction) to the stream and measures the vertical drop along it. Sea level and straight-line distance ignore where the water actually goes."
    },
    {
      id: "w08-q08",
      from: "self-check",
      source: "Self-check quiz: Height Above What?",
      type: "mc",
      prompt: "Cell A is at 22.8 m and its water runs downhill to a river cell at 21.8 m. Cell B, farther down the valley, is at 22.0 m and drains to the river at 20.0 m. The river rises 1.5 m. Which cells flood?",
      choices: ["Only B, because it is lower", "Only A", "Both, because both are within 3 m of the river", "Neither"],
      answer: 1,
      explain: "HAND is A's 22.8 − 21.8 = 1.0 m and B's 22.0 − 20.0 = 2.0 m. Only cells with HAND at most 1.5 m flood, so the higher cell floods and the lower one stays dry: what counts is the height above the river each cell drains to, not the elevation."
    },
    {
      id: "w08-q09",
      from: "self-check",
      source: "Self-check quiz: Height Above What?",
      type: "mc",
      prompt: "Which tool turns Lab 5's chain into HAND?",
      choices: [
        "Flow Distance, vertical",
        "Flow Accumulation, with a weight raster",
        "Euclidean Distance to the river",
        "Raster Calculator subtracting a constant"
      ],
      answer: 0,
      explain: "Flow Distance measures along the flow path to the stream cells, and its vertical option gives the height difference: that is HAND. Euclidean Distance is horizontal and ignores flow; Flow Accumulation counts upstream cells."
    },
    {
      id: "w08-q10",
      from: "self-check",
      source: "Self-check quiz: Height Above What?",
      type: "mc",
      prompt: "You call every cell above an accumulation threshold a stream, with no river corridor. What happens to the 1% flood?",
      choices: [
        "It shrinks, because the river is narrower",
        "It grows: every gully floods",
        "Nothing; HAND ignores the streams"
      ],
      answer: 1,
      explain: "HAND is measured to whatever you call a stream. Make every gully a stream and every cell near a gully gets a small HAND, so one river depth floods them all; the stream definition is the biggest choice in the model."
    },
    {
      id: "w08-q11",
      from: "self-check",
      source: "Self-check quiz: Height Above What?",
      type: "mc",
      prompt: "A cell has HAND = 1.2 m. The flood depth h at the gage is 1.5 m. Is the cell flooded in the model?",
      choices: [
        "No: a cell floods only when its HAND is above the flood depth",
        "Only if its elevation is below the gage",
        "It depends on its distance to the gage",
        "Yes: its HAND, 1.2 m, is below the 1.5 m flood depth"
      ],
      answer: 3,
      explain: "The water rises 1.5 m above the stream, and this cell sits only 1.2 m above it, so it is under water. The model floods every cell with HAND less than or equal to h, one threshold for the whole river. Elevation and distance to the gage play no part; that is both HAND's strength and its limit."
    },
    {
      id: "w08-q12",
      from: "self-check",
      source: "Self-check quiz: Height Above What?",
      type: "mc",
      prompt: "Why is Lab 7 two models, HAND Builder and Flood Loop, instead of one?",
      choices: [
        "A model can have only one parameter",
        "An iterator reruns every tool in its model, so one model would rebuild HAND for every flood",
        "Flow Distance cannot run inside a model with an iterator",
        "The stage table has to live in a different geodatabase"
      ],
      answer: 1,
      explain: "An iterator drives every tool in its model, not just the ones after it. Put the HAND chain in the same model as the loop and Fill, Flow Direction, Flow Accumulation and Flow Distance run five times for one identical raster. Two models build HAND once and repeat only the cheap flooding steps; HAND is the one thing that passes between them."
    },
    {
      id: "w08-q13",
      from: "hand-calc",
      eq: ["Hit rate = overlap ÷ FEMA area", "False-alarm ratio = (HAND area − overlap) ÷ HAND area", "CSI = overlap ÷ (FEMA area + HAND area − overlap)"],
      source: "Hand calculation (written for this guide)",
      type: "mc",
      prompt: "Your HAND flood map covers 80 km². FEMA's floodplain covers 100 km². The two overlap by 60 km². What is the CSI?",
      choices: ["0.25", "0.50", "0.60", "0.75"],
      answer: 1,
      explain: "CSI = overlap / union. Union = 80 + 100 − 60 = 120 km², so CSI = 60/120 = 0.50. For comparison: hit rate = 60/100 = 0.60 and false-alarm ratio = 20/80 = 0.25."
    },
    {
      id: "w08-q14",
      from: "hand-calc",
      eq: ["Hit rate = overlap ÷ FEMA area", "False-alarm ratio = (HAND area − overlap) ÷ HAND area", "CSI = overlap ÷ (FEMA area + HAND area − overlap)"],
      source: "Hand calculation (written for this guide)",
      type: "mc",
      prompt: "Same maps (HAND 80 km², FEMA 100 km², overlap 60 km²). What is the false-alarm ratio?",
      choices: ["0.20", "0.25", "0.40", "0.60"],
      answer: 1,
      explain: "False-alarm ratio = the share of YOUR flooded area that FEMA calls dry = (80 − 60)/80 = 0.25."
    },
    {
      id: "w08-q15",
      from: "slides",
      slide: "w08-flood-models#8",
      source: "Week 8 slides: Flood Models (Discuss with a Neighbor)",
      type: "mc",
      prompt: "The bathtub is right for Lake Powell. On the Provo River, you pick one flat water elevation at the gage's 1% flood level. What does the map show?",
      figure: {
        src: "img/w08/fl-lake-bathtub.png",
        alt: "A lake cross-section with one flat water surface: where a bathtub model is right",
        credit: "Figure: CE 414 Week 8 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "A narrow, even ribbon of water following the river to the canyon",
        "Flooded lowland by Utah Lake, and a dry upper river above the gage",
        "A deep flood in the canyon, and dry lowland down by Utah Lake",
        "No flood at all: the gage's level sits below the riverbed everywhere"
      ],
      answer: 1,
      explain: "A flat surface can't follow a river that drops 110 m across the study area: at 1,372.04 m it drowns 15.1 km² of lowland near Utah Lake and covers only the lowest 4.8 km of river. The ribbon in A is what HAND draws. C reverses the slope (the canyon is the high end). D forgets the bed below the gage is lower still.",
      same: "w08-bathtub"
    },
    {
      id: "w08-q16",
      from: "slides",
      slide: "w08-hand#9",
      source: "Week 8 slides: HAND (Discuss with a Neighbor)",
      type: "mc",
      prompt: "Gages on two different rivers both read a stage of 4 ft today. What can you say about their flow?",
      figure: {
        src: "img/w08/fl-rating.png",
        alt: "A rating curve: gage height against discharge",
        credit: "Figure: CE 414 Week 8 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "They carry the same flow, because their stage is the same",
        "The wider river carries less, because its water spreads thinner",
        "Each gage needs its own rating curve to turn 4 ft into a flow",
        "Each flow is 4 ft times the channel width, by the same rule"
      ],
      answer: 2,
      explain: "Stage is a water level, not a flow. How much water 4 ft carries depends on the channel's cross-section and velocity, so each gage has its own field-measured rating curve. At the same stage a wider channel carries more, not less, and no single formula replaces the rating.",
      same: "w08-rating"
    },
    {
      id: "w08-q17",
      from: "slides",
      slide: "w08-hand#15",
      source: "Week 8 slides: HAND (What Do You Think?)",
      type: "mc",
      prompt: "A 100-year flood hit a river last spring. What is the chance that a 100-year flood hits it again this coming year?",
      figure: {
        src: "img/w08/fl-frequency.png",
        alt: "Provo River annual peak flows plotted against return period",
        credit: "Figure: CE 414 Week 8 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "About 1%, the same as every year, whatever happened last spring",
        "Close to zero, because the next one is not due for about 99 years",
        "About 26%, the chance a 30-year homeowner sees at least one",
        "1 in 99, because one of the 100 years has now been used up"
      ],
      answer: 0,
      explain: "A 100-year flood is a 1% chance every year with no memory of last year, like rolling double sixes. Provo's record has both 1952 and 1983 above FEMA's 100-year flow. 26% is real, but it's the chance of at least one in 30 years. D treats years like cards that run out."
    },
    {
      id: "w08-q18",
      from: "slides",
      slide: "w08-hand#21",
      source: "Week 8 slides: HAND (Key Concept)",
      type: "mc",
      prompt: "HAND gives every reach one depth and sends each cell to one river cell by D8. Where would HAND miss ground that FEMA's hydraulic model floods?",
      figure: {
        src: "img/w08/fl-hand-vs-hydraulic.svg",
        alt: "HAND compared with a hydraulic model",
        credit: "Figure: CE 414 Week 8 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "On a steep reach, where real floodwater runs shallow and fast",
        "Where overflow leaves the river and runs down a separate path",
        "On low ground right beside the river, where HAND is smallest",
        "Behind a levee, where the high bank keeps the river's water out"
      ],
      answer: 1,
      explain: "D8 sends every cell to one river cell, so water that splits off the main channel is invisible to HAND. In Lab 7 that's FEMA's overflow zone leaving the river southward below the gage. Steep reaches and levees are HAND errors the other way (false alarms). Low ground beside the river is where HAND does best."
    },
    {
      id: "w08-q19",
      from: "slides",
      slide: "w08-hand#14",
      source: "Week 8 slides: HAND (FEMA flood maps)",
      type: "mc",
      prompt: "On FEMA's flood map (the FIRM, now the National Flood Hazard Layer), what do Zone AE and shaded Zone X mark?",
      choices: [
        "AE is the 100-year (1%-annual-chance) floodplain; shaded X is the 500-year (0.2%) area",
        "AE is the 500-year floodplain; shaded X is the 100-year floodplain",
        "AE is the floodway channel only; shaded X is everything outside the floodplain",
        "AE is ground that has flooded before; shaded X is ground that never has"
      ],
      answer: 0,
      explain: "Every FEMA zone is a return period: AE is the 100-year floodplain and shaded X the 500-year. Utah County's new map took effect June 23, 2026, and Lab 7's FEMA layer is cut from it. A map of history isn't a map of probability.",
      same: "w08-fema"
    },
    {
      id: "w08-q20",
      from: "slides",
      slide: "w08-hand#20",
      source: "Week 8 slides: Flood Models (the model ladder)",
      type: "mc",
      prompt: "Bathtub, HAND, 1-D hydraulic (HEC-RAS), 2-D hydraulic: which one gives depth and velocity in every cell of a mesh?",
      choices: [
        "A 2-D hydraulic model",
        "A 1-D hydraulic model such as HEC-RAS",
        "HAND",
        "A bathtub model"
      ],
      answer: 0,
      explain: "1-D models compute a water surface at each cross-section, section by section, from cross-sections, roughness and bridges. 2-D models give depth and velocity in every cell. Each step up the ladder adds physics (slope, then velocity and storage, then 2-D flow across the floodplain) and costs more time."
    },
    {
      id: "w08-q21",
      from: "slides",
      slide: "w08-flood-models#10",
      source: "Week 8 slides: Flood Models (the model ladder)",
      type: "mc",
      prompt: "What does HAND get right that a bathtub (one flat water elevation) cannot?",
      choices: [
        "The water surface follows the river downhill: each cell is compared with the river cell it drains to",
        "Velocity: HAND computes how fast the floodwater moves in each cell",
        "Levees: HAND knows which banks hold the water back",
        "Overflow paths that leave the main channel"
      ],
      answer: 0,
      explain: "HAND pulls the river down to zero along its whole length, so one depth h floods a ribbon that follows the slope of the river. It knows nothing about velocity or levees, and D8 misses water that splits off the channel. Those need hydraulic models.",
      same: "w08-bathtub"
    },
    {
      id: "w08-q22",
      from: "slides",
      slide: "w08-hand#12",
      source: "Week 8 slides: HAND (A 100-Year Flood Is a Probability)",
      type: "mc",
      prompt: "Provo's 90-year record of annual peaks has two years (1952 and 1983) above FEMA's 100-year flow. What does that show?",
      choices: [
        "Nothing is wrong: a 1% chance every year can come up twice in 90 years",
        "FEMA's 100-year flow must be too low and the map is wrong",
        "The river is now due for a long run without a big flood",
        "Those two peaks must be errors, since a 100-year flood comes once per century"
      ],
      answer: 0,
      explain: "A 100-year flood is a 1% chance in any one year, with no schedule. Two in 90 years is unlucky but entirely possible, and a gage's record of annual peaks can top the 100-year flow. C is the gambler's fallacy; D is the once-a-century misreading.",
      same: "w08-100yr"
    },
    {
      id: "w08-q23",
      from: "lab",
      source: "Lab 7 page: Step 0 warning (Set the Extent)",
      type: "mc",
      prompt: "HAND Builder runs with no error, but HAND covers 695,974 cells instead of 697,608 and the edges of the valley are missing. What was skipped?",
      choices: [
        "The Extent environment, so Extract by Mask cut River_Cells to the box around the river and Flow Distance followed it",
        "Fill, so the flow paths stopped in pits",
        "The 30 m river corridor, so gutters became streams",
        "Create multipart features in Raster to Polygon"
      ],
      answer: 0,
      explain: "Without the Extent, Extract by Mask (Step 3) makes River_Cells only as large as the box around the river corridor, and Flow Distance (Step 4) follows it: the edges drop out, with no error. Skipping Fill gives negative HAND; skipping the corridor makes a huge flood; multipart affects row counts.",
      same: "w08-extent"
    },
    {
      id: "w08-q24",
      from: "lab",
      source: "Lab 7 page: Step 4 warning (Use the filled surface)",
      type: "mc",
      prompt: "Your HAND raster has 6,141 negative cells, down to −1.92 m. What went wrong?",
      choices: [
        "Flow Distance used the raw Provo_DEM.tif as its surface instead of Filled_DEM",
        "The Extent environment was not set",
        "The stream threshold was too high",
        "The flood loop iterated in meters instead of centimeters"
      ],
      answer: 0,
      explain: "With the raw DEM, the flow path climbs out of pits the surface still has, so some cells end up below the river they drain to. HAND must be measured on the filled surface. Fill raised 489,125 cells by up to 8.47 m: the city is full of hollows."
    },
    {
      id: "w08-q25",
      from: "lab",
      source: "Lab 7 page: Step 4 check",
      type: "mc",
      prompt: "HAND has values on 697,608 cells; the rest of the box is NoData. Why?",
      choices: [
        "Those cells drain somewhere other than the Provo River: to Utah Lake, a canal, or out of the box",
        "They are higher than the 500-year flood, so HAND skips them",
        "They are inside the river itself, where HAND is undefined",
        "Flow Distance runs out of memory on large rasters"
      ],
      answer: 0,
      explain: "HAND is height above the river cell a cell drains to. A cell whose D8 path never reaches the River_Cells has no river to measure from, so it gets NoData. That's the stream definition at work: change the river cells and you change HAND."
    },
    {
      id: "w08-q26",
      from: "lab",
      source: "Lab 7 page: Step 5 check",
      type: "mc",
      prompt: "Floods should have one row per H_CM value, but you see many rows for each value. What setting was missed?",
      choices: [
        "Create multipart features in Raster to Polygon was unchecked",
        "Merge ran inside the loop instead of after Collect Values",
        "The Extent environment was not set",
        "Iterate Field Values was set to Double instead of String"
      ],
      answer: 0,
      explain: "Without multipart features, every separate wet patch becomes its own polygon, so one flood gives dozens of rows. The opposite symptom, one row instead of five, comes from a Merge inside the loop.",
      same: "w08-rows"
    },
    {
      id: "w08-q27",
      from: "lab",
      source: "Lab 7 page: Step 1 (three heights at one gage)",
      type: "mc",
      prompt: "Lab 7 keeps three heights apart: gage height, gage datum and zero-flow level. Which one is flood depth h measured from?",
      choices: [
        "The zero-flow level (a gage height of 3.20 ft)",
        "The gage datum (4,493.22 ft above NAVD 88)",
        "The gage's own zero, so h is just the gage height",
        "The hydro-flattened water surface in the DEM"
      ],
      answer: 0,
      explain: "h = (gage height − 3.20 ft) × 0.3048: depth above where water stands when the river stops flowing, because HAND is measured from the stream. The datum ties gage readings to sea level but cancels out of h. The gage's zero is set low so readings stay positive."
    },
    {
      id: "w08-q28",
      from: "lab",
      source: "Lab 7 page: Step 1 (gage datum)",
      type: "mc",
      prompt: "The gage datum is 4,493.22 ft above NAVD 88. What water-surface elevation does a gage height of 7.78 ft mean?",
      choices: [
        "4,501.00 ft NAVD 88",
        "4,497.80 ft NAVD 88",
        "4,485.44 ft NAVD 88",
        "7.78 ft NAVD 88"
      ],
      answer: 0,
      explain: "Add the datum to the gage height: 4,493.22 + 7.78 = 4,501.00 ft. Subtracting the 3.20 ft zero-flow level gives a depth, not an elevation. You never need the datum to compute h, but it's one of the three metadata values the report explains."
    },
    {
      id: "w08-q29",
      from: "lab",
      source: "Lab 7 page: Background (the rating)",
      type: "mc",
      prompt: "Lab 7's rating table stops at 8.00 ft and 2,150 ft³/s, but FEMA's 100-year flow is 2,325 ft³/s. Where does its gage height (8.21 ft) come from, and how sure is it?",
      choices: [
        "From extending the rating's top segment along the same curve; it's a guess, the least certain number in the model",
        "From a field measurement during the 1983 flood, so it's the most certain number",
        "From FEMA's map, which lists a gage height for every flow",
        "From HAND: the gage height where the flood first reaches the buildings"
      ],
      answer: 0,
      explain: "The 100- and 500-year flows are above the top of the measured rating, so their gage heights come from extrapolating the curve (straight on a log-log plot of flow against gage height minus 3.20 ft). The stage table flags them, and a flood flow above the top of the rating is the least certain number in the model.",
      same: "w08-rating-top"
    },
    {
      id: "w08-q30",
      from: "lab",
      source: "Lab 7 page: Background (the elevation model)",
      type: "mc",
      prompt: "Lab 7's DEM is hydro-flattened lidar, so the river is a flat water surface from the day it was flown. Why does that matter for HAND against FEMA?",
      choices: [
        "HAND is measured from that water surface, but h is measured from the zero-flow level; the two levels differ",
        "Hydro-flattening removes the buildings, so Spatial Join counts none",
        "Hydro-flattening makes HAND negative along the whole river",
        "It doesn't matter: hydro-flattened and bare-earth DEMs are identical at the river"
      ],
      answer: 0,
      explain: "HAND's zero is the flattened water surface on lidar day; h's zero is the rating's zero-flow level. They are not the same level, which is one reason HAND and FEMA won't agree everywhere."
    },
    {
      id: "w08-q31",
      from: "lab",
      source: "Lab 7 page: Step 6 (compare with FEMA)",
      type: "mc",
      prompt: "Lab 7's 100-year HAND flood scores a hit rate of 0.548, a false-alarm ratio of 0.425 and a CSI of 0.390 against FEMA. Which reading is right?",
      choices: [
        "HAND finds about half of FEMA's floodplain, and about 42% of what HAND floods FEMA leaves dry",
        "HAND agrees with FEMA on 55% of the county",
        "HAND is 39% accurate, so 61% of its cells are wrong in the same direction",
        "FEMA misses 42.5% of the real flood, so HAND is better"
      ],
      answer: 0,
      explain: "Hit rate = share of FEMA's flood HAND also floods (0.7361 ÷ 1.3429). False-alarm ratio = share of HAND's flood FEMA calls dry. CSI = hits ÷ (hits + misses + false alarms), where 1 is perfect. FEMA is the reference here, not the truth being judged.",
      same: "w08-skill"
    },
    {
      id: "w08-q32",
      from: "lab",
      source: "Lab 7 page: Step 6 (count and compare)",
      type: "mc",
      prompt: "In Lab 7 Step 6, what does Spatial Join's Join_Count give you for each flood polygon?",
      choices: [
        "How many building footprints that flood reaches (413 for the 100-year flood)",
        "How many wet cells the flood has",
        "How many times the loop ran",
        "How many FEMA zones the flood overlaps"
      ],
      answer: 0,
      explain: "Spatial Join counts the Buildings that intersect each flood: 319 for the 10-year flood, rising to 413 for the 100-year and 451 for the 500-year. Area comes from Shape_Area, not the join."
    },
    {
      id: "w08-q33",
      from: "lab",
      source: "Lab 7 page: Step 5 note (Why centimeters?)",
      type: "mc",
      prompt: "Why does the Flood Loop iterate over H_CM (153) and divide by 100 in the expression, instead of iterating over H_M (1.53)?",
      choices: [
        "An output name such as flood_1.53 isn't allowed in a geodatabase",
        "Raster Calculator can't read decimal numbers",
        "Centimeters make the flood more accurate than meters",
        "HAND is stored in centimeters"
      ],
      answer: 0,
      explain: "Iterate Field Values puts the value into output names, and a period isn't allowed in a geodatabase name. Whole centimeters keep names legal; the expression divides by 100 to get meters back. Every threshold is rounded to the centimeter.",
      same: "w08-cm"
    },
    {
      id: "w08-q34",
      from: "hand-calc",
      eq: ["h = (gage height − zero-flow level) × 0.3048 m/ft"],
      source: "Hand calculation (new numbers on every test)",
      type: "gen",
      gen: "gage-depth",
      label: "Flood depth h from a gage height"
    },
    {
      id: "w08-q35",
      from: "hand-calc",
      eq: ["HAND = cell elevation − elevation of the river cell it drains to", "A cell floods when HAND ≤ h"],
      source: "Hand calculation (new numbers on every test)",
      type: "gen",
      gen: "hand-cells",
      label: "Which cells flood in HAND"
    },
    {
      id: "w08-q36",
      from: "hand-calc",
      eq: ["Hit rate = overlap ÷ FEMA area", "False-alarm ratio = (HAND area − overlap) ÷ HAND area", "CSI = overlap ÷ (FEMA area + HAND area − overlap)"],
      source: "Hand calculation (new numbers on every test)",
      type: "gen",
      gen: "skill-score",
      label: "Hit rate, false-alarm ratio or CSI from three areas"
    },
    {
      id: "w08-q37",
      from: "hand-calc",
      eq: ["P(at least one in n years) = 1 − (1 − 1/T)ⁿ"],
      source: "Hand calculation (new numbers on every test)",
      type: "gen",
      gen: "return-period",
      label: "Chance of at least one T-year flood in n years"
    },
    {
      id: "w08-q38",
      from: "lab",
      source: "Lab 7 page: Step 3 what-if",
      type: "mc",
      prompt: "In Lab 7 you skip the 30 m river corridor and send every Stream_Cells cell to Flow Distance as \"the river.\" What happens to the 100-year flood?",
      choices: [
        "Nothing changes, because the threshold already picks out the Provo River",
        "It shrinks, because HAND is measured to more distant streams",
        "It grows from about 1.57 km² to about 47.9 km², because every gutter, ditch and canal becomes a river",
        "Flow Distance fails, because it accepts only one stream"
      ],
      answer: 2,
      explain: "The 2,000-cell threshold alone can't tell the Provo River from a street gutter: 74,866 cells pass it. Every one becomes a stream, every nearby cell gets a small HAND, and one flood depth floods them all. The corridor keeps only stream cells within 30 m of the mapped river (3,191 cells)."
    },
    {
      id: "w08-q39",
      from: "lab",
      source: "Lab 7 page: Step 5 what-if",
      type: "mc",
      prompt: "Why does Lab 7 leave Simplify polygons unchecked in Raster to Polygon?",
      choices: [
        "Simplified polygons can't be merged",
        "So each flood's area is exactly its wet cells × 25 m², which makes the areas checkable",
        "Simplify only works on integer rasters",
        "So the flood follows the river centerline"
      ],
      answer: 1,
      explain: "Unsimplified polygons trace the cell edges, so Shape_Area ÷ 25 m² is the wet-cell count exactly. Simplifying smooths the stair-steps and changes the area slightly."
    },
    {
      id: "w08-q40",
      from: "lab",
      source: "Lab 7 page: Step 1 what-if",
      type: "mc",
      prompt: "The gage datum is 4,493.22 ft NAVD 88. Why doesn't it appear in the formula h = (gage height − 3.20) × 0.3048?",
      choices: [
        "It's a typo in the lab",
        "h is the difference between two gage heights, so the datum cancels out",
        "The datum only applies to the 500-year flood",
        "The DEM is already in gage height"
      ],
      answer: 1,
      explain: "Both the flood gage height and the zero-flow level (3.20 ft) are read from the same gage zero. Subtracting one from the other removes the datum. You still report the datum because it ties gage readings to the DEM's elevations."
    },
    {
      id: "w08-q41",
      from: "lab",
      source: "Lab 7 page: Step 1 what-if",
      type: "mc",
      prompt: "Your design flow is 1,968 ft³/s. The rating row at 7.77 ft is 1,964.76 ft³/s and the row at 7.78 ft is 1,972.66 ft³/s. Which gage height and h does the lab's rule give?",
      choices: [
        "7.77 ft, h = 1.393 m",
        "7.78 ft, h = 1.396 m",
        "7.78 ft, h = 2.371 m",
        "7.775 ft, interpolated, h = 1.395 m"
      ],
      answer: 1,
      explain: "The rule is the first row whose discharge is at least Q. 7.77 ft falls just short, so take 7.78 ft: h = (7.78 − 3.20) × 0.3048 = 1.396 m."
    },
    {
      id: "w08-q42",
      from: "lab",
      source: "Lab 7 page: Step 1 what-if",
      type: "mc",
      prompt: "The 10-year flood reads 7.11 ft on the gage. What is h?",
      choices: [
        "1.192 m",
        "2.167 m",
        "3.91 m",
        "0.975 m"
      ],
      answer: 0,
      explain: "h = (7.11 − 3.20) × 0.3048 = 3.91 ft × 0.3048 = 1.192 m. 3.91 is the answer in feet; 2.167 m forgets to subtract the zero-flow level."
    },
    {
      id: "w08-q43",
      from: "lab",
      source: "Lab 7 page: Background what-if",
      type: "mc",
      prompt: "Instead of HAND, you flood every cell below the 100-year water-surface elevation at the gage (a bathtub). What does that flood map look like on the Provo River?",
      choices: [
        "The same as HAND's",
        "It floods only the river near and below the gage; upstream, where the river is higher, it stays dry",
        "It floods the whole valley up to the canyon mouth",
        "It floods nothing, because the gage is in the channel"
      ],
      answer: 1,
      explain: "The Provo falls about 110 m across the study area. One flat elevation drowns low ground below the gage and never reaches the river upstream. HAND's water surface follows the river down the valley."
    },
    {
      id: "w08-q44",
      from: "lab",
      source: "Lab 7 page: Step 6 what-if",
      type: "mc",
      prompt: "FEMA maps a floodplain on land that drains away from the Provo River, toward a canal. What does HAND do there?",
      choices: [
        "Floods it, because it is low",
        "Leaves it dry (or NoData), because HAND can only flood land that drains to the river",
        "Floods it only for the 500-year flood",
        "Gives it a negative HAND"
      ],
      answer: 1,
      explain: "HAND is the height above the stream a cell drains to. Land that drains somewhere else isn't measured against the river at all, so no river depth floods it. That is one place the two maps disagree."
    },
    {
      id: "w08-q45",
      from: "lab",
      source: "Lab 7 page: Step 6 what-if",
      type: "mc",
      prompt: "Where can HAND flood land that FEMA keeps dry?",
      choices: [
        "Nowhere: HAND is always smaller than FEMA",
        "Behind raised banks or levees, when water could drain around them, because HAND doesn't know the bank is there",
        "Only on the gage itself",
        "Only above the canyon mouth"
      ],
      answer: 1,
      explain: "HAND sees only ground height and flow direction. A bank that a hydraulic model treats as holding the water in the channel doesn't stop HAND from flooding low land behind it."
    },
    {
      id: "w08-q46",
      from: "lab",
      source: "Lab 7 page: Step 6 what-if",
      type: "mc",
      prompt: "Going from the 10-year flood (h = 1.19 m) to the 500-year flood (h = 1.73 m), what happens in Lab 7?",
      choices: [
        "The flooded area doubles and the building count triples",
        "The area grows from about 1.29 to 1.71 km² and the buildings reached from 319 to 451",
        "Nothing changes, because HAND is fixed",
        "The area shrinks, because higher floods move faster"
      ],
      answer: 1,
      explain: "A higher threshold floods every cell whose HAND is under it, so area and buildings grow with h: 1.2869, 1.4105, 1.4833, 1.5673 and 1.7135 km², reaching 319, 356, 388, 413 and 451 buildings."
    }
  ]
});

EX.week({
  id: "w10",
  num: 10,
  exam: 2,
  title: "Cut, Fill and Raster Volumes",
  reading: "",
  lab: "Lab 9",
  blurb: "Cut and fill by cell, balance grade, the Cut Fill sign, average end area, raster volumes and why the base surface matters.",
  notes: [
    "**Cut/fill per cell:** ground above the design surface = **cut** (dig out); below = **fill** (build up). Volume = height difference × cell area. Example: ground 2 m above design on a 10 m cell = **200 m³ of cut**.",
    "**Cut Fill tool sign:** **positive VOLUME = material removed (cut); negative = material added (fill)**; unchanged = 0. Getting the sign backwards flips the whole report.",
    { text: "**Balance grade of a level pad = the *mean* ground height** under the pad (not the midpoint of the range, which only matches on a uniform slope). Raise the grade and you get **less cut, more fill**.", sub: [
      "Example: four 10 m cells at 100, 100, 100, 112 m. Mean = 103 m. At 103: cut 9 × 100 = 900 m³, fill 3 × 3 × 100 = 900 m³, balanced. At 105: cut 700, fill 1,500, so net fill 800 m³."
    ] },
    "A grid volume of a pad **leaves out the side slopes** where the pad ties back to the ground, plus swell/shrink, unusable material and DEM error. It's a first estimate.",
    "**Road earthwork by average end area:** V = (A₁ + A₂)/2 × distance between sections. Example: 40 and 60 m² sections, 50 m apart = (40 + 60)/2 × 50 = **2,500 m³**.",
    "**Any raster volume = Σ (height × cell area).** 10 m cell standing 50 m above the base = 50 × 100 = **5,000 m³**. Divide by 1,000³ for km³.",
    "**Project the DEM first.** A DEM in lat/lon has cell size in degrees, so the cell area is wrong.",
    "**Surface Volume (3D Analyst)** does the whole job only when the **base is a flat plane**. For a curved base (Lab 9's interpolated plain), use **Raster Calculator (height) + Zonal Statistics (Sum)**.",
    "**The base surface is the biggest choice.** Three flat bases gave Big Southern Butte 4.51–5.46 km³ (about a fifth of the volume). A flat base is poor because **the plain slopes north**, so one elevation is too high on one side and too low on the other. An interpolated base follows the plain.",
    "**Lab 9:** know the units of each Raster Calculator output, what Zonal Statistics with Sum writes, why the points on the butte are erased before interpolating the base, why a wider outline changes the volume, and what a **spline** base can do that an **IDW** base can't (go beyond the range of the sample points)."
  ],
  questions: [
    {
      id: "w10-q01",
      same: "w10-cell-cut",
      from: "self-check",
      source: "Self-check quiz: Cut or Fill?",
      type: "mc",
      prompt: "A cell's ground is 2 m above the design surface. Cut or fill, and how much for a 10 m cell?",
      choices: ["Fill, 20 m³", "Cut, 200 m³", "Cut, 20 m³", "Fill, 200 m³"],
      answer: 1,
      explain: "Ground above the design must be dug out: cut. Its volume is the height difference times the cell's area, 2 m x 100 m² = 200 m³."
    },
    {
      id: "w10-q02",
      same: "w10-raise",
      from: "self-check",
      source: "Self-check quiz: Cut or Fill?",
      type: "mc",
      prompt: "You raise a level pad's grade by 1 m. What happens?",
      choices: ["Cut and fill both grow", "Less cut and more fill", "More cut and less fill"],
      answer: 1,
      explain: "A higher grade leaves less ground above it to dig and more space below it to build up. The balance grade is where the two curves cross."
    },
    {
      id: "w10-q03",
      same: "w10-balance-mean",
      from: "self-check",
      source: "Self-check quiz: Cut or Fill?",
      type: "mc",
      prompt: "On a grid, at what grade does a level pad's cut equal its fill?",
      choices: [
        "The lowest ground cell",
        "The highest ground cell",
        "Halfway between highest and lowest",
        "The mean ground height under the pad"
      ],
      answer: 3,
      explain: "Cut minus fill is the sum of (ground minus grade) times the cell area, which is zero exactly when the grade is the mean of the ground cells. The midpoint of the range only matches the mean on a perfectly uniform slope."
    },
    {
      id: "w10-q04",
      same: "w10-sign",
      from: "self-check",
      source: "Self-check quiz: Cut or Fill?",
      type: "mc",
      prompt: "In ArcGIS Pro's Cut Fill output, a region has VOLUME = -5,000 m³. What happened there?",
      choices: ["Material was added: fill", "Material was removed: cut", "The surfaces did not change"],
      answer: 0,
      explain: "Cut Fill reports material removed as positive and material added as negative; unchanged cells get zero. Getting the sign backwards flips a whole earthwork report."
    },
    {
      id: "w10-q05",
      same: "w10-leaves-out",
      from: "self-check",
      source: "Self-check quiz: Cut or Fill?",
      type: "mc",
      prompt: "Which does a simple grid volume of a level pad leave out?",
      choices: ["The cell size", "The side slopes at the pad's edges", "The ground elevation", "The pad's grade"],
      answer: 1,
      explain: "A real pad ties back to the ground with cut and fill slopes, which add earthwork. Swell and shrink, unusable material and DEM error are also left out; the grid gives a first estimate."
    },
    {
      id: "w10-q06",
      same: "w10-cell-area",
      from: "self-check",
      source: "Self-check quiz: The Base Is the Answer",
      type: "mc",
      prompt: "A 10 m cell stands 50 m above the base. What is its volume?",
      choices: ["500 m³", "5,000 m³", "50,000 m³", "5 km³"],
      answer: 1,
      explain: "Height times the cell's area: 50 m x 100 m² = 5,000 m³. Sum every cell for the total, and divide by 1,000³ for cubic kilometers."
    },
    {
      id: "w10-q07",
      same: "w10-project",
      from: "self-check",
      source: "Self-check quiz: The Base Is the Answer",
      type: "mc",
      prompt: "You sum height x 100 on a DEM still in latitude and longitude. What goes wrong?",
      choices: ["Nothing; ArcGIS Pro converts the units", "The heights are in degrees", "Its cell area is wrong"],
      answer: 2,
      explain: "A geographic DEM's cell size is in degrees, and its cells are not 10 m squares. Project to a coordinate system in meters first, so the cell area and the heights are in the same unit."
    },
    {
      id: "w10-q08",
      same: "w10-surface-volume",
      from: "self-check",
      source: "Self-check quiz: The Base Is the Answer",
      type: "mc",
      prompt: "When does Surface Volume (3D Analyst) do the whole job?",
      choices: ["When the base is a flat plane", "When the base is an interpolated surface", "Only for lakes"],
      answer: 0,
      explain: "Surface Volume measures above or below one flat plane. A curved base, like Lab 9's interpolated plain, needs Raster Calculator for the height and Zonal Statistics (Sum) for the total."
    },
    {
      id: "w10-q09",
      same: "w10-base-spread",
      from: "self-check",
      source: "Self-check quiz: The Base Is the Answer",
      type: "mc",
      prompt: "Three flat bases gave Big Southern Butte 4.51 to 5.46 km³. What does that spread show?",
      choices: [
        "The DEM is too coarse",
        "The outline was digitized wrong",
        "The base drives the answer",
        "Flat bases cannot give volumes"
      ],
      answer: 2,
      explain: "Same DEM, same outline: only the base changed, and the volume moved by about a fifth. That is why Lab 9 rebuilds the plain by interpolation instead of picking one elevation."
    },
    {
      id: "w10-q10",
      same: "w10-flat-base",
      from: "self-check",
      source: "Self-check quiz: The Base Is the Answer",
      type: "mc",
      prompt: "Why is a flat base a poor choice under Big Southern Butte?",
      choices: [
        "The plain slopes to the north",
        "Flat bases are slower to compute",
        "The butte is not in Utah",
        "Rhyolite is too dense to measure"
      ],
      answer: 0,
      explain: "The plain around the butte is not level, so one elevation sits too high on one side and too low on the other. An interpolated base follows the plain from points sampled all around it."
    },
    {
      id: "w10-q11",
      from: "hand-calc",
      eq: ["Cut = Σ (ground − grade) × cell area, over cells above grade", "Fill = Σ (grade − ground) × cell area, over cells below grade"],
      source: "Hand calculation (written for this guide)",
      type: "mc",
      prompt: "A level pad covers four 10 m cells with ground heights 100, 100, 100 and 112 m. At what grade does cut equal fill?",
      choices: ["100 m", "103 m", "106 m", "112 m"],
      answer: 1,
      explain: "Balance grade = mean ground height = (100 + 100 + 100 + 112)/4 = 103 m. The midpoint of the range (106 m) is the trap. Check: at 103 the cut is 9 × 100 = 900 m³ and the fill is 3 × 3 × 100 = 900 m³."
    },
    {
      id: "w10-q12",
      from: "hand-calc",
      eq: ["Cut = Σ (ground − grade) × cell area, over cells above grade", "Fill = Σ (grade − ground) × cell area, over cells below grade"],
      source: "Hand calculation (written for this guide)",
      type: "mc",
      prompt: "Same pad (ground 100, 100, 100, 112 m on four 10 m cells), designed at a grade of 105 m. What is the earthwork?",
      choices: ["Net cut of 800 m³", "Net fill of 800 m³", "Balanced", "Net fill of 2,200 m³"],
      answer: 1,
      explain: "Cut: (112 − 105) × 100 = 700 m³. Fill: 3 cells × 5 m × 100 = 1,500 m³. Net = 800 m³ more fill than cut, so material must be imported."
    },
    {
      id: "w10-q13",
      from: "hand-calc",
      eq: ["V = L × (A₁ + A₂) ÷ 2"],
      source: "Hand calculation (written for this guide)",
      type: "mc",
      prompt: "Cross-sections 50 m apart have cut areas of 40 m² and 60 m². What is the volume by average end area?",
      choices: ["2,000 m³", "2,500 m³", "5,000 m³", "100,000 m³"],
      answer: 1,
      explain: "V = (A₁ + A₂)/2 × distance = (40 + 60)/2 × 50 = 2,500 m³."
    },
    {
      id: "w10-q14",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Cut and Fill deck, slide \"Two Surfaces\"] On a grading plan, what is fill?",
      choices: [
        "Ground above the design surface, dug out",
        "Ground below the design surface, built up to it",
        "Soil hauled off the site",
        "Any cell where the design surface equals the ground"
      ],
      answer: 1,
      explain: "Fill is where the design sits above the existing ground, so material must be placed to build up to it. Cut is the opposite: ground above the design, dug out."
    },
    {
      id: "w10-q15",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Cut and Fill deck, slide \"The Grid Method\"] The grid method computes Δz = ground − design in every cell. A 10 m cell has Δz = +0.4 m. What does that cell contribute?",
      choices: [
        "4 m³ of fill",
        "0.4 m³ of cut",
        "40 m³ of fill",
        "40 m³ of cut"
      ],
      answer: 3,
      explain: "Cell volume is Δz × cell area. A 10 m cell is 100 m², so 0.4 × 100 = 40 m³. Positive Δz means the ground is above the design: cut.",
      same: "w10-cell-cut"
    },
    {
      id: "w10-q16",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Cut and Fill deck, slide \"Your Turn / Check Your Work\"] In the deck's tiny nine-cell pad (ground 102, 103, 105 / 101, 102, 104 / 100, 101, 103 m on 10 m cells) leveled at 102 m, how much cut and how much fill?",
      choices: [
        "Cut 700 m³, fill 400 m³",
        "Cut 400 m³, fill 700 m³",
        "Cut 700 m³, fill 700 m³",
        "Cut 300 m³, fill 0 m³"
      ],
      answer: 0,
      explain: "Ground minus 102 m gives +1, +3, +2, +1 (sum 7) in the cut cells and −1, −2, −1 (sum 4) in the fill cells; times 100 m² per cell, that is 700 m³ of cut and 400 m³ of fill."
    },
    {
      id: "w10-q17",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Cut and Fill deck, slide \"Check Your Work\"] For that same tiny pad at 102 m (700 m³ cut, 400 m³ fill), what happens to the difference between cut and fill?",
      choices: [
        "300 m³ must be trucked onto the site",
        "Nothing: cut and fill balance at 102 m",
        "300 m³ must be hauled away",
        "It is lost to shrinkage when compacted"
      ],
      answer: 2,
      explain: "700 m³ is dug and only 400 m³ is needed as fill, so 300 m³ is left over and must leave the site."
    },
    {
      id: "w10-q18",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Cut and Fill deck, slide \"Check Your Work / The Balance Grade\"] At what grade do cut and fill balance for the tiny pad (nine cells summing to 921 m)?",
      choices: [
        "102.0 m",
        "103.0 m",
        "102.3 m",
        "105.0 m"
      ],
      answer: 2,
      explain: "For a level pad on a grid, cut and fill balance at the mean ground height under it: 921 ÷ 9 = 102.3 m."
    },
    {
      id: "w10-q19",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Cut and Fill deck, slide \"The Balance Grade\"] You raise a level pad by one meter. What happens?",
      choices: [
        "Less cut, more fill",
        "More cut, less fill",
        "Cut and fill both grow",
        "Nothing changes until the pad reaches the balance grade"
      ],
      answer: 0,
      explain: "Raising the design puts more of it above the ground (more fill) and leaves less ground above it (less cut).",
      same: "w10-raise"
    },
    {
      id: "w10-q20",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Cut and Fill deck, slide \"The Balance Grade\"] The deck's example pad on Provo's east bench balances at what grade, and moves how much each way?",
      choices: [
        "1,511.9 m, 9.5 thousand m³",
        "1,517.7 m, 21.9 thousand m³",
        "1,524.0 m, 39.5 thousand m³",
        "1,517.7 m, 7.5 thousand m³"
      ],
      answer: 1,
      explain: "The Balance Grade slide: 1,517.7 m, about 21.9 thousand m³ of cut and the same of fill."
    },
    {
      id: "w10-q21",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Cut and Fill deck, slide \"The Balance Grade\"] Why do designers try to reach balance?",
      choices: [
        "Cut Fill only runs on balanced designs",
        "Balanced pads need no side slopes",
        "A balanced pad has no DEM error",
        "Hauling soil on or off the site is what costs money"
      ],
      answer: 3,
      explain: "At balance, the soil dug out is exactly what is needed as fill, so nothing is trucked on or off."
    },
    {
      id: "w10-q22",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Cut and Fill deck, slide \"Cut Fill in ArcGIS Pro\"] In the output of ArcGIS Pro's Cut Fill tool, a region has VOLUME = −21,852.5. What does that mean?",
      choices: [
        "21,852.5 m³ of material removed (cut)",
        "An error: volumes cannot be negative",
        "The region is below sea level",
        "21,852.5 m³ of material added (fill)"
      ],
      answer: 3,
      explain: "Cut Fill reports material removed as a positive VOLUME and material added as a negative one. Getting this sign backwards flips the answer: cut becomes fill.",
      same: "w10-sign"
    },
    {
      id: "w10-q23",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Cut and Fill deck, slide \"Cut Fill in ArcGIS Pro\"] The deck's pad is raised 2 m above balance and run through Cut Fill again. What does the tool report?",
      choices: [
        "+21,852.5 and −21,852.5 m³",
        "+9,487 and −39,487 m³",
        "+39,487 and −9,487 m³",
        "+7,500 and −7,500 m³"
      ],
      answer: 1,
      explain: "Raising the pad means less cut (the positive total, 9,487 m³) and more fill (the negative total, −39,487 m³)."
    },
    {
      id: "w10-q24",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Cut and Fill deck, slide \"Roads: Average End Area\"] Two road cross-sections 20 m apart have 30 m² and 50 m² of cut. By average end area, about how much cut lies between them?",
      choices: [
        "400 m³",
        "1,000 m³",
        "800 m³",
        "1,600 m³"
      ],
      answer: 2,
      explain: "V ≈ L × (A₁ + A₂) ÷ 2 = 20 × (30 + 50) ÷ 2 = 800 m³."
    },
    {
      id: "w10-q25",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Cut and Fill deck, slide \"A Grid Volume Is a First Estimate\"] Which volume does the grid method give?",
      choices: [
        "Bank volume: the soil as it lies in place",
        "Loose volume",
        "Compacted volume",
        "Swell volume"
      ],
      answer: 0,
      explain: "The grid measures the ground as it is, in place. Loose and compacted volumes come from factors measured for the soil.",
      same: "w10-bank"
    },
    {
      id: "w10-q26",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Cut and Fill deck, slide \"A Grid Volume Is a First Estimate\"] Which of these is not something the deck says a simple grid volume leaves out?",
      choices: [
        "Side slopes at the edges of the pad",
        "Swell and shrink of the soil",
        "Topsoil and rock that cannot go back as fill",
        "The cell area"
      ],
      answer: 3,
      explain: "The cell area is the heart of the grid method (Δz × cell area). The deck lists side slopes, swell and shrink, unusable material and the DEM's own error as what the estimate leaves out.",
      same: "w10-leaves-out"
    },
    {
      id: "w10-q27",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Volumes with Rasters deck, slide \"Height × Area, Summed\"] On 10 m cells, how much volume does each meter of height above the base add, per cell?",
      choices: [
        "100 m³",
        "10 m³",
        "1,000 m³",
        "1 km³"
      ],
      answer: 0,
      explain: "A 10 m cell is 100 m², so each meter of height in it is 100 m³. Divide the sum by 1,000³ for km³.",
      same: "w10-cell-area"
    },
    {
      id: "w10-q28",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Volumes with Rasters deck, slide \"Units: Project First\"] Why must the DEM be projected before computing a volume?",
      choices: [
        "Raster Calculator cannot read geographic DEMs",
        "Projecting removes the DEM's vertical error",
        "In latitude and longitude the cell size is in degrees, so height × cell area is not in m³",
        "Zonal Statistics only sums projected rasters"
      ],
      answer: 2,
      explain: "Height × cell area gives m³ only when both are in meters. A geographic DEM's cell size is about 0.0000926 degrees, not 10 m. Lab 9 projects to UTM Zone 12N first.",
      same: "w10-project"
    },
    {
      id: "w10-q29",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Volumes with Rasters deck, slide \"In ArcGIS Pro, Two Ways\"] Why does Lab 9 compute the volume with Raster Calculator and Zonal Statistics instead of Surface Volume?",
      choices: [
        "Surface Volume is not available in ArcGIS Pro",
        "Surface Volume only measures above or below a flat plane, and Lab 9's base is an interpolated, curved surface",
        "Surface Volume only works in feet",
        "Zonal Statistics is faster"
      ],
      answer: 1,
      explain: "Surface Volume (3D Analyst) takes one flat plane. Lab 9's base follows the plain, so it needs the cell-by-cell route.",
      same: "w10-surface-volume"
    },
    {
      id: "w10-q30",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Volumes with Rasters deck, slide \"Same DEM, Four Bases\"] Using flat bases at the butte outline's lowest, mean and highest edge cell, the deck's three volumes are:",
      choices: [
        "5.46, 4.98 and 4.51 km³",
        "4.51, 4.98 and 5.46 km³",
        "5.14, 5.14 and 5.14 km³",
        "4.99, 5.14 and 5.46 km³"
      ],
      answer: 0,
      explain: "The lowest base (1,554.8 m) leaves the most mountain above it, 5.46 km³; the mean of the edge (1,572.2 m) gives 4.98; the highest (1,588.9 m) gives 4.51."
    },
    {
      id: "w10-q31",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Volumes with Rasters deck, slide \"Same DEM, Four Bases\"] About how much does the choice of base alone move the butte's volume?",
      choices: [
        "Less than 1 %",
        "About 5 %",
        "It doubles it",
        "About a fifth"
      ],
      answer: 3,
      explain: "The four bases give 4.51 to 5.46 km³, a spread of about a fifth: the base is the biggest choice in the answer.",
      same: "w10-base-spread"
    },
    {
      id: "w10-q32",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Volumes with Rasters deck, slide \"Why a Flat Base Is Wrong Here\"] Why is a flat base wrong for Big Southern Butte?",
      choices: [
        "The butte is not in a projected coordinate system",
        "Flat bases always overestimate volume",
        "The plain is not level: it falls toward the north by tens of meters, so a flat base buries one side and lifts the other",
        "The DEM has no cells below the base"
      ],
      answer: 2,
      explain: "An interpolated base follows the plain using points sampled all around the butte: Week 9's interpolation put to work.",
      same: "w10-flat-base"
    },
    {
      id: "w10-q33",
      from: "reading",
      source: "Learning Suite Reading Quiz 8",
      type: "mc",
      prompt: "[Volumes with Rasters deck, slide \"How You Will Know You Are Right\"] The butte outline covers 28.03 km² and the mean height above the plain is 183.5 m. What check does the deck recommend?",
      choices: [
        "Divide the area by the height; it should equal the cell size",
        "Area × mean height should equal the summed volume, about 5.14 km³",
        "Mean height should equal the tallest cell",
        "Area should equal the number of cells"
      ],
      answer: 1,
      explain: "28.03 km² × 0.1835 km ≈ 5.14 km³, Lab 9's check value of 5.145 km³. If the two disagree, the units are wrong somewhere.",
      same: "w10-sanity"
    },
    {
      id: "w10-q34",
      from: "slides",
      slide: "w10-cut-and-fill#12",
      source: "Week 10 slides: Cut and Fill (Discuss with a Neighbor)",
      type: "mc",
      prompt: "A level pad sits on a grid of ground cells. At what grade do cut and fill balance?",
      figure: {
        src: "img/w10/vo-pad-sweep.png",
        alt: "Cut and fill volumes as the pad grade is raised",
        credit: "Figure: CE 414 Week 10 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "Halfway between the lowest and the highest ground cell under the pad",
        "At the ground height of the cell in the middle of the pad",
        "At the mean ground height of all the cells under the pad",
        "At the lowest ground cell, so that the pad needs no fill at all"
      ],
      answer: 2,
      explain: "Cut minus fill is the sum of (ground − grade) × cell area, which is zero exactly when the grade is the mean of the cells (102.3 m on the tiny pad). The midpoint of the range gives 102.5 m there: close, but not balanced. At the lowest cell everything is cut and must be hauled away.",
      same: "w10-balance-mean"
    },
    {
      id: "w10-q35",
      from: "slides",
      slide: "w10-cut-and-fill#15",
      source: "Week 10 slides: Cut and Fill (What Do You Think?)",
      type: "mc",
      prompt: "The grid method says a pad has 700 m³ of cut. Which volume is that number?",
      figure: {
        src: "img/w10/vo-pad-profile.png",
        alt: "A profile through the pad: ground, design surface, cut and fill",
        credit: "Figure: CE 414 Week 10 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "Bank volume: the soil as it sits in place, before any digging",
        "Loose volume: the soil heaped in the trucks after it is dug out",
        "Compacted volume: the soil once it is placed and rolled as fill",
        "Usable volume: what is left once topsoil and rock are set aside"
      ],
      answer: 0,
      explain: "The grid subtracts two surfaces of the ground in place, so it measures bank volume. Dug soil swells (loose) and compacted fill shrinks; both need factors from the site's geotechnical tests. The grid knows nothing about which soil is topsoil or rock.",
      same: "w10-bank"
    },
    {
      id: "w10-q36",
      from: "slides",
      slide: "w10-raster-volumes#7",
      source: "Week 10 slides: Volumes with Rasters (Discuss with a Neighbor)",
      type: "mc",
      prompt: "You sum height × cell area on a DEM still in latitude and longitude. What is wrong with the answer?",
      figure: {
        src: "img/w10/vo-lab09-project-raster.png",
        alt: "The Project Raster dialog from Lab 9",
        credit: "Figure: CE 414 Week 10 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "Nothing: a 10 m cell is 10 m in any coordinate system you choose",
        "The cell area is in square degrees, so the total is not in m³",
        "The heights turn into degrees too, so the sum is in cubic degrees",
        "Only the label: the volume is right but comes out in km³, not m³"
      ],
      answer: 1,
      explain: "In a geographic coordinate system the cell size is stored in degrees (about 0.0000926 here), so height × cell area is meters × square degrees. The heights stay in meters. Lab 9 Step 1 projects to UTM Zone 12N for this reason.",
      same: "w10-project"
    },
    {
      id: "w10-q37",
      from: "slides",
      slide: "w10-raster-volumes#13",
      source: "Week 10 slides: Volumes with Rasters (What Do You Think?)",
      type: "mc",
      prompt: "Why does Lab 9 build the butte's base by interpolation instead of using one flat elevation?",
      figure: {
        src: "img/w10/vo-butte-plain-tilt.png",
        alt: "The plain around Big Southern Butte, tilting to the north",
        credit: "Figure: CE 414 Week 10 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "Surface Volume needs an interpolated surface as its reference plane",
        "Interpolation adds back the buried lava that laps against the dome",
        "The plain tilts, so no single flat elevation fits both ends of it",
        "Zonal Statistics cannot sum heights above a flat, single-value base"
      ],
      answer: 2,
      explain: "The plain at the outline's edge falls about 5 m per km to the north, 34 m end to end, so a flat base buries the low side and lifts the high side. Surface Volume takes only a flat plane. The buried part of the dome is what no surface from the DEM can see.",
      same: "w10-flat-base"
    },
    {
      id: "w10-q38",
      from: "slides",
      slide: "w10-raster-volumes#18",
      source: "Week 10 slides: Volumes with Rasters (Key Concept)",
      type: "mc",
      prompt: "Your outline's area times its mean height is far from your summed volume. What does that tell you?",
      figure: {
        src: "img/w10/vo-lab09-rc-volume.png",
        alt: "The Raster Calculator expression for cell volume in Lab 9",
        credit: "Figure: CE 414 Week 10 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "Your random seed was not 1, so your points differ from the lab page",
        "The base is curved, so area times mean height is only a rough guess",
        "The outline is too narrow, so the buried part of the dome is missing",
        "The units are wrong somewhere: a cell area or the km³ conversion"
      ],
      answer: 3,
      explain: "Sum of (height × cell area) is exactly area × mean height, whatever the base, so if they disagree the units are off. A different seed changes the volume and the mean together; the identity holds for a curved base too; a narrow outline changes the answer, not the check.",
      same: "w10-sanity"
    },
    {
      id: "w10-q39",
      from: "lab",
      source: "Lab 9 page: Step 4 warning",
      type: "mc",
      prompt: "Erase Features lists Butte_Boundary twice: the map layer, and Butte_Boundary:1 under Model Variables. Which should you pick, and why?",
      choices: [
        "Butte_Boundary:1 from Model Variables, so the model uses its own parameter and a wide-outline run changes every tool at once",
        "The map layer, because Model Variables are deleted after each run",
        "Either: they are the same data, so the model behaves the same",
        "The map layer, so the tool dialog asks for the outline twice"
      ],
      answer: 0,
      explain: "Picking the map layer adds a second Butte_Boundary oval to the model; the dialog then asks for the outline twice, and a Step 9 run with the wide outline would use both. The same goes for the masks in Steps 6 and 8."
    },
    {
      id: "w10-q40",
      from: "lab",
      source: "Lab 9 page: Step 4 check",
      type: "mc",
      prompt: "After Erase, a few of your plain points read above 1,600 m. What happened?",
      choices: [
        "The erase used the wrong polygon, so points on the butte were kept",
        "The plain really does rise above 1,600 m in the north",
        "The random seed was changed",
        "Extract Values to Points read the wrong DEM"
      ],
      answer: 0,
      explain: "The check is 560 points from 1,531.2 to 1,597.0 m. Points above 1,600 m are on the butte's flank: they would lift the base under the mountain and shrink its volume."
    },
    {
      id: "w10-q41",
      from: "lab",
      source: "Lab 9 page: Background (the points on the plain)",
      type: "mc",
      prompt: "Why does the Lab 9 model erase the random points that fall inside the butte outline?",
      choices: [
        "They sample the butte, not the plain, and the base must be rebuilt from the plain alone",
        "There are too many points for IDW to handle",
        "Points inside the outline have NoData elevations",
        "Erase speeds up Zonal Statistics"
      ],
      answer: 0,
      explain: "The base is the plain as it would run under the butte. Points on the butte would pull the base up into the mountain. The rest sample a ring of plain 1,500 m wide around the outline."
    },
    {
      id: "w10-q42",
      from: "lab",
      source: "Lab 9 page: Step 1 check",
      type: "mc",
      prompt: "After Project Raster with bilinear resampling, DEM_UTM's summit cell is about 0.3 m lower than in the original. Why?",
      choices: [
        "Bilinear resampling averages neighboring cells, which shaves the peak",
        "UTM Zone 12N measures heights from a different datum",
        "The 10 m cells can't hold decimals",
        "Projecting always lowers every cell by 0.3 m"
      ],
      answer: 0,
      explain: "Bilinear interpolation gives each new cell a distance-weighted average of the four nearest old cells, so a single highest cell is averaged with lower ones. The thin NoData wedges at the edges are the tilted lat-long rectangle in UTM."
    },
    {
      id: "w10-q43",
      from: "lab",
      source: "Lab 9 page: Step 7 check",
      type: "mc",
      prompt: "Height_Above_Plain has 53 cells at the edge that are a fraction of a meter below the plain. What do they do to the volume?",
      choices: [
        "They subtract a negligible amount",
        "They make the whole volume negative",
        "They are ignored by Zonal Statistics",
        "They double-count the apron"
      ],
      answer: 0,
      explain: "Negative heights give negative cell volumes, which subtract from the sum. A fraction of a meter on 53 cells is tiny next to 5.145 km³."
    },
    {
      id: "w10-q44",
      from: "lab",
      source: "Lab 9 page: Step 0 note",
      type: "mc",
      prompt: "Why does Lab 9 fix the random seed for Create Random Points?",
      choices: [
        "The same seed draws the same points every run, so your volume can be checked against the page",
        "A fixed seed makes the points evenly spaced",
        "Without a seed the tool picks points only on the butte",
        "The seed sets the number of points"
      ],
      answer: 0,
      explain: "Another seed gives other points and a slightly different volume. The choices that matter more (the outline, the interpolator) are what Step 9 tests."
    },
    {
      id: "w10-q45",
      from: "lab",
      source: "Lab 9 page: Step 8 (Zonal Statistics)",
      type: "mc",
      prompt: "Lab 9 runs Zonal Statistics on Volume_Cell with the butte outline as the zone and Statistics type Sum. What does the output raster hold?",
      choices: [
        "Every cell inside the outline holds the same number: the sum of all the cell volumes",
        "Each cell's own volume, unchanged",
        "The mean height above the plain in each cell",
        "One cell at the summit with the total"
      ],
      answer: 0,
      explain: "Zonal Statistics writes the zone's statistic into every cell of the zone. Read it in the layer's Properties. Statistics type opens at Mean; leaving it there gives the mean cell volume, not the total."
    },
    {
      id: "w10-q46",
      from: "lab",
      source: "Lab 9 page: Step 9 (wider outline)",
      type: "mc",
      prompt: "You widen the butte outline and rerun the model. Why does the volume change?",
      choices: [
        "The wider outline counts more of the butte's apron as butte, and moves the sampling ring outward with it",
        "A wider outline changes the DEM's cell size",
        "Buffer adds new elevations to the DEM",
        "It doesn't change; the volume depends only on the summit"
      ],
      answer: 0,
      explain: "Where the butte ends is a choice. A wider outline includes more of the gently sloping apron and samples the plain farther out, so both the cells counted and the base under them change."
    },
    {
      id: "w10-q47",
      from: "lab",
      source: "Lab 9 page: Step 9 (spline base)",
      type: "mc",
      prompt: "In Step 9 you swap IDW for Spline to rebuild the plain. What can the spline base do that the IDW base cannot?",
      choices: [
        "Go above or below its sample points (overshoot), so some cells can end up below the base",
        "Pass exactly through every sample point",
        "Use the butte's own elevations",
        "Ignore the Cell Size environment"
      ],
      answer: 0,
      explain: "IDW never goes above its highest point or below its lowest, so the rebuilt plain stays within 1,531 to 1,597 m. A spline is smooth and can overshoot, which shows up as cells below zero in Height_Above_Plain."
    },
    {
      id: "w10-q48",
      from: "lab",
      source: "Lab 9 page: Step 8 warning",
      type: "mc",
      prompt: "Why must you record Lab 9's check values from a run inside ModelBuilder before any run from the tool dialog?",
      choices: [
        "A dialog run deletes everything that isn't a parameter, including DEM_UTM",
        "Dialog runs use a different random seed",
        "Dialog runs round every value to whole meters",
        "ModelBuilder runs are faster"
      ],
      answer: 0,
      explain: "In the lab's build, a dialog run left only its three outputs and Random_Points. The model makes DEM_UTM again at the start of every run, so the Snap Raster setting still works.",
      same: "dialog-deletes"
    },
    {
      id: "w10-q49",
      from: "hand-calc",
      eq: ["Cut = Σ (ground − grade) × cell area, over cells above grade", "Fill = Σ (grade − ground) × cell area, over cells below grade"],
      source: "Hand calculation (new numbers on every test)",
      type: "gen",
      gen: "cut-fill",
      label: "Cut and fill on a nine-cell pad"
    },
    {
      id: "w10-q50",
      from: "hand-calc",
      eq: ["Cut = Σ (ground − grade) × cell area, over cells above grade", "Fill = Σ (grade − ground) × cell area, over cells below grade"],
      source: "Hand calculation (new numbers on every test)",
      type: "gen",
      gen: "balance-grade",
      label: "Balance grade of a level pad"
    },
    {
      id: "w10-q51",
      from: "hand-calc",
      eq: ["V = L × (A₁ + A₂) ÷ 2"],
      source: "Hand calculation (new numbers on every test)",
      type: "gen",
      gen: "end-area",
      label: "Average end area"
    },
    {
      id: "w10-q52",
      from: "hand-calc",
      eq: ["Volume = Σ (height × cell area)"],
      source: "Hand calculation (new numbers on every test)",
      type: "gen",
      gen: "raster-volume",
      label: "Raster volume by hand"
    },
    {
      id: "w10-q53",
      from: "lab",
      source: "Lab 9 page: Step 1 what-if",
      type: "mc",
      prompt: "You skip Project Raster and run the model on the DEM in latitude and longitude, still multiplying height by 10 × 10. What's wrong?",
      choices: [
        "Nothing, the cells are about 10 m anyway",
        "The cell size is in degrees, so ×10 × 10 isn't the cell's area and the volume is meaningless",
        "Only the summit is wrong",
        "IDW won't accept degrees"
      ],
      answer: 1,
      explain: "A volume needs the cell size and the heights in the same unit. Projecting to UTM 12N at 10 m makes each cell 100 m², so each meter of height is 100 m³."
    },
    {
      id: "w10-q54",
      from: "lab",
      source: "Lab 9 page: Step 4 what-if",
      type: "mc",
      prompt: "Erase uses the wrong polygon, and points on the butte (RASTERVALU above 1,600 m) stay in Plain_Points. What happens to the volume?",
      choices: [
        "It goes up, because more points are used",
        "It goes down, because the rebuilt plain is pulled up under the butte",
        "Nothing; IDW ignores high points",
        "The model fails"
      ],
      answer: 1,
      explain: "Points on the dome sample the butte, not the plain. Interpolated into the base, they lift it, so the height above it, and the volume, shrink. The check is 560 points, all 1,531.2 to 1,597.0 m."
    },
    {
      id: "w10-q55",
      from: "lab",
      source: "Lab 9 page: Step 5 what-if",
      type: "mc",
      prompt: "IDW runs without the Cell Size environment. What does the lab warn?",
      choices: [
        "It uses 10 m anyway",
        "IDW picks a cell size from the extent of the points, much coarser than the DEM's",
        "IDW refuses to run",
        "IDW switches to Spline"
      ],
      answer: 1,
      explain: "Set Cell Size 10 and Snap Raster DEM_UTM so the plain's cells match the DEM's one to one before they are subtracted."
    },
    {
      id: "w10-q56",
      from: "lab",
      source: "Lab 9 page: Step 8 what-if",
      type: "mc",
      prompt: "Zonal Statistics opens with Statistics Type Mean. You leave it. What does Butte_Volume hold?",
      choices: [
        "The total volume",
        "The average volume of one cell, a tiny number, not the butte's volume",
        "The tallest cell",
        "The outline's area"
      ],
      answer: 1,
      explain: "You need Sum: each cell holds its own volume in km³, and adding them up gives the butte's volume. Mean gives one cell's share."
    },
    {
      id: "w10-q57",
      from: "lab",
      source: "Lab 9 page: Step 7 what-if",
      type: "mc",
      prompt: "You write Volume_Cell as \"%Height_Above_Plain%\" * 10 * 10 and forget the / (1000 ** 3). What unit is the sum?",
      choices: [
        "Cubic kilometers",
        "Cubic meters: about 5.145 × 10⁹",
        "Square meters",
        "Meters"
      ],
      answer: 1,
      explain: "Height (m) × 10 m × 10 m is m³. Dividing by 1,000³ converts to km³."
    },
    {
      id: "w10-q58",
      from: "lab",
      source: "Lab 9 page: Step 8 what-if",
      type: "mc",
      prompt: "Sanity check: the outline is 28.03 km² and the mean height above the plain is 183.5 m. About what volume?",
      choices: [
        "0.51 km³",
        "5.14 km³",
        "51.4 km³",
        "514 km³"
      ],
      answer: 1,
      explain: "28.03 km² × 0.1835 km = 5.14 km³, which matches the model's 5.145 km³."
    },
    {
      id: "w10-q59",
      from: "lab",
      source: "Lab 9 page: Step 9 what-if",
      type: "mc",
      prompt: "Lava flows of the plain lap against the butte's lower slopes. What does that do to the model's volume?",
      choices: [
        "Nothing",
        "The part of the dome buried below the plain surface is invisible, so the volume underestimates the whole dome",
        "It overestimates the dome",
        "It makes IDW fail"
      ],
      answer: 1,
      explain: "The model measures volume above an interpolated surface. Anything below that surface, like a buried base, can't be seen in an elevation model. Subsurface data (drilling, geophysics) would be needed."
    },
    {
      id: "w10-q60",
      from: "lab",
      source: "Lab 9 page: Step 2 what-if",
      type: "mc",
      prompt: "You change the sampling ring Buffer from 1,500 m to 500 m. What happens to the plain points?",
      choices: [
        "Nothing changes",
        "Fewer points land on the plain (more fall inside the outline and get erased), and they sample only the plain right next to the butte",
        "More points land on the plain",
        "The volume can't be computed"
      ],
      answer: 1,
      explain: "The random points are spread over the butte plus the ring. A narrower ring makes the ring a smaller share of that area, so fewer points survive the erase, all close to the butte's apron."
    }
  ]
});

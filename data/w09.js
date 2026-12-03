EX.week({
  id: "w09",
  num: 9,
  exam: 2,
  title: "Interpolation, Kriging and Error",
  reading: "Bolstad Ch. 12",
  lab: "Lab 8",
  blurb: "Sampling designs, Thiessen, IDW, exact versus inexact methods, semivariograms and kriging, error rasters and RMSE.",
  notes: [
    "**Why interpolate:** measuring everywhere costs too much or is impossible. Interpolation fills gaps *inside* the sampled region; outside it is **extrapolation** and every method gets worse. (Reading: spatial *interpolation* vs. spatial *prediction*.)",
    "**Sampling designs:** systematic (easy, but can line up with a pattern), random (avoids that bias, ignores variation), cluster (saves travel, less representative), **adaptive** (more points where the variable changes most; needs a coarse first pass).",
    "**Thiessen** = each cell takes the nearest sample's value: flat inside each polygon, jumps at every boundary. Good for discrete variables, wrong for continuous ones.",
    { text: "**IDW:** weight = 1 / distance^exponent. A larger exponent puts more weight on the nearest points and pushes toward the nearest-sample answer. More neighbors smooths but doesn't remove bull's-eye rings. IDW **stays inside the range of the samples** (can't exceed the highest sample).", sub: [
      "Hand example: samples 10 at distance 2 and 30 at distance 4. Exponent 1 gives (10/2 + 30/4) ÷ (1/2 + 1/4) = **16.7**. Exponent 2 gives (10/4 + 30/16) ÷ (1/4 + 1/16) = **14.0**. A higher exponent moves the estimate toward the nearer sample."
    ] },
    "**Exact vs. not exact:** an exact method returns the measured values at the sample points. Thiessen and IDW are exact. A **second-order trend surface** is a regression polynomial, so it passes *near* the points and is not exact (it missed by 163 m on average in class). Kriging is exact only when the nugget is zero. A **spline** is smooth but can overshoot beyond the sample range.",
    { text: "**Kriging:** weights come from the **data's spatial structure** (the fitted semivariogram), not an exponent you chose.", sub: [
      "**Nugget** = semivariance at ~zero distance; **sill** = where it levels off; **range** = distance beyond which points are no longer related.",
      "A nugget nearly as big as the sill means near neighbors are barely related, so the surface smooths toward the mean and stops returning the measured values. A fit with a range near zero gives a flat surface (every cell = the mean).",
      "A semivariogram that never levels off signals a **trend**; remove it before kriging.",
      "One dot on a semivariogram = the average semivariance of all point pairs at about that separation. Spherical, exponential and Gaussian models differ at short distances.",
      "Kriging can only **average the samples it has**. A ridge no sample hit won't appear; more measurements, not a better model, bring it back."
    ] },
    "**Error raster = truth − surface.** A **+40** cell means the surface came out **40 m too low**. Fix the order and keep it.",
    { text: "**RMSE:** error → square → mean → square root. Squaring stops positive and negative errors from cancelling (a sum of errors is a poor accuracy measure). In ArcGIS Pro: Raster Calculator (error), Raster Calculator (square), Zonal Statistics as Table (**Mean**), Calculate Field `math.sqrt(!MEAN!)`. Taking the mean *before* squaring lets errors cancel.", sub: [
      "Hand example: errors +3, −4, 0, +5 give squares 9, 16, 0, 25, mean 12.5, **RMSE = 3.54** (the mean error is a misleading 1.0)."
    ] },
    "**Which surface to trust:** hold some points back and compare (hold-out). Smoothness isn't evidence of correctness. In class an image-generated mountain range had RMSE 367 m, close to the 372 m of putting the average in every cell, while fitted kriging got 73 m. **Realistic is not accurate.**",
    "**Where the error lives:** where the ground changes faster than the samples are spaced (the mountain front), not on flat ground.",
    { text: "**Lab 8 gotchas:**", sub: [
      "Create Thiessen Polygons with **Output Fields = All fields** (not \"Only feature ID\").",
      "Polygon to Raster's **Value field** must be the sampled elevation (RASTERVALU), not the default OBJECTID, which gives a staircase of ID numbers with no error message.",
      "Zonal Statistics as Table uses **Mean**.",
      "A short COUNT means some zones lost cells.",
      "Empty kriging boxes mean the fit failed.",
      "Know what the elevation service sent in Step 1."
    ] }
  ],
  questions: [
    {
      id: "w09-q01",
      from: "self-check",
      source: "Self-check quiz: Points Into Surfaces",
      type: "mc",
      prompt: "Why do we interpolate from samples instead of measuring everywhere?",
      choices: [
        "Measuring everywhere costs too much time or money, or is impossible",
        "Interpolated values are more accurate than measured ones",
        "GIS software cannot store a value in every cell"
      ],
      answer: 0,
      explain: "A measurement beats an estimate wherever you have one. We interpolate because we cannot measure every location: it takes too long, costs too much, or is physically or legally impossible, like digging up a whole gold field to assay it. Interpolation fills the gaps inside the sampled region; outside it, it is extrapolation and every method gets worse."
    },
    {
      id: "w09-q02",
      from: "self-check",
      source: "Self-check quiz: Points Into Surfaces",
      type: "mc",
      prompt: "After a first scattered pass over a gold field, you put most of your remaining samples on and around the richest spots. Which design is that?",
      choices: [
        "Systematic: a regular grid of points",
        "Random: points placed by chance",
        "Cluster: groups of points around a few centers",
        "Adaptive: more points where the variable varies most"
      ],
      answer: 3,
      detail: "The four designs from class: systematic, random, cluster, adaptive.",
      explain: "Adaptive sampling puts more points where the variable changes fastest, which is where interpolation errors are largest, and few in large uniform areas. Its catch is that it needs some prior idea of where that is, so in practice it is a coarse pass followed by infill. Systematic is easy but can line up with a pattern in the landscape, random avoids that bias but ignores variation, and cluster saves travel at the cost of less representative samples."
    },
    {
      id: "w09-q03",
      from: "self-check",
      source: "Self-check quiz: Points Into Surfaces",
      type: "mc",
      prompt: "A Thiessen surface is flat inside each polygon and jumps at every boundary. Why?",
      choices: [
        "Each cell takes the mean of all of the samples",
        "Each cell blends nearby samples by inverse distance",
        "One polynomial is fit through all of the samples at once",
        "Each cell takes the value of the nearest sample point"
      ],
      answer: 3,
      explain: "Thiessen is the zero-weighting case: the nearest point takes all of the weight and every other point takes none, so the estimate cannot change until you cross into another point's polygon. That suits a discrete variable such as soil type, and misrepresents a continuous one such as elevation or temperature."
    },
    {
      id: "w09-q04",
      from: "self-check",
      source: "Self-check quiz: Points Into Surfaces",
      type: "mc",
      prompt: "You raise the IDW exponent from 1 to 3 and change nothing else",
      choices: [
        "All sample points move toward equal weight",
        "More sample points are pulled into each estimate",
        "Closer sample points take more of the weight"
      ],
      answer: 2,
      explain: "The weights are one over distance raised to that exponent, so a larger exponent concentrates weight on the nearest points and pushes the surface toward the nearest-sample answer. The number of neighbors is a separate knob: using more of them smooths the surface but does not remove the bull's-eye rings around isolated points, because the exponent, not the neighbor count, is what concentrates the weight."
    },
    {
      id: "w09-q05",
      same: "w09-thiessen-defaults",
      from: "self-check",
      source: "Self-check quiz: Points Into Surfaces",
      type: "mc",
      prompt: "You run Create Thiessen Polygons, then Polygon to Raster, and leave its Value field at OBJECTID. What does the surface show?",
      choices: [
        "Elevations, because each polygon carries its point's value",
        "The polygons' ID numbers, not elevations",
        "Nothing; the tool fails without an elevation field"
      ],
      answer: 1,
      detail: "Polygon to Raster fills in the Value field by itself, and nothing reports an error.",
      explain: "Polygon to Raster writes whatever field you name into the cells. OBJECTID is just the row number of each polygon, so the result is a staircase of 1, 2, 3 … with no elevations in it, and it runs without complaint. Choose the field that holds the sampled value (RASTERVALU in Lab 8), and make sure Create Thiessen Polygons kept it: its Output Fields must be All fields, not Only feature ID."
    },
    {
      id: "w09-q06",
      from: "self-check",
      source: "Self-check quiz: Points Into Surfaces",
      type: "mc",
      prompt: "Which of these could NOT return your measured values unchanged?",
      choices: ["Thiessen nearest-point polygons", "Inverse distance weighting (IDW)", "A second-order trend surface"],
      answer: 2,
      detail: "You interpolate, then sample the output raster at the locations of the input points.",
      explain: "That test is what makes a method exact: interpolate, sample the output at your input locations, and see whether the values come back unchanged. Thiessen and IDW pass it, because at a sample location the nearest point is that sample itself. A trend surface is one polynomial fit through all of the points by regression, so it passes near them rather than through them: in the six-methods test Thursday shows, a second-order trend missed the samples by 163 m on average."
    },
    {
      id: "w09-q07",
      same: "w09-holdout",
      from: "self-check",
      source: "Self-check quiz: Points Into Surfaces",
      type: "mc",
      prompt: "You have no true surface to compare against. How do you judge the interpolation?",
      choices: [
        "Hold points back and compare them to the surface",
        "Pick the surface that looks the smoothest overall",
        "Pick the method that used the most sample points"
      ],
      answer: 0,
      detail: "The Terrain Scenario slide had the true DEM beside the samples. A real project never does.",
      explain: "Withheld points are the honest check once the truth panel is gone: the difference between the measured and the interpolated value at those locations is something you can actually compute. Smoothness is a property of the method rather than evidence that it is right — a spline gives the smoothest-looking result in this deck and can still overshoot well past the range of the measured values between widely spaced points."
    },
    {
      id: "w09-q08",
      from: "self-check",
      source: "Self-check quiz: How Wrong Is the Surface?",
      type: "mc",
      prompt: "Kriging is described as similar to IDW. Where does it differ?",
      choices: [
        "It uses only the nearest sample point",
        "The data's spatial structure sets the weights",
        "It requires the samples to lie on a regular grid"
      ],
      answer: 1,
      explain: "IDW's weights come from an exponent you choose before you look at the data. Kriging first models how quickly the variable stops being similar as distance grows — that is what the fitted semivariogram model records — and then uses the minimum variance method to set the weights, so the data decide how far influence reaches."
    },
    {
      id: "w09-q09",
      from: "self-check",
      source: "Self-check quiz: How Wrong Is the Surface?",
      type: "mc",
      prompt: "A fitted semivariogram is almost all nugget: the nugget is nearly as large as the sill. What will the kriged surface do?",
      choices: [
        "Pass exactly through every sample point",
        "Treat nearby points as barely related, and smooth toward the mean",
        "Turn into the Thiessen surface"
      ],
      answer: 1,
      explain: "The nugget is the semivariance at almost zero distance. If it is nearly the whole sill, the model says even close neighbors are almost unrelated, so kriging gives no point much extra weight and the surface flattens toward the average. It also stops returning the measured values: kriging is exact only when the nugget is zero. The six-methods test in today's deck showed this happening when the variogram was fitted automatically: the dots rose and then fell, the fit settled on a flat line with a range of almost zero, and every cell got the mean."
    },
    {
      id: "w09-q10",
      from: "self-check",
      source: "Self-check quiz: How Wrong Is the Surface?",
      type: "mc",
      prompt: "Your error raster is the true DEM minus the surface. A cell reads +40. What happened there?",
      choices: [
        "The surface came out 40 m too low",
        "The surface came out 40 m too high",
        "The true DEM is 40 m in error",
        "Forty sample points fell in that cell"
      ],
      answer: 0,
      explain: "Truth minus surface is positive when the truth is bigger, so the surface fell short of the ground by 40 m. Subtract the other way and every sign, and every color on the map, flips, which is why the order is fixed once and kept."
    },
    {
      id: "w09-q11",
      same: "w09-square",
      from: "self-check",
      source: "Self-check quiz: How Wrong Is the Surface?",
      type: "mc",
      prompt: "Why are the errors squared before they are averaged in an RMSE?",
      choices: [
        "To turn meters into square meters",
        "So cells with no data drop out",
        "So positive and negative errors cannot cancel out",
        "Zonal Statistics cannot average negatives"
      ],
      answer: 2,
      explain: "A surface 40 m too low in one cell and 40 m too high in the next averages to zero error, which says it is perfect. Squaring gets rid of the minus signs, so every miss adds to the total; the square root at the end puts the answer back in meters."
    },
    {
      id: "w09-q12",
      from: "self-check",
      source: "Self-check quiz: How Wrong Is the Surface?",
      type: "mc",
      prompt: "ArcGIS Pro has no single RMSE tool. In what order do you chain the steps?",
      choices: [
        "Subtract, take the mean, square it, then take the square root",
        "Subtract, square each cell, take the mean, then take the square root",
        "Subtract, take the square root of each cell, then take the mean"
      ],
      answer: 1,
      explain: "Read the formula from the inside out: the error (Raster Calculator, truth minus surface), its square (Raster Calculator again), the mean over the study area (Zonal Statistics as Table, statistic Mean), and the square root (Calculate Field, math.sqrt(!MEAN!)). Taking the mean before squaring lets highs and lows cancel; the root of each cell just gives back the size of each error."
    },
    {
      id: "w09-q13",
      from: "self-check",
      source: "Self-check quiz: How Wrong Is the Surface?",
      type: "mc",
      prompt: "Kriging rebuilt Mount Timpanogos better than Tuesday's methods, yet its surface still lacks the mountain's real ridges and gullies. Why?",
      choices: [
        "Its spherical semivariogram was the wrong shape for a mountain",
        "The 150 sample elevations were measured with too much error",
        "Between samples it can only average the points it was given"
      ],
      answer: 2,
      explain: "No interpolator can fabricate data. Every kriged cell is a weighted average of nearby samples, so a ridge or gully that no sample fell on cannot show up in the surface. A better model will not bring that detail back; more measurements will."
    },
    {
      id: "w09-q14",
      from: "self-check",
      source: "Self-check quiz: How Wrong Is the Surface?",
      type: "mc",
      prompt: "On a baseline error map, where does most of the error live?",
      choices: [
        "On the flat valley floor, far from the mountain",
        "Where the ground changes faster than the samples are spaced",
        "Spread evenly over the whole map"
      ],
      answer: 1,
      detail: "Think about the Y Mountain error maps: a flat valley floor and a steep mountain front.",
      explain: "On flat ground any nearby sample is close to the truth, so every method is within a few meters there. The error piles up on the mountain front, where the elevation changes a lot between samples. That is also where Lab 8 asks you to find your best method's worst cell."
    },
    {
      id: "w09-q15",
      from: "self-check",
      source: "Self-check quiz: How Wrong Is the Surface?",
      type: "mc",
      prompt: "An image model filled in the same 150 samples with a believable mountain range. At the 60 hold-out points its RMSE was 367 m; fitted kriging's was 73 m. What does that show?",
      choices: [
        "Realistic is not accurate: only measurements place the real ridges",
        "The 60 hold-out points must have been measured in error",
        "A hold-out test is unfair to a surface an AI generates"
      ],
      answer: 0,
      explain: "The model drew ridges and canyons that look like real terrain, but not this mountain's, and it scored no better than putting the samples' average in every cell (372 m). Hold-out points are how you tell a believable surface from an accurate one, and they will judge the next interpolator too, whether it is fitted or trained."
    },
    {
      id: "w09-q16",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "Estimating the number of freeway accidents at a mile marker from time of day and day of week is an example of:",
      choices: ["Spatial interpolation", "Spatial prediction"],
      answer: 1,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q17",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "Estimating the depth of snowpack at a location from the depth of snowpack at surrounding locations is an example of:",
      choices: ["Spatial interpolation", "Spatial prediction"],
      answer: 0,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q18",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "Estimating water temperature at each 1 m grid cell of a patch of ocean from solar radiation and the El Nino cycle is an example of:",
      choices: ["Spatial interpolation", "Spatial prediction"],
      answer: 1,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q19",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "Estimating the number of artifacts at a location from a model correlating elevation and water proximity with artifacts found elsewhere is an example of:",
      choices: ["Spatial interpolation", "Spatial prediction"],
      answer: 1,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q20",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "Estimating the air temperature in Provo from measurements in Orem, Lehi, and Los Angeles is an example of:",
      choices: ["Spatial interpolation", "Spatial prediction"],
      answer: 0,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q21",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "Which sampling pattern spends its early samples most efficiently, reaching the point of diminishing returns soonest?",
      choices: ["Systematic", "Random", "Cluster", "Adaptive"],
      answer: 3,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q22",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "A farmer measures soil nutrients at both ends and the midpoint of each of his 187 straight rows of corn. Which sampling method is this?",
      choices: ["Systematic", "Random", "Adaptive", "Cluster"],
      answer: 0,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q23",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "An archeologist uses a map and a dartboard to select fourteen locations in Yellowstone to search for artifacts. Which sampling method is this?",
      choices: ["Systematic", "Random", "Adaptive", "Cluster"],
      answer: 1,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q24",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "An engineer finds three radioactive hotspots in a vacant lot with a Geiger meter, then takes soil samples at those locations. Which sampling method is this?",
      choices: ["Systematic", "Random", "Adaptive", "Cluster"],
      answer: 2,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q25",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "A forest biologist randomly selects 4 locations in a 300 acre stand and examines 12 trees at each for pine beetle damage. Which sampling method is this?",
      choices: ["Systematic", "Random", "Adaptive", "Cluster"],
      answer: 3,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q26",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "tf",
      prompt: "Although every interpolation method has pros and cons, kriging is always the most accurate for all applications.",
      answer: false,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q27",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "You leave out each of 20 points in turn and compare the interpolated value with the measured one. Is the SUM of the 20 interpolation errors an appropriate measure of accuracy?",
      choices: [
        "Yes. The sum of the errors will be high for poor methods and lower for better methods.",
        "No. A poor method can have a lower total sum of errors than a better one."
      ],
      answer: 1,
      explain: "Positive and negative errors cancel, which is why RMSE squares them first."
    },
    {
      id: "w09-q28",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "What is the difference between an \"exact interpolator\" and an \"inexact interpolator\"?",
      choices: [
        "An exact interpolator requires exactly one input data point whereas an inexact one requires multiple.",
        "An exact interpolator uses the full data set (global) whereas an inexact one uses a local moving window.",
        "Exact is just GIS-speak for a more accurate method, inexact for a less accurate one.",
        "An exact interpolator exactly reproduces input values at their locations whereas an inexact interpolator may generate different values there."
      ],
      answer: 3,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q29",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "IDW is an exact interpolator. Does changing the power term n (to any positive value) make IDW less exact?",
      choices: ["Yes", "No"],
      answer: 1,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q30",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "With IDW, a power term n = 0 makes it behave like which method?",
      choices: ["Take the average of several nearest neighbors.", "Thiessen polygons", "Kriging", "Trend surface"],
      answer: 0,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q31",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "With IDW, using only k = 1 point makes it behave like which method?",
      choices: ["Take the average of several nearest neighbors.", "Thiessen polygons", "Kriging", "Trend surface"],
      answer: 1,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q32",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "With IDW, a very large power term n makes it behave like which method?",
      choices: ["Take the average of several nearest neighbors.", "Thiessen polygons", "Kriging", "Trend surface"],
      answer: 1,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q33",
      from: "reading",
      source: "Learning Suite Reading Quiz 7",
      type: "mc",
      prompt: "Which is NOT an argument stated in the book or in class for why we use spatial prediction or interpolation?",
      choices: [
        "It is physically impossible to measure some variables at every location.",
        "There is not enough time to measure some variables at every location.",
        "There may be legal constraints on measuring a variable at certain locations.",
        "In most cases, interpolation yields more accurate values at a location than on-site measurements.",
        "It may be cost-prohibitive to measure at a large number of locations."
      ],
      answer: 3,
      explain: "Your correct answer on Learning Suite Reading Quiz 7."
    },
    {
      id: "w09-q34",
      from: "hand-calc",
      eq: ["Estimate = Σ (zᵢ ÷ dᵢᵖ) ÷ Σ (1 ÷ dᵢᵖ)   (p = power)"],
      source: "Hand calculation (written for this guide)",
      type: "mc",
      prompt: "IDW with exponent 2. Sample A = 10 m at distance 2, sample B = 30 m at distance 4. What is the estimate?",
      choices: ["12.5", "14.0", "16.7", "20.0"],
      answer: 1,
      explain: "Weights are 1/d²: A = 1/4, B = 1/16. Estimate = (10 × 0.25 + 30 × 0.0625) / (0.25 + 0.0625) = 4.375 / 0.3125 = 14.0. With exponent 1 it would be 16.7. A higher exponent pulls the answer toward the nearer sample."
    },
    {
      id: "w09-q35",
      from: "hand-calc",
      eq: ["RMSE = √( Σ eᵢ² ÷ n )"],
      source: "Hand calculation (written for this guide)",
      type: "mc",
      prompt: "Errors at four hold-out points are +3, −4, 0 and +5 m. What is the RMSE?",
      choices: ["1.0 m", "3.54 m", "12.5 m", "50 m"],
      answer: 1,
      explain: "Square: 9, 16, 0, 25. Mean = 50/4 = 12.5. Root = 3.54 m. The mean error (1.0 m) is misleading because the positives and negatives cancel."
    },
    {
      id: "w09-q36",
      from: "hand-calc",
      source: "Hand calculation (written for this guide)",
      type: "mc",
      prompt: "On a semivariogram, which term is the distance beyond which two points are no longer spatially related?",
      choices: ["Nugget", "Sill", "Range", "Lag"],
      answer: 2,
      explain: "Nugget = semivariance at near-zero distance. Sill = the plateau where the variogram levels off. Range = the distance at which it reaches the sill, i.e. where points stop being related."
    },
    {
      id: "w09-q37",
      from: "slides",
      slide: "w09-interpolation#7",
      source: "Week 9 slides: Sampling, Nearest Neighbor and IDW (Discuss with a Neighbor)",
      type: "mc",
      prompt: "Interpolation predicts values at unsampled points within the region that was sampled. Her height was marked on every birthday, ages 1 to 18. Which estimate is interpolation?",
      figure: {
        src: "img/w09/ip-growth-points.png",
        alt: "Height marks at each birthday from age 1 to 18",
        credit: "Figure: CE 414 Week 9 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "Her height at age 25, from the marks at ages 17 and 18",
        "Her height at age 12½, from the marks at ages 12 and 13",
        "Her height on her 12th birthday, read straight off the wall",
        "Her height at six months, from the marks at ages 1 and 2"
      ],
      answer: 1,
      explain: "Age 12½ is unsampled and lies inside the sampled range of 1 to 18: interpolation. Ages 25 and six months are outside the range, so they're extrapolation, which every method handles badly. The 12th birthday is a sample, read, not predicted."
    },
    {
      id: "w09-q38",
      from: "slides",
      slide: "w09-interpolation#26",
      source: "Week 9 slides: Sampling, Nearest Neighbor and IDW (What Do You Think?)",
      type: "mc",
      prompt: "You have soil type (sand, silt or clay) at 150 sample points and need it mapped everywhere. Which method fits a categorical variable like this?",
      figure: {
        src: "img/w09/ip-tp-samples.png",
        alt: "150 sample points over the study area",
        credit: "Figure: CE 414 Week 9 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "IDW, since nearby samples should count more than distant ones",
        "Spline, since it passes exactly through every sampled point",
        "Thiessen, since each cell takes its nearest sample's class",
        "Trend surface, since it captures the region's overall pattern"
      ],
      answer: 2,
      explain: "Thiessen gives every cell its nearest sample's value, so every cell gets a real class. IDW would average sand and clay into a class that is neither; a spline bends between numbers and can overshoot; a trend surface is a regression on numbers.",
      same: "w09-thiessen-categorical"
    },
    {
      id: "w09-q39",
      from: "slides",
      slide: "w09-interpolation-explorer#14",
      source: "Week 9 slides: Kriging and Interpolation Error (Discuss with a Neighbor)",
      type: "mc",
      prompt: "A station sits farther from Provo than the range of the fitted semivariogram. What does that station tell kriging about Provo?",
      figure: {
        src: "img/w09/ie-semivariogram-plain.png",
        alt: "A semivariogram: dots rising and leveling off at the sill",
        credit: "Figure: CE 414 Week 9 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "A weight of 1/d², the same rule IDW would give it at that distance",
        "No more than the regional average of all the stations does",
        "More than a close station, because far-apart pairs differ the most",
        "Something, as long as it is one of the 12 nearest points to Provo"
      ],
      answer: 1,
      explain: "Past the range the curve is flat at the sill: a pair that far apart is no more alike than any two places, so the far station adds nothing beyond the regional average. A is IDW's fixed rule. C reads the semivariogram upside down. D mixes up the 12-point search neighborhood with the range."
    },
    {
      id: "w09-q40",
      from: "slides",
      slide: "w09-interpolation-explorer#33",
      source: "Week 9 slides: Kriging and Interpolation Error (Discuss with a Neighbor)",
      type: "mc",
      prompt: "Your Lab 8 RMSE table reads COUNT below 67,337. What is the most likely cause?",
      figure: {
        src: "img/w09/ie-zonal-table.png",
        alt: "The Zonal Statistics as Table dialog from Lab 8, set up for the RMSE",
        credit: "Figure: CE 414 Week 9 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "The fitted kriging model was almost all nugget, so cells were dropped",
        "Squaring turned some errors to zero, and zero cells are not counted",
        "A surface does not cover the study area: check the Extent setting",
        "The IDW power was set too high, so cells far from points stayed empty"
      ],
      answer: 2,
      explain: "COUNT is the number of cells averaged, and 67,337 is every cell of True_DEM. Fewer means a surface stops short, usually because the Extent environment wasn't set to True_DEM. An all-nugget fit is flat but still covers every cell; a zero error is still counted; the power changes weights, not coverage.",
      same: "w09-count"
    },
    {
      id: "w09-q41",
      from: "lab",
      source: "Lab 8 page: Step 0 warning",
      type: "mc",
      prompt: "Lab 8's Step 0 sets Cell Size, Snap Raster and Extent. Which one, if missing, makes the subtraction in Step 6 compare cells that are offset by part of a cell?",
      choices: [
        "Snap Raster",
        "Cell Size",
        "Extent",
        "Output Coordinate System"
      ],
      answer: 0,
      explain: "Without the Snap Raster, IDW and Kriging place their cells wherever their points' box puts them, so the error raster subtracts misaligned cells. Without Cell Size they pick one from the spread of the points; without Extent they fill only the box around the points. None of these reports an error.",
      same: "w09-env"
    },
    {
      id: "w09-q42",
      from: "lab",
      source: "Lab 8 page: Step 0 warning",
      type: "mc",
      prompt: "You forget the Cell Size environment in Lab 8. What do IDW and Kriging do?",
      choices: [
        "Pick a cell size of their own from the spread of the points",
        "Refuse to run until a cell size is given",
        "Use the cell size of the sample point layer, which is 1 m",
        "Use 30 m, the ArcGIS Pro default for every raster"
      ],
      answer: 0,
      explain: "IDW and Kriging choose a cell size from the extent of the points when the environment isn't set, so the surfaces no longer match True_DEM cell for cell. Lab 9 has the same trap: without the environment IDW picks a much coarser cell than the DEM's.",
      same: "w09-env"
    },
    {
      id: "w09-q43",
      from: "lab",
      source: "Lab 8 page: Step 3 warning",
      type: "mc",
      prompt: "Create Thiessen Polygons opens at Output Fields: Only feature ID. What happens if you leave it?",
      choices: [
        "The polygons have no RASTERVALU, so the surface can't carry elevations",
        "Only one polygon is created, for the first point",
        "The polygons are clipped to the Extent",
        "Nothing: Polygon to Raster finds the elevations anyway"
      ],
      answer: 0,
      explain: "Only feature ID drops the attributes, and Polygon to Raster then fills its Value field with OBJECTID: a surface of polygon numbers, with no error. Choose All fields in the first tool and RASTERVALU in the second.",
      same: "w09-thiessen-defaults"
    },
    {
      id: "w09-q44",
      from: "lab",
      source: "Lab 8 page: Steps 3 to 5 checks",
      type: "mc",
      prompt: "Of Thiessen, IDW and kriging, which can give a cell a value above the highest sample point?",
      choices: [
        "Kriging only",
        "IDW only",
        "Thiessen and IDW",
        "All three"
      ],
      answer: 0,
      explain: "Thiessen takes its nearest sample's value, so its range is exactly the samples' range (1,368.7 to 2,886.7 m). IDW is a weighted average, so it can never go above its highest point. Kriging can go beyond its samples; in Lab 8 it happens not to and pulls the peak down a bit more than IDW.",
      same: "w09-range"
    },
    {
      id: "w09-q45",
      from: "lab",
      source: "Lab 8 page: Step 3 check",
      type: "mc",
      prompt: "Thiessen_Surface runs from exactly 1,368.7 to 2,886.7 m, the same range as the 2,500 samples. Why exactly?",
      choices: [
        "Every cell simply takes the value of its nearest point",
        "Thiessen is a weighted average, which always matches the sample range",
        "Polygon to Raster clips values to the sample range",
        "The Extent environment forces it"
      ],
      answer: 0,
      explain: "A Thiessen cell copies one sample, so it can't create any value that wasn't measured: flat inside each polygon, jumping at every boundary. The true peak (2,896.5 m) is missing because no sample landed on it.",
      same: "w09-range"
    },
    {
      id: "w09-q46",
      from: "lab",
      source: "Lab 8 page: Step 6 check",
      type: "mc",
      prompt: "Error_Thiessen has a mean of −0.39 m, yet its RMSE is 28.29 m. Why are the two so different?",
      choices: [
        "Positive and negative errors cancel in the mean; squaring makes them all count",
        "The mean is in meters and the RMSE in square meters",
        "The RMSE counts more cells than the mean",
        "One of the two was computed on the wrong raster"
      ],
      answer: 0,
      explain: "Every error raster's mean is under a meter because too-high and too-low cells cancel. That's why Step 7 squares the errors, averages them, and takes the root. The RMSE is back in meters.",
      same: "w09-square"
    },
    {
      id: "w09-q47",
      from: "lab",
      source: "Lab 8 page: Step 1 check",
      type: "mc",
      prompt: "The USGS elevation service's pop-up reads 154 at Y Mountain's summit, where the elevation is about 2,897 m. Why?",
      figure: {
        src: "img/w09/lab08-service-popup.png",
        alt: "The elevation service's pop-up at the summit",
        credit: "Figure: CE 414 Lab 8 page, © Daniel P. Ames, CC BY-NC-SA 4.0"
      },
      choices: [
        "The service sends a hillshade picture by default: 8-bit values from 0 to 255, not elevations",
        "The service is in feet, and 154 is the summit in hundreds of feet",
        "The pop-up shows the slope in degrees",
        "The service is down-sampled to 154 cells across"
      ],
      answer: 0,
      explain: "The service's default raster function turns elevations into a shaded picture on the server before sending it, which is why the pixel type is 8-bit. What comes back depends on the request, and that's why the lab works from a fixed, dated copy of the DEM."
    },
    {
      id: "w09-q48",
      from: "lab",
      source: "Lab 8 page: Step 1 note",
      type: "mc",
      prompt: "Why does Lab 8 work from a hosted copy of the DEM instead of the live elevation service?",
      choices: [
        "An analysis others must check needs a fixed copy with a known date; the service's output depends on the request and can change",
        "The service is more accurate, so it would make every RMSE zero",
        "ArcGIS Pro can't interpolate from a service",
        "The service covers only Utah County"
      ],
      answer: 0,
      explain: "A service is convenient and current, but here it sent a shaded picture in Web Mercator, and the USGS can update it any day. A fixed copy with a known date can be checked and cited."
    },
    {
      id: "w09-q49",
      from: "lab",
      source: "Lab 8 page: Step 8 check",
      type: "mc",
      prompt: "In Step 8 you change only the IDW power from 2 to 3.225 and rerun. What happens to the three RMSEs?",
      choices: [
        "Only the IDW RMSE changes; Thiessen and kriging stay at 28.29 and 14.46",
        "All three change, since they share the same points",
        "None change: the power doesn't affect the surface",
        "Only kriging changes, because it reuses IDW's weights"
      ],
      answer: 0,
      explain: "The power is an IDW setting, so it changes only the IDW surface (20.29 m with power 3.225). Thiessen and kriging don't use it. Changing one knob at a time is how Step 8 tells which choice matters."
    },
    {
      id: "w09-q50",
      from: "lab",
      source: "Lab 8 page: Step 8 warning",
      type: "mc",
      prompt: "Why does Lab 8 tell you to finish Map 1 before your first run from the tool dialog?",
      choices: [
        "A dialog run deletes everything that isn't a parameter, including the three surfaces Map 1 needs",
        "The tool dialog changes the symbology of every layer",
        "A dialog run can only be done once per project",
        "Map 1 must be exported before the model can be validated"
      ],
      answer: 0,
      explain: "Intermediate data from a dialog run are deleted when it finishes; only parameters survive (Lab 5 saw it first). The downloaded inputs are never deleted. Labs 9, 10 and 11 carry the same warning.",
      same: "dialog-deletes"
    },
    {
      id: "w09-q51",
      from: "hand-calc",
      eq: ["Estimate = Σ (zᵢ ÷ dᵢᵖ) ÷ Σ (1 ÷ dᵢᵖ)   (p = power)"],
      source: "Hand calculation (new numbers on every test)",
      type: "gen",
      gen: "idw",
      label: "IDW estimate by hand"
    },
    {
      id: "w09-q52",
      from: "hand-calc",
      eq: ["RMSE = √( Σ eᵢ² ÷ n )"],
      source: "Hand calculation (new numbers on every test)",
      type: "gen",
      gen: "rmse",
      label: "RMSE by hand"
    },
    {
      id: "w09-q53",
      from: "lab",
      source: "Lab 8 page: Step 7 what-if",
      type: "mc",
      prompt: "You run the 250-point set without the Extent environment. Zonal Statistics shows COUNT below 67,337. Why?",
      choices: [
        "Some points had NoData",
        "IDW and Kriging filled only the box around the 250 points, which misses strips along the edges, so those cells drop out of the RMSE",
        "Zonal Statistics skips steep cells",
        "Thiessen polygons can't cover corners"
      ],
      answer: 1,
      explain: "At 2,500 points the box nearly covers the rectangle and it can look right without the Extent. At 250 it doesn't. A short COUNT means a surface doesn't cover the whole study area."
    },
    {
      id: "w09-q54",
      from: "lab",
      source: "Lab 8 page: Step 8 what-if",
      type: "mc",
      prompt: "Before a Kriging run you forget to empty the Semivariogram's Major range, Partial sill and Nugget boxes from the last run. What happens?",
      choices: [
        "Nothing; Kriging always refits",
        "Kriging uses the old fitted values instead of fitting a model to the new points",
        "The run fails",
        "IDW uses those values too"
      ],
      answer: 1,
      explain: "Filled boxes are taken as your chosen parameters. Empty them so Kriging fits its semivariogram to the points of this run."
    },
    {
      id: "w09-q55",
      from: "lab",
      source: "Lab 8 page: Step 8 what-if",
      type: "mc",
      prompt: "Which change does the lab say moves the RMSE most, for every method?",
      choices: [
        "The IDW power",
        "The semivariogram model",
        "The number of sample points (250, 2,500 or 10,000)",
        "The color ramp of the error maps"
      ],
      answer: 2,
      explain: "\"Above all how many points you give it.\" More points shrink the gaps where errors live. Powers and semivariogram models move the RMSE far less."
    },
    {
      id: "w09-q56",
      from: "lab",
      source: "Lab 8 page: Step 8 what-if",
      type: "mc",
      prompt: "On the error maps, where does the error that remains at 10,000 points live?",
      choices: [
        "On the flat valley floor",
        "On steep ground, where elevation changes faster than the samples are spaced",
        "Evenly everywhere",
        "Only along the study area's edges"
      ],
      answer: 1,
      explain: "Any nearby sample is close to the truth on flat ground. On the mountain front, the ground changes a lot between samples, so that's where every method misses."
    },
    {
      id: "w09-q57",
      from: "lab",
      source: "Lab 8 page: Step 6 what-if",
      type: "mc",
      prompt: "An Error_Kriging cell reads +60 m (truth minus surface). What happened there?",
      choices: [
        "The Kriging surface came out 60 m too high",
        "The Kriging surface came out 60 m too low",
        "Kriging returned NoData",
        "The DEM is 60 m too low"
      ],
      answer: 1,
      explain: "True_DEM − surface is positive when the truth is bigger, so the surface fell short. Keep the subtraction order fixed so the colors mean the same thing on every map."
    },
    {
      id: "w09-q58",
      from: "lab",
      source: "Lab 8 page: Step 7 what-if",
      type: "mc",
      prompt: "In the RMSE chain you leave Zonal Statistics as Table at Sum instead of Mean, then take the square root. What do you get?",
      choices: [
        "The RMSE",
        "The root of the total squared error over 67,337 cells: a number far bigger than the RMSE",
        "The mean error",
        "Zero"
      ],
      answer: 1,
      explain: "RMSE is the square root of the mean of the squares. Summing instead of averaging gives the square root of the sum, too big by a factor of √67,337 ≈ 260."
    },
    {
      id: "w09-q59",
      from: "lab",
      source: "Lab 8 page: Step 2 what-if",
      type: "mc",
      prompt: "You choose the Sample_Points_2500 map layer in IDW's input instead of the model's Sample Points variable. What happens in Step 8?",
      choices: [
        "Nothing different",
        "Changing the Sample Points parameter no longer changes IDW, so IDW stays on 2,500 points in every run",
        "IDW fails",
        "Thiessen stops running"
      ],
      answer: 1,
      explain: "The lab makes the points a parameter so one choice changes all three methods. A tool wired to the map layer ignores the parameter."
    },
    {
      id: "w09-q60",
      from: "lab",
      source: "Lab 8 page: Step 7 what-if",
      type: "mc",
      prompt: "At the defaults on 2,500 points, how do the three methods rank (best first)?",
      choices: [
        "Thiessen, IDW, Kriging",
        "Kriging (14.46 m), IDW (20.71 m), Thiessen (28.29 m)",
        "IDW, Kriging, Thiessen",
        "All three tie"
      ],
      answer: 1,
      explain: "Kriging's weights come from the data's spatial structure; IDW's from a chosen power; Thiessen just copies the nearest sample, which makes terraces with the biggest errors."
    }
  ]
});

EX.week({
  id: "w12",
  num: 12,
  exam: 2,
  title: "Network Analysis",
  reading: "",
  lab: "Lab 11",
  blurb: "Network datasets, impedance, one-way streets, network versus buffer distance, and which solver answers which question.",
  notes: [
    "A **network dataset** = **edges, junctions, connectivity**. Connectivity lives in the junctions: two roads that cross on the map but share no junction are **not connected** (right for an overpass, and a silent break at a real intersection). **Build Network** builds that connectivity.",
    "**Impedance** = whatever you choose to minimize (minutes, meters). Meters and minutes rank the same edges differently, so the routes can differ. A fire engine's standard is written in minutes.",
    "**One-way streets and turns** enter either as **costs** (UGRC: TravelMinutes 3.04 one way vs. 304 the other, a 100× penalty, so a solver goes the wrong way only if nothing else reaches) or as **walls** (restrictions make the edge impassable).",
    "UGRC's TravelMinutes = length ÷ posted speed, with **surface streets × 1.5** to stand in for **signals, stops and cross traffic**. It's a crude model of typical driving.",
    "**Network distance vs. straight-line vs. cost distance:** vehicles are confined to roads, so **network distance fits a fire engine**, cost distance fits a power line crossing country, and a buffer is simply wrong here.",
    "**What the network doesn't know** (lights and sirens, traffic, closures, real addresses) and which way each gap moves the answer.",
    "**Service area workflow:** Make Service Area Analysis Layer → Add Locations → **Solve** (nothing is computed until you solve; Copy Features then keeps the result). Solve spreads minutes outward along the edges, cheapest first.",
    { text: "**Which solver for which question:**", sub: [
      "**Service Area:** what can a facility reach in N minutes? (away from the station)",
      "**Closest Facility:** for this address, which station arrives first and in how many minutes? (toward the station; can differ from service area on one-way streets)",
      "**Location-Allocation (maximize coverage):** where should a new station go to cover the most residents within the cutoff?",
      "**Route:** the best path between stops."
    ] },
    "**Buffer vs. service area:** a 3.75 km buffer around the stations leaves 3.5% of Utah County outside, while the 4-minute service area leaves **57.5%** outside. The circle ignores roads; the engine can't. **Minutes → buffer distance:** speed × time (4 min at 35 mph = 35 × 4/60 = 2.33 mi = **3.75 km**).",
    "**Lab 11:** the cutoff is a parameter, and each student runs a different one, to show **how much the answer depends on the standard**. Know the network's two costs and their evaluators, why the service areas are **dissolved**, what Select Data does, why the model selects on its own layer made with **Make Feature Layer**, what \"Have their center in\" and **invert select** do, and what comparing four minutes with your own cutoff shows."
  ],
  questions: [
    {
      id: "w12-q01",
      same: "w12-junction",
      from: "self-check",
      source: "Self-check quiz: Along the Roads",
      type: "mc",
      prompt: "Two road segments cross on the map but share no junction in the network dataset. What can a route do there?",
      choices: [
        "Turn from one onto the other, since the lines touch",
        "Turn, but with a delay added for the crossing",
        "Turn only if both segments are two-way",
        "Nothing: the edges are not connected"
      ],
      answer: 3,
      explain: "Connectivity lives in the junctions. An overpass crosses a street on the map and never meets it in the network, which is exactly right for a freeway; it is also why a missing junction at a real intersection silently breaks every route through it."
    },
    {
      id: "w12-q02",
      same: "w12-oneway",
      from: "self-check",
      source: "Self-check quiz: Along the Roads",
      type: "mc",
      prompt: "In UGRC's network, TravelMinutes on a one-way segment is 3.04 one way and 304 the other. How is the one-way rule being enforced?",
      choices: [
        "As a restriction: the wrong direction is forbidden",
        "As a cost: 100 times the right direction",
        "It is not enforced; the two values are a data error"
      ],
      answer: 1,
      explain: "A restriction attribute would make the edge impassable one way. UGRC chose a cost instead, a hundredfold penalty, so a solver will go the wrong way only when nothing else reaches at all. Both are models of the same sign; they differ in what happens at the edge of the network."
    },
    {
      id: "w12-q03",
      same: "w12-meters-minutes",
      from: "self-check",
      source: "Self-check quiz: Along the Roads",
      type: "mc",
      prompt: "A network carries two costs, TravelMinutes and Length. You solve a route with each. Why can the two routes differ?",
      choices: [
        "They cannot; the solver always finds the same edges",
        "Meters and minutes rank the same edges differently",
        "Length ignores one-way streets and TravelMinutes does not"
      ],
      answer: 1,
      explain: "An impedance is whatever you choose to minimize. Meters and minutes rank the same edges differently, so the cheapest route under one can be expensive under the other. Which impedance is right depends on the question: a fire engine's standard is written in minutes."
    },
    {
      id: "w12-q04",
      same: "w12-factor",
      from: "self-check",
      source: "Self-check quiz: Along the Roads",
      type: "mc",
      prompt: "UGRC's TravelMinutes is the segment length divided by the posted speed and converted to minutes, with surface-street times multiplied by 1.5. What is that factor standing in for?",
      choices: [
        "Signals, stops and cross traffic",
        "The extra length of a curved street",
        "The time a fire engine loses leaving the station",
        "A unit conversion from miles to kilometers"
      ],
      answer: 0,
      explain: "A posted limit is a ceiling, not an average. Streets with traffic lights and cross traffic move slower than their limit, so UGRC scaled them up; freeways kept their limit. It is a crude model of typical driving, and UGRC says so, which is why Lab 11 asks what an engine with its lights on does to the answer."
    },
    {
      id: "w12-q05",
      same: "w12-distance-kind",
      from: "self-check",
      source: "Self-check quiz: Along the Roads",
      type: "mc",
      prompt: "Lab 1 buffered roads and stores; Lab 10 accumulated cost across a raster; Lab 11 travels a network. Which distance belongs to a fire engine's response time?",
      choices: [
        "Straight-line, because a buffer is the simplest",
        "Cost distance, because terrain always matters",
        "Network distance: engines stay on the roads",
        "Any of them, since all three measure meters"
      ],
      answer: 2,
      explain: "Each distance fits a different mover. A power line crosses country, so a cost surface fits it; a vehicle is confined to the roads, so its distance runs along the edges and through the junctions. The buffer is the one that is simply wrong here, and Lab 11 measures by how much."
    },
    {
      id: "w12-q06",
      same: "w12-solve",
      from: "self-check",
      source: "Self-check quiz: Four Minutes Away",
      type: "mc",
      prompt: "You run Make Service Area Analysis Layer and Add Locations, and the map shows the stations but no polygons. What is missing?",
      choices: [
        "Solve: nothing is computed until the layer is solved",
        "A larger search tolerance",
        "Copy Features, to write the polygons to the geodatabase",
        "A travel mode with a name"
      ],
      answer: 0,
      explain: "The analysis layer holds the settings and the inputs; Solve is the step that walks the network outward from each facility and fills in the Polygons sublayer. Copy Features only keeps what Solve produced."
    },
    {
      id: "w12-q07",
      same: "w12-closest",
      from: "self-check",
      source: "Self-check quiz: Four Minutes Away",
      type: "mc",
      prompt: "A dispatcher asks: for this address, which station's engine arrives first, and in how many minutes? Which solver?",
      choices: ["Service Area", "Location-Allocation", "Closest Facility", "Route"],
      answer: 2,
      explain: "Closest Facility starts at incidents and finds the nearest facility by the network cost, with the route and its minutes. A service area answers the opposite question, what a facility can reach; location-allocation chooses where facilities should be."
    },
    {
      id: "w12-q08",
      same: "w12-localloc",
      from: "self-check",
      source: "Self-check quiz: Four Minutes Away",
      type: "mc",
      prompt: "A city wants to know where one new station would bring the most residents inside four minutes. Which solver?",
      choices: [
        "Service Area, run once per candidate site",
        "Location-Allocation, maximize coverage",
        "Closest Facility from every block",
        "Route from the existing stations"
      ],
      answer: 1,
      explain: "Location-allocation weighs demand (people, by block) against candidate sites and picks the set that covers the most within the cutoff. You could brute-force it with one service area per candidate; the solver does that comparison for you, with the existing stations held as required."
    },
    {
      id: "w12-q09",
      same: "w12-buffer",
      from: "self-check",
      source: "Self-check quiz: Four Minutes Away",
      type: "mc",
      prompt: "A 3.75 km buffer around the stations leaves 3.5 % of Utah County outside; the four-minute service area leaves 57.5 % outside. Why so different?",
      choices: [
        "The buffer was drawn in the wrong coordinate system",
        "The service area forgets the stations near the county line",
        "Census blocks are too small for a buffer to count",
        "The circle ignores the roads; the engine cannot"
      ],
      answer: 3,
      explain: "The buffer assumes the engine drives 35 mph in every direction at once, across the lake if need be. The network makes it follow roads at UGRC's typical-traffic minutes, with signals and turns; four minutes of that reaches a few kilometers along a few streets. Same standard, two models of movement."
    },
    {
      id: "w12-q10",
      from: "self-check",
      source: "Self-check quiz: Four Minutes Away",
      type: "mc",
      prompt: "In Lab 11 the four-minute cutoff is a model parameter and every student runs a different one. What is the lab asking you to find out?",
      choices: [
        "The one true response-time standard for Utah County",
        "How much the answer depends on the standard",
        "Whether Network Analyst is faster than a buffer",
        "Which stations should close"
      ],
      answer: 1,
      explain: "Four minutes is a standard somebody chose. Varying it shows how much of the answer is the standard and how much is the road network and where people live: a few minutes more takes in whole cities, and after that the share stops falling because almost nobody is left."
    },
    {
      id: "w12-q11",
      same: "w12-junction",
      from: "reading",
      source: "Learning Suite Reading Quiz 10",
      type: "mc",
      prompt: "[From class] A street segment was digitized so that it ends 2 m short of the street it should meet. What can a route do at that corner?",
      choices: [
        "Turn there anyway, since a 2 m gap is too small to matter",
        "Nothing: the two segments share no junction, so they are not connected",
        "Turn there, but with a turn delay added for the gap",
        "Turn there, because the solver snaps lines that are close together"
      ],
      answer: 1,
      explain: "Your correct answer on Learning Suite Reading Quiz 10."
    },
    {
      id: "w12-q12",
      same: "w12-oneway",
      from: "reading",
      source: "Learning Suite Reading Quiz 10",
      type: "mc",
      prompt: "[From class] A one-way street can be modeled as a cost (wrong direction costs 100 times the right one) or as a restriction. What is the practical difference?",
      choices: [
        "None: a restriction is another name for a large cost",
        "With the cost, wrong-way travel is free; with the restriction, it is charged",
        "With the restriction, one-way streets are removed from the network",
        "With the cost, a route can still go the wrong way if every legal way costs even more; with a restriction, never"
      ],
      answer: 3,
      explain: "Your correct answer on Learning Suite Reading Quiz 10."
    },
    {
      id: "w12-q13",
      same: "w12-meters-minutes",
      from: "reading",
      source: "Learning Suite Reading Quiz 10",
      type: "mc",
      prompt: "[From class] Between the same two points, the fewest-meters route is 9.9 km and takes 23.4 minutes; the fewest-minutes route is 15.3 km and takes 15.1 minutes. Why does the shorter route take longer?",
      choices: [
        "It stays on slower local streets, while the longer route uses a fast freeway",
        "It drives against one-way streets and pays their wrong-way cost",
        "The two routes were solved on two different networks",
        "The fewest-minutes route leaves out the turn delays"
      ],
      answer: 0,
      explain: "Your correct answer on Learning Suite Reading Quiz 10."
    },
    {
      id: "w12-q14",
      same: "w12-factor",
      from: "reading",
      source: "Learning Suite Reading Quiz 10",
      type: "mc",
      prompt: "[From class] UGRC's TravelMinutes multiplies surface-street times by 1.5. What does the 1.5 stand for?",
      choices: [
        "The extra length of curves that the line does not show",
        "The faster driving of emergency vehicles",
        "Signals, stops and cross traffic that slow real driving below the speed limit",
        "The conversion from miles to kilometers"
      ],
      answer: 2,
      explain: "Your correct answer on Learning Suite Reading Quiz 10."
    },
    {
      id: "w12-q15",
      from: "reading",
      source: "Learning Suite Reading Quiz 10",
      type: "mc",
      prompt: "[From class] A network dataset carries a delay for each kind of turn (for example 30 seconds for a left turn between local streets). When does a route or service-area solver use those delays?",
      choices: [
        "Only when the user opens the turn table in the properties",
        "In every solve: each turn adds its delay to the minutes of the route",
        "Only for routes longer than the cutoff",
        "Never: the table is documentation only"
      ],
      answer: 1,
      explain: "Your correct answer on Learning Suite Reading Quiz 10."
    },
    {
      id: "w12-q16",
      same: "w12-distance-kind",
      from: "reading",
      source: "Learning Suite Reading Quiz 10",
      type: "mc",
      prompt: "[From class] Lab 1 buffered features, Lab 10 accumulated cost across a raster, and Lab 11 travels a road network. Which distance fits a fire engine's response time?",
      choices: [
        "Straight-line distance: a buffer around each station",
        "Cost distance: accumulated across a raster in any direction",
        "Distance to the nearest station, measured on the map",
        "Network distance: along the roads, in minutes"
      ],
      answer: 3,
      explain: "Your correct answer on Learning Suite Reading Quiz 10."
    },
    {
      id: "w12-q17",
      same: "w12-solve",
      from: "reading",
      source: "Learning Suite Reading Quiz 10",
      type: "mc",
      prompt: "[From class] You run Make Service Area Analysis Layer then Add Locations. The stations appear but there are no service-area polygons. What is missing?",
      choices: [
        "A travel mode",
        "A second cutoff",
        "Solve: nothing is computed until the layer is solved",
        "Copy Features"
      ],
      answer: 2,
      explain: "Your correct answer on Learning Suite Reading Quiz 10."
    },
    {
      id: "w12-q18",
      same: "w12-closest",
      from: "reading",
      source: "Learning Suite Reading Quiz 10",
      type: "mc",
      prompt: "[From class] A dispatcher asks: for this address, which station's engine arrives first, and in how many minutes? Which solver answers that?",
      choices: ["Closest Facility", "Service Area", "Location-Allocation", "Origin-destination cost matrix"],
      answer: 0,
      explain: "Your correct answer on Learning Suite Reading Quiz 10."
    },
    {
      id: "w12-q19",
      same: "w12-localloc",
      from: "reading",
      source: "Learning Suite Reading Quiz 10",
      type: "mc",
      prompt: "[From class] A city wants to know where one new station would bring the most residents within four minutes of an engine. Which solver?",
      choices: [
        "Closest Facility, from every home to the nearest station",
        "Location-Allocation, maximizing coverage",
        "Service Area, from the existing stations only",
        "Route, from each candidate site to city hall"
      ],
      answer: 1,
      explain: "Your correct answer on Learning Suite Reading Quiz 10."
    },
    {
      id: "w12-q20",
      same: "w12-buffer",
      from: "reading",
      source: "Learning Suite Reading Quiz 10",
      type: "mc",
      prompt: "[From class] A four-minute buffer around the stations leaves far fewer people outside than a four-minute service area does. Why?",
      choices: [
        "The buffer uses a slower speed than the network",
        "The service area counts each block twice where stations overlap",
        "The buffer reaches in every direction at once, across lakes and between roads; an engine must follow the roads",
        "The service area leaves out the freeways"
      ],
      answer: 2,
      explain: "Your correct answer on Learning Suite Reading Quiz 10."
    },
    {
      id: "w12-q21",
      from: "hand-calc",
      eq: ["Distance = speed × time", "1 mile = 1.609 km;  1 minute = 1/60 hour"],
      source: "Hand calculation (written for this guide)",
      type: "mc",
      prompt: "A fire engine is assumed to travel 35 mph. About how long a buffer radius matches a 4-minute response in the lab's 'circle' model?",
      choices: ["2.3 km", "3.75 km", "5.6 km", "14.1 km"],
      answer: 1,
      explain: "35 mph × (4/60 h) = 2.33 mi = 3.75 km. That is the buffer the quiz compares with the four-minute service area (which leaves 57.5% of Utah County outside, vs. 3.5% for the buffer)."
    },
    {
      id: "w12-q22",
      from: "slides",
      slide: "w12-network-analysis-a#17",
      source: "Week 12 slides: Network Analysis, Part A (Key Concept)",
      type: "mc",
      prompt: "The engine is at A; the fire is at B, one block away on a street that is one-way toward A. Against the arrow costs 100 × 0.33 = 33 min; around the block, about 1.5 min. Which route does the solver choose?",
      figure: {
        src: "img/w12/na-oneway-quiz.png",
        alt: "Engine at A, fire at B one block away on a one-way street",
        credit: "Figure: CE 414 Week 12 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "Around the block, about 1.5 minutes",
        "Against the arrow: it is the shortest distance",
        "No route: a one-way street is a wall",
        "Against the arrow: fire engines are exempt"
      ],
      answer: 0,
      explain: "The solver minimizes minutes, and 1.5 beats 33. UGRC encodes one-way as a price, not a wall, so the solver goes against the arrow only when every legal way takes even longer. A restriction would make it a wall. The network doesn't know who's driving.",
      same: "w12-oneway"
    },
    {
      id: "w12-q23",
      from: "slides",
      slide: "w12-network-analysis-b#8",
      source: "Week 12 slides: Network Analysis, Part B (Discuss with a Neighbor)",
      type: "mc",
      prompt: "A city council asks four questions. Which one is a Service Area question?",
      figure: {
        src: "img/w12/nab-service-areas.png",
        alt: "Four-minute service areas around Utah County fire stations",
        credit: "Figure: CE 414 Week 12 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "For this address, which station's engine arrives first, and how long does it take?",
        "Where should the next station go to bring the most people inside four minutes?",
        "How many residents live more than four minutes' drive from any station?",
        "What is the fastest route from Station 21 to the hospital?"
      ],
      answer: 2,
      explain: "A service area spreads from the facilities and you count what's inside or outside. A is Closest Facility, B is Location-Allocation, D is a Route.",
      same: "w12-solver"
    },
    {
      id: "w12-q24",
      from: "slides",
      slide: "w12-network-analysis-b#17",
      source: "Week 12 slides: Network Analysis, Part B (What Do You Think?)",
      type: "mc",
      prompt: "Your Lab 11 model runs, but Unserved_Population says about 280,000 people, not the lab's 379,054. Which setting did you most likely miss?",
      figure: {
        src: "img/w12/nab-lab11-map2.jpg",
        alt: "Lab 11 map of unserved census blocks",
        credit: "Figure: CE 414 Week 12 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "Invert Spatial Relationship",
        "Geometry at Overlaps: Dissolve",
        "Search Tolerance of 5000 meters",
        "The Count statistic on GEOID20"
      ],
      answer: 0,
      explain: "Without invert, the selection keeps blocks whose center is inside four minutes, so you summed the people covered: 659,399 − 379,054 = 280,345. Dissolve wouldn't change a center-in selection; tolerance matters only if a station failed to locate; Count changes a column, not the sum.",
      same: "w12-invert"
    },
    {
      id: "w12-q25",
      from: "slides",
      slide: "w12-network-analysis-b#21",
      source: "Week 12 slides: Network Analysis, Part B (Key Concept)",
      type: "mc",
      prompt: "UGRC's minutes are for typical traffic. An engine running lights and siren drives faster. If the model used the engine's real speed, the share of the county outside four minutes would:",
      figure: {
        src: "img/w12/na-impedance.png",
        alt: "Minutes per kilometer on interstate, highway and local streets",
        credit: "Figure: CE 414 Week 12 slides, © Daniel P. Ames, CC BY 4.0"
      },
      choices: [
        "Go up",
        "Stay the same, because the cutoff is still four minutes",
        "Be impossible to say without running it",
        "Go down"
      ],
      answer: 3,
      explain: "Faster edges cost fewer minutes, so four minutes reaches farther, covers more blocks, and fewer people are outside. The cutoff is the same, but what four minutes reaches isn't."
    },
    {
      id: "w12-q26",
      from: "lab",
      source: "Lab 11 page: Step 0 check",
      type: "mc",
      prompt: "Lab 11's roads layer has 41,460 segments, but the network dataset reports 85,272 edges. Why about twice as many?",
      choices: [
        "Each road segment is two edges, one for each direction of travel",
        "Each segment is split at every junction",
        "Freeways are counted twice, once per lane",
        "The network includes the census block boundaries"
      ],
      answer: 0,
      explain: "Two edges per segment, one each way, is what lets a one-way street cost 100 times more against the arrow than with it."
    },
    {
      id: "w12-q27",
      from: "lab",
      source: "Lab 11 page: Step 3 check",
      type: "mc",
      prompt: "After Add Locations, one station's Status reads \"Not located\". What does that mean?",
      choices: [
        "It sits farther from a street than the search tolerance, so it isn't on the network",
        "It has no engine",
        "It is outside Utah County",
        "Solve hasn't run yet"
      ],
      answer: 0,
      explain: "Add Locations snaps each facility to the nearest edge within the search tolerance. A station beyond it is left out of every service area. In Lab 11 all 42 locate with Status OK."
    },
    {
      id: "w12-q28",
      from: "lab",
      source: "Lab 11 page: Step 4 check",
      type: "mc",
      prompt: "Served_Area should be 1 multipart feature, but yours has several. What's wrong?",
      choices: [
        "The Cutoffs list still has more than one row",
        "Invert Spatial Relationship was checked",
        "Two stations failed to locate",
        "Solve ran twice"
      ],
      answer: 0,
      explain: "With one cutoff and Geometry at Overlaps set to Dissolve, all 42 stations' areas merge into one shape (194.85 km²). Each extra cutoff row adds a ring of its own."
    },
    {
      id: "w12-q29",
      from: "lab",
      source: "Lab 11 page: Background (dissolved)",
      type: "mc",
      prompt: "Why are the 42 stations' service areas dissolved into one shape?",
      choices: [
        "So a block near two stations isn't counted twice",
        "So the polygons draw faster",
        "Because Select Layer By Location only accepts one feature",
        "To remove the one-way streets"
      ],
      answer: 0,
      explain: "Overlapping areas from neighboring stations would select the same blocks more than once. One dissolved shape answers the question that matters: is this block within four minutes of any station?"
    },
    {
      id: "w12-q30",
      from: "lab",
      source: "Lab 11 page: Step 5 note (Why a layer first)",
      type: "mc",
      prompt: "Why does the Lab 11 model run Make Feature Layer on Census_Blocks before Select Layer By Location?",
      choices: [
        "A selection belongs to a layer; the model's own layer keeps any selection made in the map out of the model",
        "Select Layer By Location only works on shapefiles",
        "Make Feature Layer projects the blocks to UTM",
        "It copies the blocks to a new feature class"
      ],
      answer: 0,
      explain: "Select Layer By Location marks a selection on a layer, and Copy Features copies the marked features. Picking the map's Census_Blocks layer would let a selection you made by hand leak into the model's answer."
    },
    {
      id: "w12-q31",
      from: "lab",
      source: "Lab 11 page: Step 5 check",
      type: "mc",
      prompt: "Unserved_Population sums to 659,399, the whole county. What happened?",
      choices: [
        "The selection was empty, so Copy Features copied every block",
        "The box was not inverted",
        "The cutoff was set to 40 minutes",
        "Dissolve was turned off"
      ],
      answer: 0,
      explain: "Copy Features copies the selection, or every feature when nothing is selected. A sum near 280,000 instead means the selection wasn't inverted (you counted the people inside)."
    },
    {
      id: "w12-q32",
      from: "lab",
      source: "Lab 11 page: Step 6 check",
      type: "mc",
      prompt: "The 3.75 km buffer (four minutes at 35 mph) says 3.5% of the county is beyond four minutes; the service area says 57.5%. Which statement is right?",
      choices: [
        "Both are \"four minutes\"; the buffer reaches across the lake and between roads, so it covers about 5.5 times the area",
        "The service area must be wrong, because a buffer is exact",
        "The buffer uses typical traffic and the service area uses the speed limit",
        "They differ only because the buffer wasn't dissolved"
      ],
      answer: 0,
      explain: "Crow_Area is 1,070.61 km² against the network's 194.85 km². A buffer reaches in every direction at once, including over Utah Lake; an engine must follow the roads.",
      same: "w12-buffer"
    },
    {
      id: "w12-q33",
      from: "lab",
      source: "Lab 11 page: Step 9 (Test the Standard)",
      type: "mc",
      prompt: "Raising the cutoff a few minutes past four takes in whole cities; a few more minutes after that adds almost nobody. Why?",
      choices: [
        "The stations are in the cities, so once the cities are covered almost nobody is left outside",
        "The network stops at the county line after six minutes",
        "Longer cutoffs are rounded down to four",
        "Service areas shrink as the cutoff grows"
      ],
      answer: 0,
      explain: "The four-minute area is a string of small shapes around the stations. People live where the stations are, so coverage jumps quickly and then flattens. The buffer, meanwhile, covers the lake."
    },
    {
      id: "w12-q34",
      from: "lab",
      source: "Lab 11 page: Step 8 warning",
      type: "mc",
      prompt: "Which Lab 11 outputs survive a run from the tool dialog, so they can go on your maps?",
      choices: [
        "The _Base and _Mine outputs, which are model parameters",
        "Everything in the Service Area analysis layer",
        "Only the intermediate Blocks_Net layer",
        "Nothing: a dialog run deletes all outputs"
      ],
      answer: 0,
      explain: "A dialog run deletes everything that isn't a parameter, including the Service Area layer's contents from the ModelBuilder run. Parameters survive, alongside Crow_Area and the downloaded layers.",
      same: "dialog-deletes"
    },
    {
      id: "w12-q35",
      from: "hand-calc",
      eq: ["Distance = speed × time", "1 mile = 1.609 km;  1 minute = 1/60 hour"],
      source: "Hand calculation (new numbers on every test)",
      type: "gen",
      gen: "minutes-buffer",
      label: "Minutes at a speed to a buffer distance"
    },
    {
      id: "w12-q36",
      from: "lab",
      source: "Lab 11 page: Step 5 what-if",
      type: "mc",
      prompt: "You leave Invert spatial relationship unchecked in Select Layer By Location. What does Unserved_Population show?",
      choices: [
        "379,054, as expected",
        "About 280,000: the people inside four minutes, not outside",
        "659,399",
        "Zero"
      ],
      answer: 1,
      explain: "Without the inversion you select blocks whose center is in the service area, the served people. 659,399 − 379,054 = 280,345."
    },
    {
      id: "w12-q37",
      from: "lab",
      source: "Lab 11 page: Step 6 what-if",
      type: "mc",
      prompt: "In the straight-line comparison you clear the map selection before Summary Statistics. What does Crow_Population read?",
      choices: [
        "23,203",
        "659,399, because the tool ran on the whole layer",
        "0",
        "379,054"
      ],
      answer: 1,
      explain: "A tool run on a layer with a selection uses only the selected features. Clear it too early and Summary Statistics sums every block."
    },
    {
      id: "w12-q38",
      from: "lab",
      source: "Lab 11 page: Step 2 what-if",
      type: "mc",
      prompt: "You set Travel Direction to Toward facilities instead of Away from facilities. Why can the service area change?",
      choices: [
        "It can't; distance is symmetric",
        "One-way streets cost 100 times more the wrong way, so driving to a station and driving from it give different minutes",
        "Toward facilities ignores the cutoff",
        "Toward facilities uses Length"
      ],
      answer: 1,
      explain: "On a two-way network, direction wouldn't matter. With one-way penalties, an engine leaving the station takes different streets than a car driving to it. The engine drives away from the station."
    },
    {
      id: "w12-q39",
      from: "lab",
      source: "Lab 11 page: Step 8 what-if",
      type: "mc",
      prompt: "At 4.08 minutes the share outside is 56.2%; at 4.00 it's 57.5%. About how much does the share fall per added minute right at four minutes?",
      choices: [
        "0.16 percentage points",
        "1.3 percentage points",
        "About 16 percentage points",
        "No change"
      ],
      answer: 2,
      explain: "57.5 − 56.2 = 1.3 points over 0.08 minutes, about 16 points per minute. The answer is very sensitive to the standard right at four minutes."
    },
    {
      id: "w12-q40",
      from: "lab",
      source: "Lab 11 page: Step 3 what-if",
      type: "mc",
      prompt: "You lower Add Locations' Search Tolerance from 5,000 m to 10 m. What can happen?",
      choices: [
        "Nothing",
        "Stations farther than 10 m from a street get Status \"Not located\" and are left out, so the served area shrinks",
        "Every station is snapped to the freeway",
        "The cutoff doubles"
      ],
      answer: 1,
      explain: "The tolerance is how far a station may be from a street and still be snapped to it. A station that isn't located serves nobody in the solve."
    },
    {
      id: "w12-q41",
      from: "lab",
      source: "Lab 11 page: Step 2 what-if",
      type: "mc",
      prompt: "The network carries two costs, TravelMinutes and Length (meters). If the analysis used Length with a cutoff of 4, what would happen?",
      choices: [
        "The same answer",
        "The cutoff would be 4 meters, so almost nothing would be served",
        "The cutoff would be 4 km",
        "Solve would convert it to minutes"
      ],
      answer: 1,
      explain: "The cutoff is in the units of the impedance. A response standard is written in minutes, so the lab uses TravelMinutes."
    },
    {
      id: "w12-q42",
      from: "lab",
      source: "Lab 11 page: Step 9 what-if",
      type: "mc",
      prompt: "UGRC's minutes are for typical traffic, not an engine with lights and siren. Which way does that push the share of people outside four minutes?",
      choices: [
        "Too low",
        "Too high: real engines drive faster, so they reach more people in four minutes",
        "No effect",
        "It depends on the census"
      ],
      answer: 1,
      explain: "If engines actually move faster than typical traffic, the true four-minute area is bigger and fewer people are outside it than the model says."
    },
    {
      id: "w12-q43",
      from: "lab",
      source: "Lab 11 page: Step 9 what-if",
      type: "mc",
      prompt: "The stations layer was last updated in 2022. If stations have opened since, which way is the model's share outside off?",
      choices: [
        "Too low",
        "Too high, because new stations would cover more people",
        "No effect",
        "It moves the county boundary"
      ],
      answer: 1,
      explain: "Missing stations means missing service areas, so the model counts some covered people as outside."
    },
    {
      id: "w12-q44",
      from: "lab",
      source: "Lab 11 page: Step 5 what-if",
      type: "mc",
      prompt: "A block is \"covered\" when its center point falls inside the service area. When is that rule least fair?",
      choices: [
        "For small city blocks",
        "For huge rural or mountain blocks, where the center may be far from where the people live, though few people live there",
        "For blocks with zero housing units",
        "It's always exact"
      ],
      answer: 1,
      explain: "In the cities, blocks are a few hundred meters across, so the center is close to everyone. In the mountains one block can be huge, but almost nobody lives there, so the rule is fair where it matters."
    }
  ]
});

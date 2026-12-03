/* =========================================================================
   CE 414 exam prep: class slides and lab handouts, weeks 1–12.
   Nothing is copied here. The viewer frames the pages on Dr. Ames's public
   course site, so they always match what's posted there.
     kind "slides" -> {SITE}/slides/week-NN/{slug}.html
     kind "lab"    -> {SITE}/assignments/lab-NN/
   ========================================================================= */
(function (root) {
  "use strict";
  const EX = root.EX;
  const SITE = "https://byu-hydroinformatics.github.io/ce414-gis-applications";
  const pad2 = (n) => String(n).padStart(2, "0");

  const slides = (week, slug, title) => ({
    id: `w${pad2(week)}-${slug}`,
    week,
    kind: "slides",
    title,
    url: `${SITE}/slides/week-${pad2(week)}/${slug}.html`,
  });
  const lab = (week, n, title) => ({
    id: `lab${pad2(n)}`,
    week,
    kind: "lab",
    title: `Lab ${n}: ${title}`,
    url: `${SITE}/assignments/lab-${pad2(n)}/`,
  });

  EX.materialsSite = SITE;
  EX.materials = [
    slides(1, "data-models-refresher", "Data Models"),

    slides(2, "modelbuilder-a", "Spatial Modeling and ModelBuilder, Part A"),
    slides(2, "modelbuilder-b", "Spatial Modeling and ModelBuilder, Part B"),
    lab(2, 1, "Walmart Site Selection"),

    slides(3, "raster-analysis-a", "Raster Analysis and Map Algebra, Part A"),
    slides(3, "raster-analysis-b", "Raster Analysis and Map Algebra, Part B"),
    lab(3, 2, "NDVI"),

    slides(4, "georectifying-images", "Georectifying Images"),
    slides(4, "remote-sensing", "Remote Sensing"),
    lab(4, 3, "Georectifying and Digitizing Historic Maps"),

    slides(5, "elevation-data-lidar", "Elevation Data and LiDAR"),
    slides(5, "terrain-analysis", "Terrain Analysis"),
    lab(5, 4, "Cell Phone Tower Placement"),

    slides(6, "watershed-delineation-a", "Watershed Delineation, Part A"),
    slides(6, "watershed-delineation-b", "Watershed Delineation, Part B"),
    lab(6, 5, "Watershed Delineation"),

    slides(7, "lake-bathymetry", "Lake Bathymetry"),
    slides(7, "lake-depth-explorer", "Lake Depth Explorer"),
    lab(7, 6, "Lake Depth Explorer"),

    slides(8, "flood-models", "Flood Mapping: Flood Models"),
    slides(8, "hand", "Flood Mapping: HAND"),
    lab(8, 7, "Flood Mapping with HAND"),

    slides(9, "interpolation", "Sampling and Interpolation"),
    slides(9, "interpolation-explorer", "Kriging and Interpolation Error"),
    lab(9, 8, "Interpolation Explorer"),

    slides(10, "cut-and-fill", "Cut and Fill"),
    slides(10, "raster-volumes", "Volumes with Rasters"),
    lab(10, 9, "Big Southern Butte"),

    slides(11, "least-cost-path", "Least Cost Path Analysis, Part A"),
    slides(11, "least-cost-path-b", "Least Cost Path Analysis, Part B"),
    lab(11, 10, "Least Cost Path Power Line Analysis"),

    slides(12, "network-analysis-a", "Network Analysis, Part A"),
    slides(12, "network-analysis-b", "Network Analysis, Part B"),
    lab(12, 11, "Fire Response Coverage, a Network Analysis"),
  ];

  EX.materialById = (id) => EX.materials.find((m) => m.id === id);
  EX.materialsOf = (week) => EX.materials.filter((m) => m.week === week);
})(typeof window !== "undefined" ? window : globalThis);

/* Visual flash cards for the lab questions: for each question id, its lab step and the
   figure from that step of the lab page on the course site (made by make_cards.py,
   which matches the question's words to each figure's description). */
(function (root) {
  root.EX.labCards = {
 "w08-q23": {
  "lab": 7,
  "step": "Step 0 — Set Up the Project",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-environments.png",
  "alt": "The HAND Builder model's Environments dialog: Current Workspace and Scratch Workspace both Lab07.gdb; Output Coordinates collapsed and empty; under Processing Extent, the Extent taken from Provo_DEM.tif, with Top 4463550, Left 436190, Right 444780 and Bottom 4452930 in NAD 1983 UTM Zone 12N; under Raster Analysis, Cell Size and Snap Raster both Provo_DEM.tif.",
  "figFrom": "Step 0 — Set Up the Project"
 },
 "w08-q24": {
  "lab": 7,
  "step": "Step 4 — Height Above Drainage",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-flow-distance.png",
  "alt": "The Flow Distance dialog: Input stream raster River_Cells; Input surface raster Filled_DEM; Output raster HAND; Input flow direction raster Flow_Direction; Distance type Vertical; Input flow direction type D8; Statistics type Minimum.",
  "figFrom": "Step 4 — Height Above Drainage"
 },
 "w08-q25": {
  "lab": 7,
  "step": "Step 4 — Height Above Drainage",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-flow-distance.png",
  "alt": "The Flow Distance dialog: Input stream raster River_Cells; Input surface raster Filled_DEM; Output raster HAND; Input flow direction raster Flow_Direction; Distance type Vertical; Input flow direction type D8; Statistics type Minimum.",
  "figFrom": "Step 4 — Height Above Drainage"
 },
 "w08-q26": {
  "lab": 7,
  "step": "Step 5 — Flood Every Return Period",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-raster-to-polygon.png",
  "alt": "The Raster to Polygon dialog: Input raster flood_%Value%; Field VALUE; Output polygon features floodpoly_%Value%; Simplify polygons unchecked; Create multipart features checked; Maximum vertices per polygon feature empty.",
  "figFrom": "Step 5 — Flood Every Return Period"
 },
 "w08-q27": {
  "lab": 7,
  "step": "Step 1 — Your Own Flow",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-rating.svg",
  "alt": "The gage's rating curve: gage height in feet against discharge in cubic feet per second, a solid curve from 3.42 ft at almost no flow to 8.00 ft at 2,150 ft³/s, then a dashed extension. Five orange points mark FEMA's flows: 10-year 1,475 ft³/s at 7.11 ft, 25-year 1,810 at 7.58, 50-year 2,065 at 7.90, 100-year 2,325 at 8.21 and 500-year 2,935 at 8.89, the last two on the dashed extension. A green dashed line at 3.20 ft marks the rating's zero-flow offset, from which h is measured.",
  "figFrom": "Step 1 — Your Own Flow"
 },
 "w08-q28": {
  "lab": 7,
  "step": "Step 1 — Your Own Flow",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-rating.svg",
  "alt": "The gage's rating curve: gage height in feet against discharge in cubic feet per second, a solid curve from 3.42 ft at almost no flow to 8.00 ft at 2,150 ft³/s, then a dashed extension. Five orange points mark FEMA's flows: 10-year 1,475 ft³/s at 7.11 ft, 25-year 1,810 at 7.58, 50-year 2,065 at 7.90, 100-year 2,325 at 8.21 and 500-year 2,935 at 8.89, the last two on the dashed extension. A green dashed line at 3.20 ft marks the rating's zero-flow offset, from which h is measured.",
  "figFrom": "Step 1 — Your Own Flow"
 },
 "w08-q29": {
  "lab": 7,
  "step": "Background",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-profile.svg",
  "alt": "Two measured panels. Top: the Provo River's long profile, falling from about 1,477 m at the mouth of Provo Canyon to about 1,367 m at Utah Lake over 17.6 km. A thin blue band 1.53 m thick follows the river line the whole way: the HAND water surface. A dashed orange horizontal line at 1,372.04 m, the 100-year stage elevation at the gage, crosses the river at the gage, so a bathtub at that level covers only the lowest 4.8 km of the river. Bottom: FEMA cross-section C, 123 m long, just upstream of the gage: the ground, FEMA's 1% water surface at 1,373.49 m as a dashed green line, and blue bars where HAND floods at h = 1.53 m; HAND floods about 95 m of the section, FEMA about 105 m.",
  "figFrom": "Background"
 },
 "w08-q30": {
  "lab": 7,
  "step": "Background",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-profile.svg",
  "alt": "Two measured panels. Top: the Provo River's long profile, falling from about 1,477 m at the mouth of Provo Canyon to about 1,367 m at Utah Lake over 17.6 km. A thin blue band 1.53 m thick follows the river line the whole way: the HAND water surface. A dashed orange horizontal line at 1,372.04 m, the 100-year stage elevation at the gage, crosses the river at the gage, so a bathtub at that level covers only the lowest 4.8 km of the river. Bottom: FEMA cross-section C, 123 m long, just upstream of the gage: the ground, FEMA's 1% water surface at 1,373.49 m as a dashed green line, and blue bars where HAND floods at h = 1.53 m; HAND floods about 95 m of the section, FEMA about 105 m.",
  "figFrom": "Background"
 },
 "w08-q31": {
  "lab": 7,
  "step": "Step 6 — Count and Compare",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-spatial-join.png",
  "alt": "The Spatial Join tool in the Geoprocessing pane: Target Features Floods; Join Features Buildings with Join Count Field Name Join_Count; Output Feature Class Floods_Buildings; Join Operation Join one to one; Keep all target features checked; Match Option Intersect; Search Radius empty, in Meters; Fields and Attribute Matching collapsed.",
  "figFrom": "Step 6 — Count and Compare"
 },
 "w08-q32": {
  "lab": 7,
  "step": "Step 6 — Count and Compare",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-spatial-join.png",
  "alt": "The Spatial Join tool in the Geoprocessing pane: Target Features Floods; Join Features Buildings with Join Count Field Name Join_Count; Output Feature Class Floods_Buildings; Join Operation Join one to one; Keep all target features checked; Match Option Intersect; Search Radius empty, in Meters; Fields and Attribute Matching collapsed.",
  "figFrom": "Step 6 — Count and Compare"
 },
 "w08-q33": {
  "lab": 7,
  "step": "Step 5 — Flood Every Return Period",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-iterate-field-values.png",
  "alt": "The Iterate Field Values dialog: Input Table Stage_Table; Field H_CM; Data Type String; Unique Values checked; Skip Null Values unchecked; Null Value 0.",
  "figFrom": "Step 5 — Flood Every Return Period"
 },
 "w08-q38": {
  "lab": 7,
  "step": "Step 3 — Find the River",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-model-step3a.png",
  "alt": "The part of the HAND Builder model that finds stream cells: Flow_Direction into Flow Accumulation, which makes Flow_Accumulation; Flow_Accumulation and Threshold, marked P, into Raster Calculator, which makes Stream_Cells.",
  "figFrom": "Step 3 — Find the River"
 },
 "w08-q39": {
  "lab": 7,
  "step": "Step 5 — Flood Every Return Period",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-raster-to-polygon.png",
  "alt": "The Raster to Polygon dialog: Input raster flood_%Value%; Field VALUE; Output polygon features floodpoly_%Value%; Simplify polygons unchecked; Create multipart features checked; Maximum vertices per polygon feature empty.",
  "figFrom": "Step 5 — Flood Every Return Period"
 },
 "w08-q40": {
  "lab": 7,
  "step": "Step 1 — Your Own Flow",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-rating.svg",
  "alt": "The gage's rating curve: gage height in feet against discharge in cubic feet per second, a solid curve from 3.42 ft at almost no flow to 8.00 ft at 2,150 ft³/s, then a dashed extension. Five orange points mark FEMA's flows: 10-year 1,475 ft³/s at 7.11 ft, 25-year 1,810 at 7.58, 50-year 2,065 at 7.90, 100-year 2,325 at 8.21 and 500-year 2,935 at 8.89, the last two on the dashed extension. A green dashed line at 3.20 ft marks the rating's zero-flow offset, from which h is measured.",
  "figFrom": "Step 1 — Your Own Flow"
 },
 "w08-q41": {
  "lab": 7,
  "step": "Step 1 — Your Own Flow",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-rating.svg",
  "alt": "The gage's rating curve: gage height in feet against discharge in cubic feet per second, a solid curve from 3.42 ft at almost no flow to 8.00 ft at 2,150 ft³/s, then a dashed extension. Five orange points mark FEMA's flows: 10-year 1,475 ft³/s at 7.11 ft, 25-year 1,810 at 7.58, 50-year 2,065 at 7.90, 100-year 2,325 at 8.21 and 500-year 2,935 at 8.89, the last two on the dashed extension. A green dashed line at 3.20 ft marks the rating's zero-flow offset, from which h is measured.",
  "figFrom": "Step 1 — Your Own Flow"
 },
 "w08-q42": {
  "lab": 7,
  "step": "Step 1 — Your Own Flow",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-rating.svg",
  "alt": "The gage's rating curve: gage height in feet against discharge in cubic feet per second, a solid curve from 3.42 ft at almost no flow to 8.00 ft at 2,150 ft³/s, then a dashed extension. Five orange points mark FEMA's flows: 10-year 1,475 ft³/s at 7.11 ft, 25-year 1,810 at 7.58, 50-year 2,065 at 7.90, 100-year 2,325 at 8.21 and 500-year 2,935 at 8.89, the last two on the dashed extension. A green dashed line at 3.20 ft marks the rating's zero-flow offset, from which h is measured.",
  "figFrom": "Step 1 — Your Own Flow"
 },
 "w08-q43": {
  "lab": 7,
  "step": "Background",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-profile.svg",
  "alt": "Two measured panels. Top: the Provo River's long profile, falling from about 1,477 m at the mouth of Provo Canyon to about 1,367 m at Utah Lake over 17.6 km. A thin blue band 1.53 m thick follows the river line the whole way: the HAND water surface. A dashed orange horizontal line at 1,372.04 m, the 100-year stage elevation at the gage, crosses the river at the gage, so a bathtub at that level covers only the lowest 4.8 km of the river. Bottom: FEMA cross-section C, 123 m long, just upstream of the gage: the ground, FEMA's 1% water surface at 1,373.49 m as a dashed green line, and blue bars where HAND floods at h = 1.53 m; HAND floods about 95 m of the section, FEMA about 105 m.",
  "figFrom": "Background"
 },
 "w08-q44": {
  "lab": 7,
  "step": "Step 6 — Count and Compare",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-spatial-join.png",
  "alt": "The Spatial Join tool in the Geoprocessing pane: Target Features Floods; Join Features Buildings with Join Count Field Name Join_Count; Output Feature Class Floods_Buildings; Join Operation Join one to one; Keep all target features checked; Match Option Intersect; Search Radius empty, in Meters; Fields and Attribute Matching collapsed.",
  "figFrom": "Step 6 — Count and Compare"
 },
 "w08-q45": {
  "lab": 7,
  "step": "Step 6 — Count and Compare",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-spatial-join.png",
  "alt": "The Spatial Join tool in the Geoprocessing pane: Target Features Floods; Join Features Buildings with Join Count Field Name Join_Count; Output Feature Class Floods_Buildings; Join Operation Join one to one; Keep all target features checked; Match Option Intersect; Search Radius empty, in Meters; Fields and Attribute Matching collapsed.",
  "figFrom": "Step 6 — Count and Compare"
 },
 "w08-q46": {
  "lab": 7,
  "step": "Step 6 — Count and Compare",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-07/images/lab07-spatial-join.png",
  "alt": "The Spatial Join tool in the Geoprocessing pane: Target Features Floods; Join Features Buildings with Join Count Field Name Join_Count; Output Feature Class Floods_Buildings; Join Operation Join one to one; Keep all target features checked; Match Option Intersect; Search Radius empty, in Meters; Fields and Attribute Matching collapsed.",
  "figFrom": "Step 6 — Count and Compare"
 },
 "w09-q41": {
  "lab": 8,
  "step": "Step 0 — Set Up the Project",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-environments.png",
  "alt": "The model's Environments dialog, searched for \"extent\": Extent set from True_DEM, Top 40.2665, Left -111.6761, Right -111.5736, Bottom 40.2027 in GCS North American 1983; Current Workspace Lab08.gdb; Display Segment Names empty; Output Coordinate System empty; Cell Size 30; Mask empty; Cell Alignment Default; Snap Raster True_DEM.",
  "figFrom": "Step 0 — Set Up the Project"
 },
 "w09-q42": {
  "lab": 8,
  "step": "Step 0 — Set Up the Project",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-environments.png",
  "alt": "The model's Environments dialog, searched for \"extent\": Extent set from True_DEM, Top 40.2665, Left -111.6761, Right -111.5736, Bottom 40.2027 in GCS North American 1983; Current Workspace Lab08.gdb; Display Segment Names empty; Output Coordinate System empty; Cell Size 30; Mask empty; Cell Alignment Default; Snap Raster True_DEM.",
  "figFrom": "Step 0 — Set Up the Project"
 },
 "w09-q43": {
  "lab": 8,
  "step": "Step 3 — Build the Thiessen Surface",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-thiessen-polygons.png",
  "alt": "The Create Thiessen Polygons dialog from ModelBuilder: Input Features Sample Points, Output Feature Class Thiessen_Polygons, Output Fields All fields.",
  "figFrom": "Step 3 — Build the Thiessen Surface"
 },
 "w09-q44": {
  "lab": 8,
  "step": "Step 3 — Build the Thiessen Surface",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-polygon-to-raster.png",
  "alt": "The Polygon to Raster dialog from ModelBuilder: Input Features Thiessen_Polygons, Value field RASTERVALU, Output Raster Dataset Thiessen_Surface, Cell assignment type Cell center, Priority field NONE, Cellsize 30, Build raster attribute table checked.",
  "figFrom": "Step 3 — Build the Thiessen Surface"
 },
 "w09-q45": {
  "lab": 8,
  "step": "Step 3 — Build the Thiessen Surface",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-polygon-to-raster.png",
  "alt": "The Polygon to Raster dialog from ModelBuilder: Input Features Thiessen_Polygons, Value field RASTERVALU, Output Raster Dataset Thiessen_Surface, Cell assignment type Cell center, Priority field NONE, Cellsize 30, Build raster attribute table checked.",
  "figFrom": "Step 3 — Build the Thiessen Surface"
 },
 "w09-q46": {
  "lab": 8,
  "step": "Step 6 — Map the Errors",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-model-step6.png",
  "alt": "One error branch in the model: True_DEM and Thiessen_Surface into Raster Calculator, which makes Error_Thiessen.",
  "figFrom": "Step 6 — Map the Errors"
 },
 "w09-q47": {
  "lab": 8,
  "step": "Step 1 — Look at the Service",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-service-raster-info.png",
  "alt": "The service layer's Properties, Source page: Data Type Raster, Location the 3DEP ImageServer URL, Vertical Units Meter; Raster Information: Columns 40075015, Rows 20498394, 1 band, Cell Size X 1 and Y 1, Uncompressed Size 747.13 TB, Format Image Service, Source Type Elevation, Pixel Type unsigned char, Pixel Depth 8 Bit.",
  "figFrom": "Step 1 — Look at the Service"
 },
 "w09-q48": {
  "lab": 8,
  "step": "Step 1 — Look at the Service",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-add-from-path.png",
  "alt": "The Add Data From Path dialog: Path set to https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer and Service type An ArcGIS Server Web Service.",
  "figFrom": "Step 1 — Look at the Service"
 },
 "w09-q49": {
  "lab": 8,
  "step": "Step 8 — Test the Choices",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-tool-dialog.png",
  "alt": "The model as a tool in a floating Geoprocessing pane, titled Interpolation Explorer, set up for run 5 with the example BYU ID: Sample Points Sample_Points_2500; IDW Power 3.225; Semivariogram Ordinary, Spherical, with Lag size, Major range, Partial sill and Nugget empty; outputs RMSE_IDW_mypower, RMSE_Kriging_mypower, RMSE_Thiessen_mypower, Error_IDW_mypower, Error_Kriging_mypower and Error_Thiessen_mypower.",
  "figFrom": "Step 8 — Test the Choices"
 },
 "w09-q50": {
  "lab": 8,
  "step": "Step 8 — Test the Choices",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-tool-dialog.png",
  "alt": "The model as a tool in a floating Geoprocessing pane, titled Interpolation Explorer, set up for run 5 with the example BYU ID: Sample Points Sample_Points_2500; IDW Power 3.225; Semivariogram Ordinary, Spherical, with Lag size, Major range, Partial sill and Nugget empty; outputs RMSE_IDW_mypower, RMSE_Kriging_mypower, RMSE_Thiessen_mypower, Error_IDW_mypower, Error_Kriging_mypower and Error_Thiessen_mypower.",
  "figFrom": "Step 8 — Test the Choices"
 },
 "w09-q53": {
  "lab": 8,
  "step": "Step 7 — Compute the RMSE",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-calculate-field.png",
  "alt": "The Calculate Field dialog from ModelBuilder: Input Table RMSE_Thiessen, Field Name RMSE with a warning that it is a new field, Field Type Double (64-bit floating point), Expression Type Python, Fields list OBJECTID, OBJECTID_1, COUNT, AREA, MEAN, and the expression RMSE = math.sqrt(!MEAN!).",
  "figFrom": "Step 7 — Compute the RMSE"
 },
 "w09-q54": {
  "lab": 8,
  "step": "Step 8 — Test the Choices",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-tool-dialog.png",
  "alt": "The model as a tool in a floating Geoprocessing pane, titled Interpolation Explorer, set up for run 5 with the example BYU ID: Sample Points Sample_Points_2500; IDW Power 3.225; Semivariogram Ordinary, Spherical, with Lag size, Major range, Partial sill and Nugget empty; outputs RMSE_IDW_mypower, RMSE_Kriging_mypower, RMSE_Thiessen_mypower, Error_IDW_mypower, Error_Kriging_mypower and Error_Thiessen_mypower.",
  "figFrom": "Step 8 — Test the Choices"
 },
 "w09-q55": {
  "lab": 8,
  "step": "Step 8 — Test the Choices",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-tool-dialog.png",
  "alt": "The model as a tool in a floating Geoprocessing pane, titled Interpolation Explorer, set up for run 5 with the example BYU ID: Sample Points Sample_Points_2500; IDW Power 3.225; Semivariogram Ordinary, Spherical, with Lag size, Major range, Partial sill and Nugget empty; outputs RMSE_IDW_mypower, RMSE_Kriging_mypower, RMSE_Thiessen_mypower, Error_IDW_mypower, Error_Kriging_mypower and Error_Thiessen_mypower.",
  "figFrom": "Step 8 — Test the Choices"
 },
 "w09-q56": {
  "lab": 8,
  "step": "Step 8 — Test the Choices",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-tool-dialog.png",
  "alt": "The model as a tool in a floating Geoprocessing pane, titled Interpolation Explorer, set up for run 5 with the example BYU ID: Sample Points Sample_Points_2500; IDW Power 3.225; Semivariogram Ordinary, Spherical, with Lag size, Major range, Partial sill and Nugget empty; outputs RMSE_IDW_mypower, RMSE_Kriging_mypower, RMSE_Thiessen_mypower, Error_IDW_mypower, Error_Kriging_mypower and Error_Thiessen_mypower.",
  "figFrom": "Step 8 — Test the Choices"
 },
 "w09-q57": {
  "lab": 8,
  "step": "Step 6 — Map the Errors",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-rc-error.png",
  "alt": "The Raster Calculator dialog from ModelBuilder, widened: the Rasters list shows Thiessen_Surface, IDW_Surface, Kriging_Surface, Output variance of prediction raster and IDW Power, with True_DEM further down the list; the expression reads \"%True_DEM%\" - \"%Thiessen_Surface%\"; Output raster Error_Thiessen.",
  "figFrom": "Step 6 — Map the Errors"
 },
 "w09-q58": {
  "lab": 8,
  "step": "Step 7 — Compute the RMSE",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-zonal-table.png",
  "alt": "The Zonal Statistics as Table dialog from ModelBuilder: Input Raster or Feature Zone Data Study_Area, Zone Field OBJECTID, Input Value Raster SqError_Thiessen, Output Table RMSE_Thiessen, Ignore NoData in Calculations checked, Statistics Type Mean, Calculate Circular Statistics and Process as Multidimensional unchecked, Output Join Layer empty.",
  "figFrom": "Step 7 — Compute the RMSE"
 },
 "w09-q59": {
  "lab": 8,
  "step": "Step 2 — Choose the Sample Points",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-model-step2.png",
  "alt": "The model after Step 2: Sample Points, marked P, into Create Thiessen Polygons, not yet filled in.",
  "figFrom": "Step 2 — Choose the Sample Points"
 },
 "w09-q60": {
  "lab": 8,
  "step": "Step 7 — Compute the RMSE",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-08/images/lab08-zonal-table.png",
  "alt": "The Zonal Statistics as Table dialog from ModelBuilder: Input Raster or Feature Zone Data Study_Area, Zone Field OBJECTID, Input Value Raster SqError_Thiessen, Output Table RMSE_Thiessen, Ignore NoData in Calculations checked, Statistics Type Mean, Calculate Circular Statistics and Process as Multidimensional unchecked, Output Join Layer empty.",
  "figFrom": "Step 7 — Compute the RMSE"
 },
 "w10-q39": {
  "lab": 9,
  "step": "Step 4 — Keep the Plain Points",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-erase.png",
  "alt": "The Erase dialog from ModelBuilder, with a banner suggesting Pairwise Erase: Input Features Points_Values, Erase Features Butte_Boundary:1, Output Feature Class Plain_Points.",
  "figFrom": "Step 4 — Keep the Plain Points"
 },
 "w10-q40": {
  "lab": 9,
  "step": "Step 4 — Keep the Plain Points",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-erase.png",
  "alt": "The Erase dialog from ModelBuilder, with a banner suggesting Pairwise Erase: Input Features Points_Values, Erase Features Butte_Boundary:1, Output Feature Class Plain_Points.",
  "figFrom": "Step 4 — Keep the Plain Points"
 },
 "w10-q41": {
  "lab": 9,
  "step": "Background",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-big-southern-butte-photo.jpg",
  "alt": "Ground-level photograph of Big Southern Butte, a broad dome rising above the flat Snake River Plain with mountains on the horizon",
  "figFrom": "Background"
 },
 "w10-q42": {
  "lab": 9,
  "step": "Step 1 — Project the DEM",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-project-raster.png",
  "alt": "The Project Raster dialog from ModelBuilder: Input Raster BigSouthernButte_DEM.tif, Output Raster Dataset DEM_UTM, Output Coordinate System NAD_1983_UTM_Zone_12N, Geographic Transformation empty, Resampling Technique Bilinear interpolation, Output Cell Size X 10 and Y 10, Registration Point empty.",
  "figFrom": "Step 1 — Project the DEM"
 },
 "w10-q43": {
  "lab": 9,
  "step": "Step 7 — Compute Height and Volume",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-rc-height.png",
  "alt": "The Raster Calculator dialog from ModelBuilder: the Rasters list shows DEM_UTM, BigSouthernButte_DEM.tif, Number of Points, Plain_Surface and DEM_Butte; the expression reads \"%DEM_Butte%\" - \"%Plain_Butte%\"; Output raster Height_Above_Plain.",
  "figFrom": "Step 7 — Compute Height and Volume"
 },
 "w10-q44": {
  "lab": 9,
  "step": "Step 0 — Set Up the Project",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-environments.png",
  "alt": "Rows of the model's Environments dialog, gathered from three views of it: Current Workspace and Scratch Workspace Lab09.gdb; Output Coordinate System empty; Cell Size 10; Mask empty; Snap Raster DEM_UTM; and Random Number Generator with Seed 1 and Generator ACM collected algorithm 599.",
  "figFrom": "Step 0 — Set Up the Project"
 },
 "w10-q45": {
  "lab": 9,
  "step": "Step 8 — Add Up the Volume",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-zonal.png",
  "alt": "The Zonal Statistics dialog from ModelBuilder: Input Raster or Feature Zone Data Butte_Boundary:1, Zone Field OBJECTID, Input Value Raster Volume_Cell, Output Raster Butte_Volume, Statistics Type Sum, Ignore NoData in Calculations checked, Process as Multidimensional unchecked.",
  "figFrom": "Step 8 — Add Up the Volume"
 },
 "w10-q46": {
  "lab": 9,
  "step": "Step 9 — Two More Runs"
 },
 "w10-q47": {
  "lab": 9,
  "step": "Step 9 — Two More Runs",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-example-map-baseline.png",
  "alt": "Example baseline layout titled \"Big Southern Butte: About 5.1 Cubic Kilometers Above the Plain\": the height of the butte above the rebuilt plain inside the black reference outline, over a gray hillshade, in classes from pale yellow (0 to 50 m) at the edges through orange to dark red (600 to 750 m) at the two summit lobes. Below, an Idaho locator with an orange dot, a legend, north arrow, a scale bar in kilometers, and a text box: 5.145 cubic km inside the 28.03 sq km outline, tallest cell 729 m above the plain, mean height 183.5 m.",
  "figFrom": "Example Maps"
 },
 "w10-q48": {
  "lab": 9,
  "step": "Step 8 — Add Up the Volume",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-tool-dialog.png",
  "alt": "The model as a tool in the Geoprocessing pane, titled Butte Volume: Number of Points, Long, 1000; Butte_Boundary; BigSouthernButte_DEM.tif; then the outputs Plain_Points, Height_Above_Plain and Butte_Volume, each with a warning icon because those datasets already exist.",
  "figFrom": "Step 8 — Add Up the Volume"
 },
 "w10-q53": {
  "lab": 9,
  "step": "Step 1 — Project the DEM",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-project-raster.png",
  "alt": "The Project Raster dialog from ModelBuilder: Input Raster BigSouthernButte_DEM.tif, Output Raster Dataset DEM_UTM, Output Coordinate System NAD_1983_UTM_Zone_12N, Geographic Transformation empty, Resampling Technique Bilinear interpolation, Output Cell Size X 10 and Y 10, Registration Point empty.",
  "figFrom": "Step 1 — Project the DEM"
 },
 "w10-q54": {
  "lab": 9,
  "step": "Step 4 — Keep the Plain Points",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-erase.png",
  "alt": "The Erase dialog from ModelBuilder, with a banner suggesting Pairwise Erase: Input Features Points_Values, Erase Features Butte_Boundary:1, Output Feature Class Plain_Points.",
  "figFrom": "Step 4 — Keep the Plain Points"
 },
 "w10-q55": {
  "lab": 9,
  "step": "Step 5 — Rebuild the Plain",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-idw.png",
  "alt": "The IDW dialog from ModelBuilder: Input point features Plain_Points, Z value field RASTERVALU, Output raster Plain_Surface with a warning icon, Output cell size 10, Power 2, Search radius Variable with Number of points 12 and Maximum distance empty, Input barrier polyline features empty.",
  "figFrom": "Step 5 — Rebuild the Plain"
 },
 "w10-q56": {
  "lab": 9,
  "step": "Step 8 — Add Up the Volume",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-zonal.png",
  "alt": "The Zonal Statistics dialog from ModelBuilder: Input Raster or Feature Zone Data Butte_Boundary:1, Zone Field OBJECTID, Input Value Raster Volume_Cell, Output Raster Butte_Volume, Statistics Type Sum, Ignore NoData in Calculations checked, Process as Multidimensional unchecked.",
  "figFrom": "Step 8 — Add Up the Volume"
 },
 "w10-q57": {
  "lab": 9,
  "step": "Step 7 — Compute Height and Volume",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-rc-volume.png",
  "alt": "The Raster Calculator (2) dialog: the expression reads \"%Height_Above_Plain%\" * 10 * 10 / (1000 ** 3); Output raster Volume_Cell.",
  "figFrom": "Step 7 — Compute Height and Volume"
 },
 "w10-q58": {
  "lab": 9,
  "step": "Step 8 — Add Up the Volume",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-tool-dialog.png",
  "alt": "The model as a tool in the Geoprocessing pane, titled Butte Volume: Number of Points, Long, 1000; Butte_Boundary; BigSouthernButte_DEM.tif; then the outputs Plain_Points, Height_Above_Plain and Butte_Volume, each with a warning icon because those datasets already exist.",
  "figFrom": "Step 8 — Add Up the Volume"
 },
 "w10-q59": {
  "lab": 9,
  "step": "Step 9 — Two More Runs",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-big-southern-butte-photo.jpg",
  "alt": "Ground-level photograph of Big Southern Butte, a broad dome rising above the flat Snake River Plain with mountains on the horizon",
  "figFrom": "Background"
 },
 "w10-q60": {
  "lab": 9,
  "step": "Step 2 — Draw the Sampling Ring",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-09/images/lab09-buffer.png",
  "alt": "The Buffer dialog from ModelBuilder, with a banner suggesting Pairwise Buffer: Input Features Butte_Boundary, Output Feature Class Points_Boundary, Distance 1500 Meters, Side Type Full, Method Planar, Dissolve Type Dissolve all output features into a single feature.",
  "figFrom": "Step 2 — Draw the Sampling Ring"
 },
 "w11-q38": {
  "lab": 10,
  "step": "Step 7 — Run the Tool",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-tool-dialog.png",
  "alt": "The Power Line Route tool in the Geoprocessing pane: Slope_Weight 1; Line_Weight 1; Route Route_Base; Accumulated_Cost Accumulated_Cost_Base; Cost_Surface Cost_Surface_Base; a yellow warning beside each output because a dataset of that name already exists.",
  "figFrom": "Step 7 — Run the Tool"
 },
 "w11-q39": {
  "lab": 10,
  "step": "Step 2 — Compute Slope",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-slope.png",
  "alt": "The Slope dialog with a banner suggesting the Surface Parameters tool: Input raster Elevation.tif; Output raster Slope_Degrees; Output measurement Degree; Method Planar; Z factor 1; Target device for analysis GPU then CPU.",
  "figFrom": "Step 2 — Compute Slope"
 },
 "w11-q40": {
  "lab": 10,
  "step": "Step 3 — Measure Distances",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-distance-roads.png",
  "alt": "The Distance Accumulation dialog: Input Raster or Feature Sources Major_Roads; Output Distance Accumulation Raster Road_Distance; Input Raster or Feature Barriers, Input Surface Raster, Input Cost Raster and Output Back Direction Raster empty; Distance Method Planar; four optional groups collapsed.",
  "figFrom": "Step 3 — Measure Distances"
 },
 "w11-q41": {
  "lab": 10,
  "step": "Step 5 — Build the Cost",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-cost-calc.png",
  "alt": "The Raster Calculator dialog, widened so the expression fits on one line: %Slope_Weight% * \"%Slope_Score%\" + \"%Road_Score%\" + \"%City_Score%\" + %Line_Weight% * \"%Line_Score%\"; Output raster Cost_Surface, with a warning that the dataset already exists.",
  "figFrom": "Step 5 — Build the Cost"
 },
 "w11-q42": {
  "lab": 10,
  "step": "Step 5 — Build the Cost",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-cost-calc.png",
  "alt": "The Raster Calculator dialog, widened so the expression fits on one line: %Slope_Weight% * \"%Slope_Score%\" + \"%Road_Score%\" + \"%City_Score%\" + %Line_Weight% * \"%Line_Score%\"; Output raster Cost_Surface, with a warning that the dataset already exists.",
  "figFrom": "Step 5 — Build the Cost"
 },
 "w11-q43": {
  "lab": 10,
  "step": "Step 0 — Set Up the Project",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-environments.png",
  "alt": "The PowerLineRoute model's Environments dialog: Current Workspace and Scratch Workspace Lab10.gdb; Output Coordinate System shown as its full definition beginning PROJCRS with NAD_1983_UTM_Zone_12N; Extent with Top 4489350, Left 410340, Right 461910 and Bottom 4425630 in NAD 1983 UTM Zone 12N; Parallel Processing collapsed; under Raster Analysis, Cell Size Elevation.tif, Cell Size Projection Method Convert units, Mask empty, Cell Alignment Default, Snap Raster Elevation.tif.",
  "figFrom": "Step 0 — Set Up the Project"
 },
 "w11-q44": {
  "lab": 10,
  "step": "Step 7 — Run the Tool",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-tool-dialog.png",
  "alt": "The Power Line Route tool in the Geoprocessing pane: Slope_Weight 1; Line_Weight 1; Route Route_Base; Accumulated_Cost Accumulated_Cost_Base; Cost_Surface Cost_Surface_Base; a yellow warning beside each output because a dataset of that name already exists.",
  "figFrom": "Step 7 — Run the Tool"
 },
 "w11-q47": {
  "lab": 10,
  "step": "Step 1 — Select the Layers",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-select-roads.png",
  "alt": "The Select dialog: Input Features Roads; Output Feature Class Major_Roads; Expression with SQL Editor on, reading DOT_FCLASS IN ('Interstate', 'Other Freeway', 'Principal Arterial'), and a check mark with The SQL expression is valid.",
  "figFrom": "Step 1 — Select the Layers"
 },
 "w11-q48": {
  "lab": 10,
  "step": "Step 3 — Measure Distances",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-distance-roads.png",
  "alt": "The Distance Accumulation dialog: Input Raster or Feature Sources Major_Roads; Output Distance Accumulation Raster Road_Distance; Input Raster or Feature Barriers, Input Surface Raster, Input Cost Raster and Output Back Direction Raster empty; Distance Method Planar; four optional groups collapsed.",
  "figFrom": "Step 3 — Measure Distances"
 },
 "w11-q49": {
  "lab": 10,
  "step": "Step 8 — Test the Weights",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-example-map-scenario.png",
  "alt": "Example scenario layout titled \"What Moves the Route? Three Line Weights\": the same base with three routes, the baseline at Line_Weight 1 (55.72 km, red), the example personal run at Line_Weight 0.445 (54.94 km, cyan) and Line_Weight 0 (53.70 km, purple), which leaves the existing lines and runs nearer the straight line; a text box says what changed.",
  "figFrom": "Example Maps"
 },
 "w11-q50": {
  "lab": 10,
  "step": "Step 8 — Test the Weights",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-example-map-scenario.png",
  "alt": "Example scenario layout titled \"What Moves the Route? Three Line Weights\": the same base with three routes, the baseline at Line_Weight 1 (55.72 km, red), the example personal run at Line_Weight 0.445 (54.94 km, cyan) and Line_Weight 0 (53.70 km, purple), which leaves the existing lines and runs nearer the straight line; a text box says what changed.",
  "figFrom": "Example Maps"
 },
 "w11-q51": {
  "lab": 10,
  "step": "Step 5 — Build the Cost",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-cost-calc.png",
  "alt": "The Raster Calculator dialog, widened so the expression fits on one line: %Slope_Weight% * \"%Slope_Score%\" + \"%Road_Score%\" + \"%City_Score%\" + %Line_Weight% * \"%Line_Score%\"; Output raster Cost_Surface, with a warning that the dataset already exists.",
  "figFrom": "Step 5 — Build the Cost"
 },
 "w11-q52": {
  "lab": 10,
  "step": "Step 4 — Score the Factors",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-reclassify-city.png",
  "alt": "The Reclassify dialog: Input raster City_Distance; Reclass field VALUE; rows 0 to 1000 new 10, 1000 to 2000 new 8, 2000 to 3000 new 6, 3000 to 4000 new 4, 4000 to 5000 new 2, 5000 to 100000 new 1, then NODATA to NODATA; Output raster City_Score; Change missing values to NoData unchecked.",
  "figFrom": "Step 4 — Score the Factors"
 },
 "w11-q53": {
  "lab": 10,
  "step": "Step 4 — Score the Factors",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-reclassify-city.png",
  "alt": "The Reclassify dialog: Input raster City_Distance; Reclass field VALUE; rows 0 to 1000 new 10, 1000 to 2000 new 8, 2000 to 3000 new 6, 3000 to 4000 new 4, 4000 to 5000 new 2, 5000 to 100000 new 1, then NODATA to NODATA; Output raster City_Score; Change missing values to NoData unchecked.",
  "figFrom": "Step 4 — Score the Factors"
 },
 "w11-q54": {
  "lab": 10,
  "step": "Step 6 — Route the Line",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-10/images/lab10-distance-route.png",
  "alt": "The Distance Accumulation dialog for the route: Input Raster or Feature Sources Source_Point; Output Distance Accumulation Raster Accumulated_Cost; Input Raster or Feature Barriers Major_Lakes; Input Surface Raster empty; Input Cost Raster Cost_Surface; Output Back Direction Raster Back_Direction; Distance Method Planar.",
  "figFrom": "Step 6 — Route the Line"
 },
 "w12-q26": {
  "lab": 11,
  "step": "Step 0 — Set Up the Project",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-environments.png",
  "alt": "The FireResponseCoverage model's Environments dialog: Current Workspace and Scratch Workspace Lab11.gdb; Output Coordinate System NAD_1983_UTM_Zone_12N; Geographic Transformations empty; Processing Extent with its X and Y Extent collapsed; Parallel Processing fields empty.",
  "figFrom": "Step 0 — Set Up the Project"
 },
 "w12-q27": {
  "lab": 11,
  "step": "Step 3 — Add the Stations",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-add-locations.png",
  "alt": "The Add Locations dialog: Input Network Analysis Layer Service Area; Sub Layer Facilities; Input Locations Fire_Stations; Field Mappings Use Geometry with the Name property mapped to the NAME field; Append to Existing Locations checked; Snap to Network unchecked; Advanced expanded with Search Tolerance 5000 Meters and Sort Field empty.",
  "figFrom": "Step 3 — Add the Stations"
 },
 "w12-q28": {
  "lab": 11,
  "step": "Step 4 — Solve and Export",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-select-data.png",
  "alt": "The Select Data dialog: Input Data Element Service Area (3), the solved layer; Child Data Element Polygons.",
  "figFrom": "Step 4 — Solve and Export"
 },
 "w12-q29": {
  "lab": 11,
  "step": "Background",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-study-area.png",
  "alt": "A map of Utah County: the road network in gray with highways darker, the 42 fire stations as red dots strung along the Wasatch Front from Lehi to Santaquin and out to Eagle Mountain and Cedar Fort, and the Census blocks shaded by population density from pale yellow to dark red, densest in Provo, Orem and the cities along I-15; the county outline in black, Utah Lake unshaded in the middle.",
  "figFrom": "Background"
 },
 "w12-q30": {
  "lab": 11,
  "step": "Step 5 — Count the People Outside",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-select-by-location.png",
  "alt": "The Select Layer By Location dialog: Input Features Blocks_Net; Relationship Have their center in; Selecting Features Served_Area; Search Distance empty, Meters; Selection Type New selection; Invert Spatial Relationship checked.",
  "figFrom": "Step 5 — Count the People Outside"
 },
 "w12-q31": {
  "lab": 11,
  "step": "Step 5 — Count the People Outside",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-select-by-location.png",
  "alt": "The Select Layer By Location dialog: Input Features Blocks_Net; Relationship Have their center in; Selecting Features Served_Area; Search Distance empty, Meters; Selection Type New selection; Invert Spatial Relationship checked.",
  "figFrom": "Step 5 — Count the People Outside"
 },
 "w12-q32": {
  "lab": 11,
  "step": "Step 6 — Compare the Straight Line",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-buffer.png",
  "alt": "The Buffer dialog, with a banner suggesting the Pairwise Buffer tool: Input Features Fire_Stations:1; Output Feature Class Crow_Area; Distance 3.75 Kilometers as a Linear Unit; Method Planar; Dissolve Type Dissolve all output features into a single feature.",
  "figFrom": "Step 6 — Compare the Straight Line"
 },
 "w12-q33": {
  "lab": 11,
  "step": "Step 9 — Test the Standard",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-example-map-baseline.png",
  "alt": "Example baseline layout titled \"Fire Response Coverage in Utah County\": imagery with the county outline, the 0 to 4 minute service area in dark blue and the 4 to 8 minute ring in light blue strung along the cities from Lehi to Santaquin, the populated blocks whose center is more than four minutes from a station in orange, and the 42 stations as red dots; a legend, scale bar, north arrow and a text box with the result and the sources.",
  "figFrom": "Example Maps"
 },
 "w12-q34": {
  "lab": 11,
  "step": "Step 8 — Run the Tool",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-run-complete.png",
  "alt": "The completed-run pop-up for Fire Response Coverage (lab11): Started 10:46:23 PM, Completed 10:46:43 PM, an Elapsed Time of 20 seconds; the Tool Path C:\\Ames\\Lab11GUI\\Lab11.atbx\\FireResponseCoverage; a Parameters tab listing Served_Area, Unserved_Blocks and Unserved_Population with their _Base paths in Lab11.gdb, and Cutoff_Minutes 4.",
  "figFrom": "Step 8 — Run the Tool"
 },
 "w12-q36": {
  "lab": 11,
  "step": "Step 5 — Count the People Outside",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-select-by-location.png",
  "alt": "The Select Layer By Location dialog: Input Features Blocks_Net; Relationship Have their center in; Selecting Features Served_Area; Search Distance empty, Meters; Selection Type New selection; Invert Spatial Relationship checked.",
  "figFrom": "Step 5 — Count the People Outside"
 },
 "w12-q37": {
  "lab": 11,
  "step": "Step 6 — Compare the Straight Line",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-buffer.png",
  "alt": "The Buffer dialog, with a banner suggesting the Pairwise Buffer tool: Input Features Fire_Stations:1; Output Feature Class Crow_Area; Distance 3.75 Kilometers as a Linear Unit; Method Planar; Dissolve Type Dissolve all output features into a single feature.",
  "figFrom": "Step 6 — Compare the Straight Line"
 },
 "w12-q38": {
  "lab": 11,
  "step": "Step 2 — Make the Service Area Layer",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-make-service-area.png",
  "alt": "The Make Service Area Analysis Layer dialog: Network Data Source Utah_County_Roads_ND; Layer Name Service Area; Travel Mode empty; Travel Direction Away from facilities; Cutoffs with one row, 4, and an Add another button; Time of Day collapsed; Output Geometry expanded with Output Type Polygons, Polygon Detail Standard, Geometry at Overlaps Dissolve, Geometry at Cutoffs Rings.",
  "figFrom": "Step 2 — Make the Service Area Layer"
 },
 "w12-q39": {
  "lab": 11,
  "step": "Step 8 — Run the Tool",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-tool-dialog.png",
  "alt": "The Fire Response Coverage tool in the Geoprocessing pane: Served_Area Served_Area_Base; Unserved_Blocks Unserved_Blocks_Base; Unserved_Population Unserved_Population_Base, each with a yellow warning triangle because a dataset of that name already exists; Cutoff_Minutes as a one-row list holding 4, with an Add another button; a Run button.",
  "figFrom": "Step 8 — Run the Tool"
 },
 "w12-q40": {
  "lab": 11,
  "step": "Step 3 — Add the Stations",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-add-locations.png",
  "alt": "The Add Locations dialog: Input Network Analysis Layer Service Area; Sub Layer Facilities; Input Locations Fire_Stations; Field Mappings Use Geometry with the Name property mapped to the NAME field; Append to Existing Locations checked; Snap to Network unchecked; Advanced expanded with Search Tolerance 5000 Meters and Sort Field empty.",
  "figFrom": "Step 3 — Add the Stations"
 },
 "w12-q41": {
  "lab": 11,
  "step": "Step 2 — Make the Service Area Layer",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-make-service-area.png",
  "alt": "The Make Service Area Analysis Layer dialog: Network Data Source Utah_County_Roads_ND; Layer Name Service Area; Travel Mode empty; Travel Direction Away from facilities; Cutoffs with one row, 4, and an Add another button; Time of Day collapsed; Output Geometry expanded with Output Type Polygons, Polygon Detail Standard, Geometry at Overlaps Dissolve, Geometry at Cutoffs Rings.",
  "figFrom": "Step 2 — Make the Service Area Layer"
 },
 "w12-q42": {
  "lab": 11,
  "step": "Step 9 — Test the Standard",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-metadata.svg",
  "alt": "Infographic titled \"Reading the metadata: the six questions from CCE 114\", six cards answered for this lab's data. What: a road network of segments joined at junctions, each with minutes to drive it (41,460 edges); 42 fire stations; 10,092 Census blocks with the 2020 count of people, PP_TOTAL. Where: Utah County only, NAD 1983 UTM zone 12N, meters, every layer; the services themselves serve Web Mercator. When: roads updated through September 23, 2026; stations \"Last Update: September 22, 2022\" (the service re-saved March 2026); blocks: Census Day, April 1, 2020; four different dates. Why: roads for cartography and address location and UDOT's linear referencing, \"a network analysis dataset can also be derived\"; stations \"to show the locations\"; blocks: no why. How: minutes \"estimated from the CARTOCODE field and the SPEED_LMT field\", surface streets times 1.5, \"typical network travel, and not the expedited travel of emergency response vehicles\". Who: the Utah Geospatial Resource Center (roads, the network, stations); the U.S. Census Bureau (blocks, published by UGRC); public data under CC BY. An orange footer: the stations layer says Last Update September 22, 2022 and the blocks layer has no description at all; a station opened since 2022 is not in your model, and a block's people are where they slept on April 1, 2020; say what each does to your count and which you would fix first.",
  "figFrom": "Data"
 },
 "w12-q43": {
  "lab": 11,
  "step": "Step 9 — Test the Standard",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-metadata.svg",
  "alt": "Infographic titled \"Reading the metadata: the six questions from CCE 114\", six cards answered for this lab's data. What: a road network of segments joined at junctions, each with minutes to drive it (41,460 edges); 42 fire stations; 10,092 Census blocks with the 2020 count of people, PP_TOTAL. Where: Utah County only, NAD 1983 UTM zone 12N, meters, every layer; the services themselves serve Web Mercator. When: roads updated through September 23, 2026; stations \"Last Update: September 22, 2022\" (the service re-saved March 2026); blocks: Census Day, April 1, 2020; four different dates. Why: roads for cartography and address location and UDOT's linear referencing, \"a network analysis dataset can also be derived\"; stations \"to show the locations\"; blocks: no why. How: minutes \"estimated from the CARTOCODE field and the SPEED_LMT field\", surface streets times 1.5, \"typical network travel, and not the expedited travel of emergency response vehicles\". Who: the Utah Geospatial Resource Center (roads, the network, stations); the U.S. Census Bureau (blocks, published by UGRC); public data under CC BY. An orange footer: the stations layer says Last Update September 22, 2022 and the blocks layer has no description at all; a station opened since 2022 is not in your model, and a block's people are where they slept on April 1, 2020; say what each does to your count and which you would fix first.",
  "figFrom": "Data"
 },
 "w12-q44": {
  "lab": 11,
  "step": "Step 5 — Count the People Outside",
  "img": "https://byu-hydroinformatics.github.io/ce414-gis-applications/assignments/lab-11/images/lab11-select-by-location.png",
  "alt": "The Select Layer By Location dialog: Input Features Blocks_Net; Relationship Have their center in; Selecting Features Served_Area; Search Distance empty, Meters; Selection Type New selection; Invert Spatial Relationship checked.",
  "figFrom": "Step 5 — Count the People Outside"
 }
};
})(typeof window !== "undefined" ? window : globalThis);

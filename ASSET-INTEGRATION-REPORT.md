# Portfolio asset integration

Reviewed 83 files in four folders, including the asset root, `New AUTO CAD and  REVIT` (two spaces before REVIT), and its CADD and REVIT subfolders. The inventory contains 15 AutoCAD PNGs, 12 AutoCAD PDFs, 45 Revit images, a two-page certificate PDF, the one-page résumé, eight legacy images or logos, and one AutoCAD plot log. All 15 PDF pages were rendered for review. The legacy artwork and plot log remain local.

The portfolio contains 13 cards, including one résumé entry without matching media. The 12 galleries use 83 original-resolution images and 83 WebP thumbnails, including the two Toposolid views, 12 G2 sheets, three G+2 model views and nine office structural views added after the initial inventory.

## Project assignments

| Portfolio entry | Source images | Source PDFs |
| --- | --- | --- |
| Planning, Elevation & 3D Visualization of a G+2 Residential Building | CADD `1.png` through `12.png`. Ground, first and second floor plans, landscape and furniture plan, front elevations, beam plan and column plan. The rendered elevation is the cover. | CADD `1.pdf` through `12.pdf`, paired by sheet with plots preserved byte for byte. |
| G+2 Residential Building - Complete 2D Architectural & Structural Drafting Set (AutoCAD) | 12 JPEG sheets in the G2 folder, ordered from the ground-floor working plan through the column center-line plan. | None |
| Smart Residential Township Modeling | Résumé entry. The supplied Revit views show individual buildings, office floors or modeling studies. A township or site-wide model has no verified media. | None verified |
| BIM-Based Design & Visualization of a Modern G+2 Residential Building | All nine Revit `05` views. Four renders, two model views, and three elevations. | None |
| Structural Frame & Foundation Study | `000 Screenshot .png`. Structural frame, foundations, and level markers. | None |
| Office Floor Plan Study | `00 Screenshot .png`. Labeled office floor plan with grids and stair cores. | None |
| Multi-storey Balcony Block | `01 Screenshot.png`. Exterior and roof railing model. | None |
| G+2 Building - 3D Architectural & Structural BIM Model (Autodesk Revit) | Three G2 model JPEGs in numbered order, followed by the original Revit exterior model and elevation. | None |
| Residential Building with Stacked Balconies | `03 Screenshot.png` shows the exterior model. `03 Screenshot .png` shows the color-coded floor plan. | None |
| Residence with Central Entrance Stair | All three Revit `04` views. Exterior render, model and elevation. | None |
| Terrace House Model & Documentation | All six Revit `06` views. Exterior render, model, two sections, door and window schedules. | None |
| Multi-storey Office Building Model | All 20 Revit `07` views and both Toposolid site views. Exterior views, furnished cutaways, parking and elevations. | None |
| Multi-Storey Office Building - Structural BIM Framing & Elevation Drawings (Autodesk Revit) | Five numbered drawing sheets and four Revit model screenshots in timestamp order. | None |

No source files had identical SHA-256 hashes. The AutoCAD screenshots `2.1.png`, `9.1.png`, and `10.1.png` repeat the sheet content of `7.png`, `9.png`, and `10.png` at different framing or zoom, so the galleries use one screenshot per sheet. The Revit office set includes alternate viewpoints and framing of the same model. No project images remain unclassified. The two Revit `03` views share a gallery at the portfolio owner's request.

## Certificates

Both pages of the combined PDF name Mahamad Riyaz and identify Karnataka State Electronics Development Corporation Ltd. (KEONICS) as the issuer.

| Page | Verified course | Duration | Signature date |
| --- | --- | --- | --- |
| 1 | Advanced Diploma in Computer Application | 7 September 2023 to 1 September 2024, approximately one year | 13 January 2025 |
| 2 | Tally ERP-9 Level-1 | 3 October 2023 to 1 January 2024, approximately three months | 22 January 2024 |

The résumé lists Tally Prime separately. No supporting file was found for Tally Prime, AutoCAD, Revit, 3ds Max, or NCC. Their existing text remains in the certifications section. The two KEONICS scans contain a portrait, registration and certificate identifiers, and verification QR codes. The original combined PDF remains local and is excluded from the public build. Certificate previews and download links are withheld pending approval or publication-safe copies.

## Implementation and validation

- Updated `index.html` with media, project details, and verified certificate text. Added `project-viewer.js` and `project-viewer.css` for the gallery. The existing stylesheet, animation scripts, 3D background, and contact endpoint were preserved.
- Added public copies in `assets/projects/` and updated `package.json`, `build.js`, `vercel.json`, `.vercelignore`, `.gitignore`, and `README.md` so the public build stages only the portfolio and approved assets. No dependencies were added.
- `npm test` and `npm run build` passed. Asset checks verified image decoding and thumbnail aspect ratios, full-resolution source hashes, and byte-identical PDF copies. The production output excluded private scans and legacy assets.
- Chrome checks against a local HTTP server covered desktop and mobile cards, galleries, keyboard and thumbnail navigation, zoom, PDF open and download, and Escape with focus restoration. CDN-dependent animations and live contact delivery were outside the local verification. No Vercel deployment was performed.
- The source folder has no Git metadata. An index comparison against the pre-edit copy was used for the whitespace check.

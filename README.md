# mæander – desktop build

![license](https://img.shields.io/badge/license-evaluation%20only-red)

**Molecular geometry workbench: angles, planes, overlays, chirality.**

> **Evaluation only, not open source.** The source is public so that you can look at it and try it out. You may not redistribute, modify or reuse it. See [Licence](#licence).

> **This is the evaluation build.** Exporting (Save PNG, Copy image, GIF / chirality GIF, HTML viewer and workbench files) is disabled, and at most two structures can be loaded at once. Hitting a limit shows a notice pointing to the evaluation licence. The built-in demos still work in full. See [Evaluation limits](#evaluation-limits).

![Comparing two structures: Pt complex with Cl overlaid on its Pd/OH analogue, with per-atom shift chart and Δ table](docs/screenshots/substitution.png)

## Screenshots

All pictures come from the built-in demos (**Demo…** menu). The demo structures are synthetic or idealised.

| | |
|---|---|
| ![Ferrocene from a CIF with displacement ellipsoids, ring planes, centroids and the Fe–centroid distance](docs/screenshots/ferrocene-cif.png) | ![cis-PtCl₂(PMe₃)₂ with a fitted plane and measured angles](docs/screenshots/measure.png) |
| **CIF import.** Ferrocene with displacement ellipsoids, symmetry completion, ring planes and centroid distances. | **Measure.** Distances, angles, torsions, τ4/τ5, Σ angles, bond-to-plane and plane-to-plane angles. |
| ![Planar-chiral 1-chloro-2-methylferrocene assigned Rp by Schlögl's rule](docs/screenshots/chirality-planar.png) | ![P-stereogenic phosphine oxide in the standard view, assigned R with CIP priorities](docs/screenshots/chirality-p.png) |
| **Planar chirality.** A substituted ferrocene viewed from the side opposite Fe and assigned *Rp*. | **Stereocentres.** CIP priorities drawn on the atoms, standard view, and an exportable "chirality GIF". |

### Chirality GIFs

**Chirality GIF** (Chirality panel) turns the molecule into the standard viewing direction and draws the priority arrow. It then spins the molecule with its mirror image beside it. These GIFs were exported by the app from the demos.

![Chirality GIF: P-stereogenic phosphine oxide, (R), turned to the standard view with priority 4 pointing away, spinning next to its (S) mirror image](docs/screenshots/chirality-p.gif)

| | |
|---|---|
| ![Chirality GIF: planar-chiral 1-chloro-2-methylferrocene, (Rp) by Schlögl's rule, next to its (Sp) mirror image](docs/screenshots/chirality-planar.gif) | ![Chirality GIF: BINOL viewed along the C1–C1′ axis, (Sa)/(P), next to its (Ra)/(M) mirror image](docs/screenshots/chirality-axial.gif) |
| **Planar chirality.** Ferrocene, *Rp* / *Sp* by Schlögl's rule. | **Axial chirality.** BINOL, *Sa* (*P*) / *Ra* (*M*), viewed along the C1–C1′ axis. |

<details>
<summary>All panels at once (<b>⊞ All options</b>)</summary>

![Every panel of the workbench open at once](docs/screenshots/overview.png)

</details>

## Files
- `index.html`  the whole application (also runs on its own in a browser)
- `main.js`     Electron shell: up to four windows (α β δ θ), relay between windows, tiling, file opening
- `preload.js`  the small bridge between a window and the shell
- `installer.nsi`  NSIS script for the per-user Windows installer
- `build/icon.png` app icon

Run from source (Windows, Node.js 20+):

    npm install
    npm start

Build the installer on Windows (gives the .exe its own icon and version info):

    npm run dist        -> dist\maeander Setup 1.0.0.exe
    npm run portable    -> single portable .exe, no installation

The installer shipped with this project was cross-built on Linux: electron-builder packed the app
(`dist/win-unpacked`), then `makensis installer.nsi` wrapped it. It installs per user
(no admin rights) into %LOCALAPPDATA%\Programs\maeander and is not code-signed, so Windows
SmartScreen will ask once ("More info" -> "Run anyway").

## Evaluation limits

This public build is the **evaluation edition**. To keep it to its licensed purpose — looking at it and trying it out — two things are limited, and each shows a notice that links to the [licence](LICENSE):

- **Export is disabled.** Save PNG, Copy image, GIF and chirality GIF, and the "3D viewer" and "full workbench" HTML files.
- **At most two structures** can be loaded at once. The built-in demos (which use up to two) still work in full.

The desktop build also carries a licence key in a separate file (`preload.js`); if `index.html` is lifted out of the packaged app without it, the app runs in a restricted state. These checks are a **deterrent and a provenance marker, not copy protection** — the source is readable, so a determined person can remove them. They exist to make casual copying break and to keep the licence in view, not to stop a motivated attacker.

## Licence

**mæander Evaluation License 1.0, not open source.** See [`LICENSE`](LICENSE). You may download, install and run mæander only to evaluate and test it. Redistribution (including installers, hosted copies and mirrors), modification, derivative works and commercial use are not permitted without written permission from the copyright holder (lmoor, GitHub: [sluive](https://github.com/sluive)).

Electron, its dependencies and the IBM Plex Sans font (SIL OFL 1.1) keep their own licences.

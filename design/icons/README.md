# App icons

Every product needs an icon; `npm run check` fails without one. `npm run assets:icons`
renders each source here to `public/assets/icons/<slug>.webp` (512 px, clipped to the
site tile, radius 22.5%). Official PNGs are first cropped to their opaque tile, so
store-style artwork with a transparent margin and drop shadow fills the tile like the rest.
Artwork with corners of its own shape (World Clock's disc, the macOS squircles) runs on to the tile's
corners first, so every icon ends on the same curve.

| Product                       | Source                                                                                                                                                                  | Kind                                                                                 |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| PageWise                      | `pagewise.svg`, the app repository's `app-icon.svg` (48.0.0)                                                                                                            | official                                                                             |
| World Machine                 | `world-machine-official.png`, the app repository's `apps/world-machine-desktop/macos/icon.png` (3.2.0), its colours carried to the corners                              | official                                                                             |
| Goban                         | `goban-official.png`, the app repository's `assets/icon.png` (5.0.0)                                                                                                    | official                                                                             |
| sonde                         | `sonde-official.png`, the app repository's `app/assets/icon-fill.png` (42.0.0)                                                                                          | official                                                                             |
| Storage Agent                 | `storage-agent-workbench-official.png`, the app repository's `apps/desktop/src-tauri/icons/icon.png` (56.0.0)                                                           | official                                                                             |
| Pulse                         | `pulse-official.png`, rendered at 1024 px from the app repository's `PulseBar/Packaging/Brand/pulse-icon.svg` (30.0.0 and later)                                        | official                                                                             |
| Chessboard                    | `chessboard-official.png`, from the app repository's `assets/icon.png` (11.0 and later)                                                                                 | official                                                                             |
| Easier Bookmarks              | `easier-bookmarks-official.png`, from the extension repository's `brand/logo.svg`                                                                                       | official                                                                             |
| Readout                       | `readout-official.png`, from the app repository's `tools/icon/readout-1024.png` (3.2.0 and later)                                                                       | official                                                                             |
| Bilingual (对读)              | `bilingual-official.png`, from the extension repository's `icons/icon-1024.png`                                                                                         | official                                                                             |
| Douban Movie Rating Assistant | `douban-movie-rating-official.png`, from the extension repository's `store/assets/icon-source.svg` (1.4 and later)                                                      | official                                                                             |
| World Clock                   | `world-clock-official.png`, rendered at 1024 px from the extension repository's `brand/icon.svg` (10.0 and later), its gradient carried to the corners                  | official                                                                             |
| Paper Sudoku (纸上数独)       | `paper-sudoku-official.png`, from the app repository's `docs/assets/icon-512.png` (15.0 and later)                                                                      | official                                                                             |
| Lenslet                       | `lenslet-official.png`, the app repository's `assets/app-icon.svg` (lenslet-v28.0.0 and later), without the hairline round its tile, which the site's corners would cut | official                                                                             |
| oprobe                        | `oprobe-official.png`, the app repository's `packaging/desktop/oprobe.png` (9.10.0)                                                                                     | official                                                                             |
| Corecut                       | `corecut-official.png`, the app repository's `crates/corecut-gui/assets/icon.png` (3.1.0 and later)                                                                     | official                                                                             |
| Goban Studio                  | `goban-studio-official.png`, the app repository's `assets/icon.png` (18.1.0 and later)                                                                                  | official                                                                             |
| s3-turbo-list                 | `s3-turbo-list.svg`                                                                                                                                                     | site-designed: a card-catalog drawer pulled open, its tabbed cards in view (listing) |
| StorageOps                    | `storageops.svg`                                                                                                                                                        | site-designed: a stethoscope (diagnosis)                                             |
| httpmon                       | `httpmon.svg`                                                                                                                                                           | site-designed: an opened envelope, its letter showing (a request looked into)        |
| Agent Radar                   | `agent-radar.svg`                                                                                                                                                       | site-designed: a radar dish sending out waves                                        |
| pressrun                      | `pressrun.svg`                                                                                                                                                          | site-designed: a morning paper with a ticked checkbox (expand in place)              |

To replace a site-designed icon with official artwork, add `<slug>-official.png`
(square, at least 512 px), delete `<slug>.svg`, and run `npm run assets:icons`.

Design rules for site-designed icons: 1024×1024 tile with a top sheen; one image per product
that says what it does (not its name); its own colour, so no two icons read alike; a mark
bold enough to survive 28 px; no third-party logos or marks.

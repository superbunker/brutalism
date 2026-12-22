# brutalism

Seeded generator of enormous concrete buildings in a desert. Moebius, if all he had was MacPaint.

Open `index.html`. There is nothing to install.

- **Seed**: any text. The same seed always gives the same picture, until the generator itself changes.
- **Download PNG**: the same pixels enlarged 6x (3840 x 2400).
- The seed is also in the address after `#`, so a picture can be bookmarked.

## Files
- `index.html`: everything. The `engine` script block makes the picture; the block after it runs the page.
- `tools/sheet.mjs`: contact sheet. `node tools/sheet.mjs sheet.png` or add your own seeds at the end.
- `test/test.mjs`: `node test/test.mjs`

## Build order
1. [x] Bare shell
2. [x] Massing and ink outlines
3. [ ] Light and hatching
4. [ ] Architectural detail
5. [ ] Desert and sky
6. [ ] Colour: presets, then sliders
7. [ ] UI polish

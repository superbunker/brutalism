# brutalism

Seeded generator of enormous concrete buildings in a desert, drawn like an architect's ink plate.

Open `index.html`. There is nothing to install.

- **Seed**: any text. The same seed always gives the same picture, until the generator itself changes.
- **Size**: Preview, Full (3840 x 2400) or Poster (7680 x 4800). Same scene, drawn natively at each size.
- **Download PNG**: saves the picture at the size it was drawn.
- Click the picture to look closer; click again to step back.
- The seed is also in the address after `#`, so a picture can be bookmarked.

## Files
- `index.html`: everything. The `engine` script block makes the picture; the block after it runs the page.
- `tools/sheet.mjs`: contact sheet. `node tools/sheet.mjs sheet.png --scale=1.5` and add your own seeds at the end.
- `test/test.mjs`: `node test/test.mjs`

## Build order
1. [x] Bare shell
2. [x] Massing and ink outlines
3. [x] Drafting textures: hatching, ruled shadows, stipple, contours, formwork joints
4. [x] Architectural detail: openings, portals, roof plant, stairs, roads, figures
5. [x] Desert and sky: landforms, plants, ruled sky, moons
6. [ ] Colour: presets, then sliders
7. [ ] UI polish

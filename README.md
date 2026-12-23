# brutalism

Seeded generator of enormous concrete buildings in a desert, drawn like an architect's ink plate.

The rule of composition: the building, the land, and at most one other idea. The rest is empty on purpose.

Open `index.html`. There is nothing to install.

- **Seed**: any text. The same seed always gives the same picture, until the generator itself changes.
- **Numbers**: adds a number to the end of new random seeds.
- **Size**: Preview, Full (3840 x 2400) or Poster (7680 x 4800). Same scene, drawn natively at each size.
- **Sky**: the seed decides, or ask for a sun, moons or nothing. The sun is on the side the light comes from.
- **Building**: the seed decides, or pick one of the fourteen main buildings.
- **Footer**: a strip under the picture with the seed on it. Optional.
- **Back**, or the left arrow, returns to earlier seeds. Right arrow draws a new one.
- **Color**: nine presets, then hue, warmth, contrast and haze. These repaint instantly; nothing is redrawn.
- **Download PNG**: saves the picture at the size it was drawn.
- Click the picture to look closer; click again to step back.
- The whole recipe (seed, building, sky, color, sliders) is in the address after `#`, so a picture can be bookmarked.

## Files
- `index.html`: everything. The `engine` script block makes the picture; the block after it runs the page.
- `tools/sheet.mjs`: contact sheet. `node tools/sheet.mjs sheet.png --scale=1.5` and add your own seeds at the end. Also takes `--color=Dusk` (or `each`) `--sky=sun` and `--building=pavilion` (or `each`).
- `test/test.mjs`: `node test/test.mjs`

## Build order
1. [x] Bare shell
2. [x] Massing and ink outlines
3. [x] Drafting textures: hatching, ruled shadows, stipple, contours, formwork joints
4. [x] Architectural detail: openings, portals, roof plant, stairs, roads, figures
5. [x] Desert and sky: landforms, plants, ruled sky, moons
6. [x] Color: presets, then sliders
7. [x] UI polish
8. [x] Bridges, buttresses, wires, oddities, outlying camps and plant, and the occasional googie element

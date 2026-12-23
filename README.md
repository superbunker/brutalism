# brutalism

Seeded generator of enormous concrete buildings in a desert, drawn like an architect's ink plate.

The rule of composition: the building, the land, and at most one other idea. The rest is empty on purpose.

Open `index.html`. There is nothing to install.

- **Seed**: any text; capitals make no difference. The same seed always gives the same picture, until the generator itself changes.
- **Size**: Preview (1920 x 1200, the default), Full (3840 x 2400) or Poster (7680 x 4800). Same scene, drawn natively at each size.
- **Sky**: the seed decides, or ask for a sun, moons or nothing. The sun is on the side the light comes from.
- **Building**: the seed decides, or pick one of the fourteen main buildings.
- **Footer**: a strip under the picture with the seed and its figures. Optional. Key below.
- **Back**, or the left arrow, returns to earlier seeds. Right arrow draws a new one.
- **Color**: nine presets, then hue, warmth, contrast and haze. These repaint instantly; nothing is redrawn.
- **Download PNG**: saves the picture at the size it was drawn.
- Click the picture to look closer; click again to step back.
- The whole recipe (seed, building, sky, color, sliders) is in the address after `#`, so a picture can be bookmarked.

## Reading the footer
Every figure is real. A `*` means you chose that value; otherwise the seed did.

- Under the name: a fingerprint of the seed, then the number of triangles in everything but the land.
- **TYP** building . land . accent
  - Building: 1 ziggurat, 2 slab towers, 3 inverted pyramid, 4 wall, 5 gate, 6 drums, 7 plug-in towers, 8 massif, 9 orb, 10 wedges, 11 colonnade, 12 works, 13 pavilion, 14 perforated slab
  - Land: 1 mesa, 2 range, 3 granite, 4 spires, 5 canyon, 6 dunes, 7 dry sea
  - Accent: 0 none, 1 outlier, 2 googie, 3 oddity, 4 shards, 5 poles, 6 monoliths, 7 near tower, 8 monument
- **SOL** direction of the light in degrees (0 is behind the viewer, + is right), its height in degrees, then the sky: S for a sun, or the number of moons, or 0
- **OBS** distance to the building and height of the eye, both in meters, then focal length (1.00 = the width of the picture)
- **GAB** height of the main building in meters, wall batter (1.00 is vertical), rib spacing in meters, rotation in degrees
- **Δ** palette number, then hue, warmth, contrast and haze as set on the sliders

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

# brutalism

Seeded generator of enormous concrete buildings in a desert. Moebius, if all he had was MacPaint.

Open `index.html`. There is nothing to install.

- **Seed**: any text. The same seed always gives the same picture, until the generator itself changes.
- **Pixels**: Fine draws all 3840 x 2400. Medium and Chunky draw the same scene with bigger pixels.
- **Download PNG**: always 3840 x 2400.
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
4. [ ] Architectural detail (openings started; still to do: stairs, doors, figures for scale)
5. [ ] Desert and sky (landforms done; sky still to do)
6. [ ] Colour: presets, then sliders
7. [ ] UI polish

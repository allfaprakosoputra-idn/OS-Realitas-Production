# Character Asset Pack v1 — extraction and integration

## Package

The first modular asset export is delivered as `osrealitas-character-pack-v1-modular.zip`. It contains 55 individual transparent PNG files plus a README and a JSON manifest.

All PNG crops originate from the approved OS.Realitas Character Pack v1 concept sheet. They are individual files, not a single atlas image.

## Inventory

| Folder | Count | Contents |
| --- | ---: | --- |
| `reference/` | 1 | Full-body main cowboy design reference |
| `turnaround/` | 5 | Front, three-quarter front, side, three-quarter back, back |
| `expressions/` | 10 | Neutral, serious, angry, happy, laughing, surprised, confused, thinking, confident, tired |
| `hair/` | 4 | Spiky, side-swept, wavy, short messy |
| `facial_hair/` | 4 | Thin moustache, full moustache, goatee, full beard |
| `glasses/` | 3 | Round, rectangular, sunglasses |
| `headwear/` | 4 | Cowboy hat, chef hat, captain hat, aviator helmet |
| `accessories/` | 4 | Pipe, quill, goggles, scarf |
| `poses/` | 10 | Idle, speaking, explaining, pointing, thinking, arms crossed, hands on hips, walking, running, sitting |
| `outfits/` | 10 | Cowboy, chef, sailor, scientist, office worker, student, worker, pilot, captain, king |

Every PNG uses RGBA transparency. `manifest.json` records the category, filename, dimensions and original crop coordinates.

## Suggested project location

After extracting the ZIP, copy the asset folders into:

```text
public/
  assets/
    character-pack-v1/
      reference/
      turnaround/
      expressions/
      hair/
      facial_hair/
      glasses/
      headwear/
      accessories/
      poses/
      outfits/
      manifest.json
```

In a Remotion composition, use `staticFile()` and `Img`:

```tsx
import {Img, staticFile} from "remotion";

<Img src={staticFile("assets/character-pack-v1/poses/idle.png")} />
```

A full-body outfit/pose sample is an indivisible reference sprite. Do not stack two full-body sprites to synthesize one person.

## Important distinction: modular references versus rig-ready body parts

This pack provides genuine separate PNGs for the modular elements shown separately in the approved sheet (hair, facial hair, glasses, headwear, accessories, expressions, turnaround views, poses and outfits).

It does **not** yet contain independently authored base-body cutouts for:
- head base without facial features;
- eyes, eyebrows and mouth as individual layers;
- neck and torso;
- upper arm, forearm and hand for each side;
- upper leg, lower leg and foot;
- wardrobe overlays fitted to a shared skeletal anchor grid.

The source sheet shows complete pose and outfit figures rather than those disconnected body parts. Those figures are kept as transparent reference sprites. A true re-posable 2D puppet requires a second authoring pass: create a clean neutral base on a fixed anchor grid, draw the limbs as separate pieces, and create wardrobe overlays that fit those same anchors. The current pack should not be mistaken for that puppet rig.

## Quality note

The assets are clean extractions from a 1536×1024 generated concept sheet. They preserve the approved design, but they inherit the source raster resolution and antialiasing. For final hero use at 1080p close-up, redraw/rebuild the fixed character master as high-resolution vector/transparent layers before expanding the wardrobe library.

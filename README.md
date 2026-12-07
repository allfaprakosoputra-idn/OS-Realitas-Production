# OS-Realitas-Production

Fondasi produksi video OS.Realitas menggunakan Remotion, Three.js, React Three Fiber, dan GSAP.

## Dua format output

| Format | Resolusi | Composition ID |
| --- | --- | --- |
| Portrait | 1080 × 1920 (9:16) | `OSRealitasPortrait` |
| Landscape | 1920 × 1080 (16:9) | `OSRealitasLandscape` |

Keduanya menggunakan 30 fps. Ukuran `ThreeCanvas` mengikuti ukuran composition secara otomatis.

## Stack

- Remotion: komposisi, timeline berbasis frame, dan rendering MP4.
- Three.js + React Three Fiber: lingkungan 3D.
- Karakter utama: ilustrasi 2D ber-outline tebal sebagai billboard transparan di dalam world 3D penuh geometri.
- GSAP: tersedia untuk animasi lanjutan; animasi yang masuk ke hasil Remotion harus tetap deterministik terhadap frame.

## Persyaratan dan setup

- Node.js 22 LTS
- npm
- Git

```bash
npm install
npm run dev
```

Jalankan pemeriksaan teknis:

```bash
npm run validate
```

## Render

```bash
npm run render:portrait
npm run render:landscape
```

Output tersimpan di folder `out/`.

## Scene Engine v1

- `CinematicCameraRig`: jalur kamera berbasis frame dan preset gerak kamera dinamis.
- `LightingRig`: ambient, key light, aksen warna, dan directional shadows.
- `EnvironmentGenerator`: lingkungan geometris modular dengan susunan deterministik.
- `ParallaxLayer`: pergeseran halus berbeda untuk lapisan kedalaman.
- `SceneTransition`: fade in/fade out yang mengikuti timeline Remotion.

### Dynamic camera movement

Pilih preset kamera pada prop `cameraMotion` di `WorldScene`:

| Preset | Gerakan |
| --- | --- |
| `cinematic` | Dolly-in dikombinasikan dengan lateral drift, vertical lift, dan orbit ringan |
| `dolly-in` | Kamera mendekat ke subjek |
| `dolly-out` | Kamera menjauh dari subjek |
| `pan-left` / `pan-right` | Kamera menggeser arah pandang |
| `truck-left` / `truck-right` | Kamera berpindah lateral |
| `orbit` | Kamera bergerak melengkung mengitari titik fokus |
| `crane-up` | Kamera naik secara vertikal |
| `handheld` | Micro-movement untuk rasa kamera handheld |
| `static` | Kamera diam |

Intensitas dapat diatur melalui prop `cameraIntensity` (0 sampai 2). Semua lintasan kamera dihitung dari frame Remotion, bukan timer atau state animasi imperatif.

## Character Engine — 2D character in a 3D world

Karakter OS.Realitas mengikuti prinsip 2D illustrated character in a 3D world. Artwork Canvas2D transparan menjadi texture pada billboard plane yang menghadap kamera. Garis, bentuk kepala, wajah, kumis, topi, pakaian, dan anggota badan tetap 2D; posisi, skala, perspektif, kamera, lingkungan, properti, lighting, fog, serta depth berasal dari Three.js.

- `src/three/characters/paintWesternCartoon.ts`: painter karakter western 2D dengan kepala putih besar, outline tebal, cowboy hat, mata deadpan, kumis, jaket, baju teal, belt, holster, dan kaki garis tipis.
- `src/three/components/WesternCartoonCharacter.tsx`: CanvasTexture transparan pada billboard yang selalu menghadap kamera.
- `src/three/environments/WesternTownEnvironment3D.tsx`: jalan western 3D, toko kayu, signage, trotoar, tiang telepon, kabel, barrel, awning, awan, dan distant mesas.
- `src/three/story/WesternTownShotTimeline.ts`: wide, medium, dan close shot yang menjaga lokasi tetap sama.
- `src/three/WorldScene.tsx`: karakter 2D utama di dalam world western 3D.

Model mengikuti prinsip desain dari studi yang diberikan: adult build sekitar 3.5 head-heights, kepala egg-shaped dengan chin taper dan asymmetry ringan, bean torso, lengan/kaki berupa ink strokes tipis, hands berupa ink dots, outline dark-plum thick/thin, face deadpan default, tanpa blush dan catchlights, serta soft crescent shading.

Props karakter yang dapat diubah:
- `build`: `adult`, `stout`, atau `kid`.
- `action`: `idle`, `walk`, `point`, atau `react`.
- `expression`: `neutral`, `stern`, `smile`, `grin`, `laugh`, `nervous`, `shock`, `dazed`, atau `relief`.
- `skinColor`, `jacketColor`, `pantsColor`, `accentColor`, `hairColor`, `facing`, dan `seed`.

Contoh:

```tsx
<StickmanCharacter
  build="adult"
  action="walk"
  expression="neutral"
  facing={1}
  seed={11}
  jacketColor="#f2eee6"
  hairColor="#4b342f"
/>
```

Gerak berjalan menggunakan siklus 11-frame per langkah, bob badan 5% dari head height, dan animasi pada setiap frame. Semua gambar digambar ulang dari `useCurrentFrame()`, bukan timer browser.

## Aturan animasi

Gunakan `useCurrentFrame()` dan turunkan seluruh transform dari nomor frame. `@remotion/three` mensinkronkan `ThreeCanvas` dengan timeline Remotion; jangan gunakan `useFrame()` untuk animasi di dalam composition. Animasi berbasis timer atau timeline imperatif yang tidak disinkronkan tidak boleh mengendalikan hasil render.

## Struktur

- `src/compositions`: komposisi video dan transisi.
- `src/three/characters`: painter dan parameter karakter 2D.
- `src/three/components`: kamera, lighting, environment, parallax, billboard karakter.
- `src/three`: orkestrasi scene 3D.
- `src/scenes`: scene reusable tingkat produksi.
- `src/animations`: helper animasi berbasis frame.
- `public/assets/characters`: aset karakter tambahan.
- `public/assets/environments`: aset lingkungan.
- `public/assets/audio`: voice-over dan audio.
- `public/assets/models`: model 3D.

## Status

Scene Engine v1 dan Character Engine v1 telah diintegrasikan ke dalam scene demo. Pipeline GitHub Actions memvalidasi TypeScript, mendeteksi composition Remotion, dan melakukan smoke render portrait serta landscape. Hasil render perlu dicek secara visual untuk menyempurnakan framing, shadow, dan pose sebelum aset dan aksi karakter berikutnya dibangun.


## Character Engine v2

Character Engine v2 adds reusable role presets and modular character details while preserving the 2D-illustration-in-3D-world method.

**Preset roles:** `narrator`, `analyst`, `researcher`, `authority`, and `student`.

**Appearance layers:** hair style, facial hair, glasses, outfit details, skin/clothing palette, and body build.

**Acting controls:** poses `arms-crossed`, `hands-on-hips`, `thinking`, and `presenting`, alongside `idle`, `walk`, `run`, `sit`, `point`, and `react` actions. Hand drawings support `dot`, `open`, `fist`, and `point`. A manual `heldProp` slot allows Three.js objects to be attached to the character group with a configurable local offset.

**Voice-over timing:** `characterTimeline.ts` maps inclusive-start / exclusive-end frame cues to expression, pose, action, and manual mouth shapes. Mouth shapes (`closed`, `open`, `wide`, `round`) are simple manually keyed viseme-like drawings, not automatic phoneme detection.

Example:

```tsx
<StickmanCharacter
  preset="analyst"
  cues={[
    {start: 0, end: 45, pose: "thinking", expression: "dazed", mouthShape: "closed"},
    {start: 45, end: 90, pose: "presenting", expression: "stern", mouthShape: "wide"},
    {start: 90, end: 135, action: "walk", mouthShape: "round"},
  ]}
/>
```

See [Character Engine technical notes](docs/CHARACTER_ENGINE.md) for props, cue behavior, and known limitations.


## Optional 3D character and narrative-set experiments

The repository also retains an experimental true-3D mesh character rig (`StylizedCharacter3D.tsx`) and ship/casino set kit (`NarrativeEnvironment3D.tsx`). These are optional experiments, not the default visual direction. The default is the 2D illustrated character inside a fully 3D environment.

### Visual target from the supplied story sheets

- Exaggerated but dimensional cartoon proportions: large rounded head, compact torso, short articulated limbs, readable eyes and mouth.
- Role silhouettes and costume cues: chef toque, captain/sailor cap, colorful casino clothing, and recognizable accessories.
- Fully staged environments rather than geometric placeholders: ship deck with hull, ocean, mast, sails, rigging and deck props; casino floor with slot machines, red/gold trim, stools and warm lights.
- A deliberate camera grammar: establishing wide, character medium, expressive close-up, then object/environment insert.
- Recurring cast and set continuity across consecutive cuts.
- Per-frame captions can identify a story beat or shot purpose.

### New files

- `src/three/characters/StylizedCharacter3D.tsx`: optional articulated 3D character prototype.
- `src/three/environments/NarrativeEnvironment3D.tsx`: optional `ship` and `casino` environment experiments.
- `src/three/characters/paintWesternCartoon.ts`: active 2D illustrated cowboy painter.
- `src/three/environments/WesternTownEnvironment3D.tsx`: active 3D western town environment.
- `src/three/story/StoryShotTimeline.ts`: deterministic camera and shot-caption timeline.
- `src/three/WorldScene.tsx`: orchestrates the 3D cast, environment and cuts.
- `docs/VIRAL_STORY_VISUAL_PIPELINE.md`: design principles and production workflow.

### Selecting one environment in a real story

The default `showcase` mode cuts between both environments to demonstrate the kits. A production scene should select one environment and keep its cast, props and set dressing consistent:

```tsx
<WorldScene environment="ship" />
<WorldScene environment="casino" />
```

Use a story-specific shot list rather than copying the demo timing when building an actual OS.Realitas video.

### Scope boundary

The active character is intentionally a 2D illustrated billboard, matching the supplied visual reference. Only the world is 3D. The experimental mesh rig is kept as a separate option, not mixed into the active style. New roles, props and sets can be added without changing the core architecture.


## Current visual target — 2D illustration + 3D western world

The character is a 2D ink illustration, not a volumetric 3D model. It uses an oversized pale round head, thick dark outline, simple lidded eyes, moustache, wide cowboy hat, tan jacket, teal shirt, thin legs and compact boots. Its transparent artwork is mapped to a camera-facing plane, with a soft contact shadow.

The scene is a real 3D western main street: sand road, raised timber boardwalks, wooden storefronts, doors and windows, awnings, shop signs, telegraph poles and overhead wires, barrels, clouds, distant mesas, sunlight and atmospheric depth.

The shot timeline keeps the same location and moves through wide, medium and close framing. This makes the character visually flat while allowing the world to provide perspective, depth, camera movement and lighting.

See [Western 2D Character + 3D World Pipeline](docs/WESTERN_2D_CHARACTER_3D_WORLD.md).

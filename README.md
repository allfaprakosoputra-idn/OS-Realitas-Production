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
- Karakter 2D: layer/plane di dalam dunia 3D.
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
- `LightingRig`: ambient, key light, serta aksen kuning dan biru.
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

Contoh:

```tsx
<WorldScene cameraMotion="orbit" cameraIntensity={0.8} />
```

## Aturan animasi

Gunakan `useCurrentFrame()` dan turunkan seluruh transform dari nomor frame. `@remotion/three` secara khusus mensinkronkan `ThreeCanvas` dengan timeline Remotion; karena itu jangan gunakan `useFrame()` untuk animasi dalam composition. Animasi berbasis CSS, timer, atau timeline imperatif yang tidak disinkronkan tidak boleh mengendalikan hasil render.

## Struktur

- `src/compositions`: komposisi video dan transisi.
- `src/three/components`: kamera, lighting, environment, parallax, karakter.
- `src/three`: orkestrasi scene 3D.
- `src/scenes`: scene reusable tingkat produksi.
- `src/animations`: helper animasi berbasis frame.
- `public/assets/characters`: aset karakter.
- `public/assets/environments`: aset lingkungan.
- `public/assets/audio`: voice-over dan audio.
- `public/assets/models`: model 3D.

## Status

Scene Engine v1 memiliki preset dynamic camera movement dan environment geometris dengan karakter placeholder. Pipeline GitHub Actions memvalidasi TypeScript, mendeteksi composition Remotion, dan melakukan smoke render portrait serta landscape. Langkah produksi berikutnya adalah mengganti placeholder karakter dan menyusun lintasan kamera berdasarkan storyboard per scene.

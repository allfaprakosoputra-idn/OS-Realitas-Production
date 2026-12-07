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
- GSAP: animasi lanjutan yang harus disinkronkan dengan timeline Remotion.

## Persyaratan

- Node.js 22 LTS
- npm
- Git

## Setup lokal

```bash
npm install
npm run dev
```

Jalankan pemeriksaan teknis:

```bash
npm run validate
```

Perintah tersebut menjalankan TypeScript check dan memeriksa apakah dua composition dapat ditemukan oleh Remotion.

## Render video

Portrait:

```bash
npm run render:portrait
```

Landscape:

```bash
npm run render:landscape
```

Output tersimpan di folder `out/`.

## Aturan animasi Three.js di Remotion

Semua gerakan scene wajib diturunkan dari `useCurrentFrame()` atau nilai frame yang diteruskan sebagai props. Jangan gunakan `useFrame()` dari React Three Fiber untuk animasi di dalam `ThreeCanvas`, karena preview dan rendering harus dapat di-scrub dan menghasilkan frame yang deterministik.

## Struktur

- `src/compositions`: komposisi video Remotion.
- `src/three`: scene dan integrasi Three.js.
- `src/three/components`: komponen environment dan karakter.
- `src/scenes`: scene reusable tingkat produksi.
- `src/animations`: helper animasi berbasis frame.
- `public/assets/characters`: aset karakter.
- `public/assets/environments`: aset latar/lingkungan.
- `public/assets/audio`: voice-over dan audio.
- `public/assets/models`: model 3D.

## Status

Fondasi awal menggunakan scene geometris dan karakter placeholder. Dependensi dan pemeriksaan otomatis telah disiapkan, tetapi rendering MP4 tetap perlu diuji pada mesin lokal sebelum engine dinyatakan siap produksi.

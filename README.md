# OS-Realitas-Production

Fondasi produksi video OS.Realitas menggunakan Remotion, Three.js, React Three Fiber, dan GSAP.

## Dua format output

Proyek ini hanya menyediakan dua format video:

| Format | Resolusi | Composition ID |
| --- | --- | --- |
| Portrait | 1080 × 1920 (9:16) | `OSRealitasPortrait` |
| Landscape | 1920 × 1080 (16:9) | `OSRealitasLandscape` |

Keduanya menggunakan frame rate 30 fps. Ukuran ThreeCanvas otomatis mengikuti resolusi composition.

## Stack
- Remotion: komposisi, timeline berbasis frame, dan rendering MP4.
- Three.js + React Three Fiber: lingkungan 3D.
- Karakter 2D: disiapkan sebagai layer/plane di dalam dunia 3D.
- GSAP: tersedia untuk kebutuhan animasi timeline lanjutan.

## Menjalankan proyek
Memerlukan Node.js versi LTS.

```bash
npm install
npm run dev
```

## Render video

Portrait:
```bash
npm run render:portrait
```

Landscape:
```bash
npm run render:landscape
```

## Struktur
- `src/compositions`: komposisi video Remotion.
- `src/three`: scene dan integrasi Three.js.
- `src/three/components`: objek lingkungan dan karakter placeholder.
- `public/assets`: aset gambar, audio, dan model.

## Catatan awal
Komposisi demo berdurasi 5 detik pada 30 fps. Karakter yang ada masih placeholder geometris; ganti dengan aset karakter 2D final saat aset produksi tersedia.

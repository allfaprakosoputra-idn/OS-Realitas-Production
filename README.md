# OS-Realitas-Production

Fondasi produksi video OS.Realitas menggunakan Remotion, Three.js, React Three Fiber, dan GSAP.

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

## Render
```bash
npm run build
```

Output: `out/os-realitas-intro.mp4`

## Struktur
- `src/compositions`: komposisi video Remotion.
- `src/three`: scene dan integrasi Three.js.
- `src/three/components`: objek lingkungan dan karakter placeholder.
- `public/assets`: aset gambar, audio, dan model.

## Catatan awal
Komposisi awal berformat vertikal 1080×1920, 30 fps, 5 detik. Karakter yang ada masih placeholder geometris; ganti dengan aset karakter 2D final saat aset produksi tersedia.

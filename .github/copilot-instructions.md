# CODEPOLITAN Junior Slides — Project Context & Instructions

## 1. Gambaran Umum Project
Repository `codepolitan-junior-slides` adalah kumpulan slide materi pembelajaran coding interaktif untuk anak-anak (**CODEPOLITAN Junior**, Pertemuan 1 s.d. Pertemuan 52) yang dibangun di atas framework **OpenSlide**.

---

## 2. Tech Stack
- **Framework Slide**: `@open-slide/core` (`^2.0.0`)
- **UI Library**: `react` (`^19.2.8`), `react-dom` (`^19.2.8`)
- **Bahasa**: TypeScript (`strict: true`, `target: ES2022`, `jsx: react-jsx`, `moduleResolution: bundler`)
- **Build & Dev Scripts** (`package.json`):
  - `npm run dev` → `open-slide dev` (berjalan di `http://localhost:5173`)
  - `npm run build` → `open-slide build && node ./scripts/postbuild.js`
  - `npm run preview` → `open-slide preview`
  - `npm run sync:skills` → `open-slide sync:skills`
- **Konfigurasi Utama**: `open-slide.config.ts` (branding `appTitle: 'CODEPOLITAN Junior'`).

---

## 3. Arsitektur Aplikasi & Struktur Folder
```text
slide-cp-junior/
├── .github/
│   └── copilot-instructions.md   # Dokumentasi konteks & panduan project
├── assets/                       # Aset internal per pertemuan & maskot Biko
│   ├── biko/                     # Aset maskot Biko
│   ├── brand/                    # Aset branding CODEPOLITAN Junior
│   └── pertemuan-1/ .. pertemuan-8/
├── components/
│   ├── BikoMascot.tsx            # Komponen maskot Biko (pose: wave, point-left, thumbs-up, thinking, jump, dll.)
│   └── CleanSlideKit.tsx         # Design system & komponen layout utama slide
├── design-branding/              # Panduan desain & branding
├── dist/                         # Output hasil build production + postbuild static routes
├── Gambar/                       # Aset gambar/foto asli & screenshot ScratchJr/Scratch
│   ├── pekan 11/                 # P-11_00.png s.d. P-11_06.png
│   ├── pekan 12/                 # P-12.png, P-12_00.png, p-12_01.png
│   ├── pekan 13/                 # P-13.png, P-13_00.png, P-13_01.png
│   ├── pekan 14/ .. pekan 50/    # Aset gambar untuk pertemuan berikutnya
│   └── ...                       # Foto asli anak & objek (mis. download (89).jpg, dll.)
├── materi/                       # Bahan/referensi materi pembelajaran
├── scripts/
│   └── postbuild.js              # Script generator static routes & OG metadata per slide (/s/<slug>)
├── slides/
│   ├── .folders.json             # Pengaturan folder sidebar (mengarsipkan pertemuan 33-52 ke folder "Arsip")
│   ├── pertemuan-1-kenalan-sama-laptop-ajaibku/index.tsx
│   ├── ...
│   └── pertemuan-52-graduation-day-final-showcase/index.tsx
├── open-slide.config.ts
├── package.json
└── tsconfig.json
```

---

## 4. Aturan Penulisan Kode (Coding Conventions)
1. **Struktur Setiap Deck (`slides/<slug>/index.tsx`)**:
   - Mengekspor `export const design = CLEAN_DESIGN;` dan `export const transition = CLEAN_TRANSITION;`.
   - Setiap slide bertipe `Page` dari `@open-slide/core`.
   - Mengekspor `export const notes: (string | undefined)[]` (speaker notes untuk mentor), `export const meta: SlideMeta`, dan `export default [...] satisfies Page[];`.
2. **Komponen Layout (`components/CleanSlideKit.tsx`)**:
   - Gunakan `CleanCanvas`, `StandardSlide`, `Highlight`, `InlineHighlight`, `WhiteBox`, `BikoCorner`, `CPJ`, dan `abs` secara konsisten.
   - CSS keyframe animasi per slide di-inject ke `<head>` dengan `STYLE_ID = "osd-styles-" + SLIDE_ID` menggunakan guard `typeof document !== 'undefined'`.
   - Impor aset gambar dari `../../Gambar/...` sebagai ES module import agar ikut ter-bundle oleh Vite/Rolldown saat `npm run build`.
3. **TypeScript & Kebersihan Kode**:
   - Wajib lolos `npm run build` tanpa error TypeScript maupun bundler (`strict: true`).
   - Hindari import yang tidak terpakai (misalnya hapus `useIsActivePage`, `CoverSlide`, `SlideHeading`, `BulletList` jika sudah digantikan oleh layout `CleanCanvas` / aset gambar asli).
   - Jangan mengubah atau meng-commit `package-lock.json` kecuali ada perubahan dependensi yang disengaja.

---

## 5. Keputusan Teknis & Gaya Desain (Revisi Terkini)
Berdasarkan iterasi revisi pada Pertemuan 6–13, gaya standar yang disepakati adalah:
1. **Slide 1 (Cover)**:
   - Menggunakan `CleanCanvas theme="cover"` langsung (bukan `CoverSlide` dengan subjudul & 3 kotak preview).
   - Fokus pada **judul besar** (`fontSize: 94`, `fontWeight: 800`) dengan kata kunci di-highlight kuning (`CPJ.sunnyBright`) + `WhiteBox` di sisi kanan berisi gambar/foto asli yang relevan + `BikoCorner` (`pose="wave"`).
   - Tanpa subjudul, tanpa 3 kotak preview di bawah judul, dan tanpa blok kode di cover.
2. **Slide Isi (Body Slides)**:
   - Mengganti ilustrasi tiruan / komponen mock SVG (`ScratchJrWorkspace`, `ScratchJrJigsawBlock`, `ScratchJrActionBlock`, ikon placeholder) dengan **screenshot asli** dari `Gambar/pekan <N>/`.
   - Menghilangkan kotak-kotak pembungkus/border/pill yang tidak perlu (misalnya kotak latar `#F8FAFC` atau kotak feedback ber-border tebal) sehingga gambar dan teks tampil bersih, lega, dan fokus.
   - Tetap mempertahankan elemen **interaktif** (klik pilihan, simulasi langkah/animasi panggung, drag-and-drop bila relevan) untuk membantu mentor mengajar secara aktif.
3. **Slide Terakhir (Penutup / Lencana)**:
   - Menggunakan `StandardSlide theme="celebrate"` tanpa kotak pill/border luar di sekitar judul lencana, menampilkan foto anak (`Gambar/download (89).jpg`) bersama screenshot asli aplikasi materi pertemuan tersebut.
4. **Pengarsipan Sidebar (`slides/.folders.json`)**:
   - Seluruh pertemuan **33–52** dimasukkan ke folder sidebar **Arsip** (`id: "arsip"`, emoji `📦`), sementara Pertemuan 1–32 tampil di daftar utama.

---

## 6. Progres Fitur (Selesai vs TODO)

### Sudah Selesai
- **Pertemuan 1–10**: Sudah direvisi dengan layout bersih, judul cover besar, foto asli, dan interaktivitas (termasuk penyesuaian Pertemuan 6, 7, 8, 9, dan 10).
- **Arsip Sidebar**: Seluruh slide Pertemuan 33–52 diarsipkan ke menu `Arsip` melalui `slides/.folders.json`, sedangkan Pertemuan 1–32 tampil di daftar utama.
- **Pertemuan 11 (`pertemuan-11-selamat-datang-di-rumah-scratchjr`)**: Selesai menggunakan screenshot asli `Gambar/pekan 11/P-11_00.png` s.d. `P-11_06.png`, cover besar, dan slide penutup bersih.
- **Pertemuan 12 (`pertemuan-12-satu-dua-tiga-jalan`)**: Selesai menggunakan screenshot asli `Gambar/pekan 12/P-12.png`, `P-12_00.png`, `p-12_01.png`, cover besar, dan slide penutup bersih.
- **Pertemuan 13 (`pertemuan-13-awas-ada-batu`)**: Diperbarui menggunakan screenshot asli `Gambar/pekan 13/P-13.png`, `P-13_00.png`, `P-13_01.png`, cover besar, dan slide penutup bersih.

### Masih TODO
- **Pertemuan 14–50**: Aset gambar sudah tersedia di `Gambar/pekan 14/` s.d. `Gambar/pekan 50/` (kecuali pekan 47 yang belum ada foldernya) dan masih perlu disesuaikan pada masing-masing file `slides/pertemuan-14-.../index.tsx` s.d. `pertemuan-50-.../index.tsx` mengikuti standar revisi Pertemuan 11–13.
- **Pertemuan 47, 51, 52**: Perlu pengecekan kebutuhan aset gambar di `Gambar/` dan penyesuaian layout slide bila diperlukan.

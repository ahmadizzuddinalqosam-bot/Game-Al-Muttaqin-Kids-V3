# Al Muttaqin Kids V5.4 — Full 3D WebGL Super Game Hub (Full Screen & Deep-Audit Edition)

Edisi V5.4 menambahkan **Fitur Layar Penuh (Full Screen)** di seluruh viewport 3D dan topbar (lengkap dengan dukungan iPhone/iPad Safari & tombol aksi mengambang di dalam layar penuh), serta menambal 14 temuan audit rinci di seluruh mesin game.

## Fitur Baru & Perbaikan Rinci V5.4
1. **Mode Layar Penuh (Full Screen) Universal**: Tersedia di Topbar dan di seluruh 6 viewport 3D (pintasan keyboard `F`, keluar `Esc`), mendukung Native Fullscreen API (Desktop/Android) sekaligus *fallback* CSS Full Screen untuk iOS/iPadOS Safari. Dilengkapi `ResizeObserver` otomatis dan kontrol aksi mengambang + kartu hasil di dalam layar penuh.
2. **Match-3 3D Diperbaiki Total**:
   - Memperbaiki animasi *scale-pop* 3D sebelum ubin pecah (sebelumnya tertimpa loop tiap frame).
   - Mengunci papan saat stage selesai agar tidak bisa di-spam poin.
   - Menambahkan **Double Rainbow Clear-All** (tukar 2 Medali Pelangi langsung membersihkan seluruh papan 7×7) dan **Auto-Shuffle** otomatis tanpa mereset skor/langkah saat papan buntu.
3. **Anti-Leak GPU Runtime di MOBA 3D & Runner 3D**: Seluruh peluru, ledakan, musuh, dan rintangan kini memakai geometri bersama (*shared buffers*) dan dibuang bersih via `disposeObject3D()`.
4. **Runner 3D Lebih Presisi**: Penambahan bayangan tanah dinamis yang mengecil saat melompat agar tinggi lompatan terbaca jelas, serta proteksi swipe agar tidak bentrok dengan tombol HUD.
5. **Open World 3D & Auto-Pause**: Timer respawn koin dikunci ke sesi aktif (anti-tabrakan jika keluar-masuk cepat), tombol `Esc` menutup dialog misi, dan MOBA/Runner otomatis terjeda saat jendela/tab kehilangan fokus.
6. **Studio Hijaiyah Anti-Farming**: Tombol pilihan pada Mini-Kuis langsung terkunci setelah jawaban benar terpilih agar skor & Biji tetap adil.
7. **Satisgame Gosok Kilap Lebih Ringan di HP**: Pemindaian piksel dibatasi tiap 150 ms untuk mencegah lag pada layar sentuh ber-refresh rate tinggi.
8. **Lobby Hub Lengkap (8 Kartu Seimbang)**: Memperbaiki metrik kartu Bangun Kampung 3D (`X / 18`) dan menampilkan langsung kartu **Sortir 3D** serta **Studio Hijaiyah** di Lobby utama.
9. **Service Worker Pintar (`sw.js`)**: Strategi *Network-First* untuk `index.html` agar pembaruan GitHub Pages langsung terlihat tanpa perlu hapus cache, dan *Cache-First* untuk seluruh aset & Three.js agar tetap jalan offline.

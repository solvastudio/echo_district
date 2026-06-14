# Dokumen Revisi: Penyesuaian Ukuran Card & Handling Ruang Kosong (UX)

## Latar Belakang & Tujuan
Terdapat dua objektif utama dalam revisi ini:
1. **Konsistensi Ukuran:** Menyamakan ukuran card pada section `NewArrival` agar sama persis dengan section `BestSeller` (`What Everyone’s Wearing`) di semua ukuran layar (Mobile, Tablet, Desktop).
2. **Handling Ruang Kosong UX:** Mengatasi masalah visual dimana card dengan nama produk pendek memiliki banyak ruang hitam (empty space) karena dipaksa menyamai tinggi card lain yang memiliki nama produk sangat panjang.

---

## Langkah-Langkah Implementasi (Sangat Detail)

*Perhatian Junior Developer / AI Model: Ikuti instruksi ini secara berurutan untuk hasil yang sempurna.*

### Bagian 1: Menyamakan Ukuran Card New Arrival dengan Best Seller

Buka file `src/components/NewArrival.tsx`. Kita akan mengadopsi struktur class dari `BestSeller.tsx`.

1. **Modifikasi Container Utama (Grid/Flex Layout):**
   Cari elemen pembungkus list produk (di bawah komentar `{/* Product Grid / Horizontal Scroll */}`).
   - **HAPUS** class ini: `className="w-full overflow-x-auto flex items-stretch sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 pb-6 sm:pb-0 snap-x snap-mandatory no-scrollbar"`
   - **GANTI** dengan class dari Best Seller:
     `className="flex overflow-x-auto items-stretch gap-4 pb-6 snap-x snap-mandatory no-scrollbar md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-x-visible md:pb-0 md:snap-none md:gap-6 lg:gap-8 w-full"`
   *(Catatan: Perubahan utama ada pada breakpoint `md:grid` alih-alih `sm:grid`, serta penyesuaian gap).*

2. **Modifikasi Wrapper Item Card (Motion Div):**
   Cari elemen `<motion.div>` yang membungkus komponen `<ProductCard />` di dalam loop `.map()`.
   - **HAPUS** class ini: `className="min-w-[75vw] sm:min-w-0 snap-center flex-none sm:flex-initial flex flex-col h-full"`
   - **GANTI** dengan class dari Best Seller:
     `className="min-w-[260px] w-[75%] md:w-auto md:min-w-0 snap-center shrink-0 flex flex-col h-full"`
   *(Catatan: Ini akan memastikan lebar card di layar mobile persis sama dengan Best Seller).*

---

### Bagian 2: Saran & Implementasi Handling Ruang Kosong (UX)

**Masalah:** 
Ketika kita memaksa semua card memiliki tinggi yang sama (`items-stretch` dan `flex-1`), card dengan nama pendek akan merender background gelap (banner) yang sangat tinggi menyisakan banyak area kosong jika disebelahnya ada card dengan nama 3-4 baris.

**Solusi UX Terbaik: Line-Clamp & Tooltip**
Daripada membiarkan teks membungkus (wrap) tanpa batas, praktik terbaik di e-commerce adalah **membatasi jumlah maksimal baris** (misal: 2 baris) dan memotong sisanya dengan elipsis (`...`). Pengguna tetap dapat melihat nama lengkap saat melakukan *hover* (menggunakan atribut `title`).

**Langkah Implementasi Solusi UX:**

Buka file `src/components/ProductCard.tsx` dan ikuti instruksi berikut:

1. **Batasi Baris Judul dengan Line-Clamp:**
   Pada elemen `<span>` yang merender `{title}`, pastikan class-nya diperbarui untuk menggunakan utilitas line-clamp dari Tailwind.
   - **Cari:** `break-words w-full sm:w-auto flex-1 leading-snug`
   - **Ganti/Tambahkan menjadi:** `line-clamp-2 break-words w-full sm:w-auto flex-1 leading-snug`
   *(Atribut `line-clamp-2` akan memotong teks pada baris ke-2 dengan titik-titik `...`)*

2. **Tambahkan Tooltip Bawaan Browser:**
   Tambahkan atribut HTML `title={title}` pada elemen judul tersebut, agar saat kursor diarahkan ke judul yang terpotong, browser akan memunculkan pop-up kecil berisi nama lengkap.
   - **Contoh kode:** 
     `<span title={title} className="font-sans font-semibold text-[14px] lg:text-[16px] tracking-[1px] lg:tracking-[1.5px] uppercase text-left line-clamp-2 break-words w-full sm:w-auto flex-1 leading-snug">{title}</span>`

3. **(Opsional) Kunci Minimal Tinggi Banner:**
   Jika ingin memastikan semua card tetap memiliki proporsi proporsional meskipun dipotong di baris ke-2, biarkan parent container banner tetap memiliki `min-h-[60px] flex-1`. Ini menjamin keseragaman tanpa memanjangkan banner hingga tak terhingga.

Dengan kombinasi ini, card akan tetap konsisten tingginya, responsive di semua layar, dan tidak menyisakan lautan ruang kosong hitam di bawah produk bernama pendek.

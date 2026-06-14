# Dokumen Revisi UI/UX: New Arrival Section (Node 1:141)

## Tujuan Utama
Mengimplementasikan seksi "New Arrival" berdasarkan referensi desain Figma (Frame 1:141). Implementasi **WAJIB** menggunakan pendekatan **Mobile-First Design**. Artinya, tuliskan *default styling* (kelas Tailwind tanpa prefix) untuk tampilan *mobile* (layar kecil), lalu tambahkan prefix responsif (`md:`, `lg:`) untuk menyesuaikan tata letak pada layar tablet dan desktop.

**Kriteria Sukses:**
- Desain *pixel-perfect* 1:1 dengan Figma di tampilan desktop (`1440px+`).
- Sepenuhnya responsif, estetik, dan rapi pada HP (`390px`) dan Tablet (`768px`).
- Memakai komponen yang *reusable* dan *clean code* (mudah di-maintain).
- Data produk dan state filter harus dikelola secara dinamis.

---

## Langkah-Langkah Implementasi (Detail untuk Junior Dev / AI)

Mohon ikuti langkah-langkah di bawah ini secara persis dan berurutan. Semua *assets* sudah tersedia di `src/lib/assets.ts` di objek `ASSETS.newArrival`.

### Langkah 1: Persiapan Data & State Management
**File Target:** `src/components/NewArrival.tsx`

1.  **State Filter:** Gunakan React `useState` untuk mengelola kategori yang aktif.
    ```tsx
    import { useState } from 'react';
    // Di dalam komponen:
    const [activeTab, setActiveTab] = useState('MAN');
    const tabs = ['MAN', 'WOMAN', 'KIDS'];
    ```
2.  **Data Dummy Produk:** Buat sebuah array berisi daftar produk agar komponen menjadi dinamis dan *reusable*.
    ```tsx
    const products = [
      { id: 1, name: 'ECHO RAW', price: 'IDR 749.000', image: ASSETS.newArrival.product1 },
      { id: 2, name: 'ECHO RAN', price: 'IDR 229.000', image: ASSETS.newArrival.product2 },
      { id: 3, name: 'ECHO RUCHI', price: 'IDR 349.000', image: ASSETS.newArrival.product3 },
      { id: 4, name: 'ECHO RAZ', price: 'IDR 449.000', image: ASSETS.newArrival.product4 },
    ];
    ```

### Langkah 2: Layout Utama (Mobile First)
Buat struktur kontainer utama section ini.
*   Gunakan `<section id="new-arrival" className="relative w-full bg-[#fbfbfb] py-16 lg:py-24 overflow-hidden">`
*   Buat pembungkus tengah dengan lebar maksimum untuk desktop: `<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-[51px] flex flex-col items-center">`

### Langkah 3: Bagian Header & Tabs (Filter)
Pada desain Figma, terdapat judul `NEW ARRIVAL` dan tiga tombol filter (MAN, WOMAN, KIDS). Pada desktop, mereka berjejer. Pada mobile, mereka sebaiknya *stack* atau berada dalam kolom terpisah.
1.  **Container Header:**
    `className="w-full flex flex-col lg:flex-row lg:justify-between items-center lg:items-start gap-6 lg:gap-0 mb-12"`
2.  **Typography Judul:**
    *   Teks: `NEW ARRIVAL`
    *   Styling: `font-sans font-bold text-[28px] md:text-[32px] lg:text-[40px] text-[#1f1f1f] tracking-[4px] uppercase text-center lg:text-left`
3.  **Tabs Interaktif:**
    *   Wadah: `flex flex-wrap justify-center items-center gap-3 md:gap-[10px]`
    *   **Styling Tab:** Gunakan *conditional rendering* berdasarkan `activeTab`.
        *   Jika aktif: `bg-[#1f1f1f] text-[#fbfbfb] border border-[#1f1f1f]`
        *   Jika tidak aktif: `bg-transparent text-[#1a191d] border border-[#1f1f1f] hover:bg-gray-100`
        *   Base Tab Style: `cursor-pointer flex h-[48px] md:h-[56px] items-center justify-center px-6 md:px-[36px] py-[12px] rounded-full font-sans font-medium md:font-semibold text-[18px] md:text-[24px] capitalize transition-colors duration-300`

### Langkah 4: Grid Produk (Responsive)
Tampilkan produk dengan menggunakan pendekatan Grid yang menyesuaikan layar.
1.  **Grid Container:**
    *   **Mobile (< 768px):** Gunakan layout *horizontal swipe* yang estetik seperti di `BestSeller`.
        `className="flex lg:grid w-full overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 lg:gap-[10px] pb-6 lg:pb-0 lg:grid-cols-4"`
    *   **Tablet/Desktop (≥ 768px):** Gunakan CSS Grid standar.
        `md:grid md:grid-cols-2 lg:grid-cols-4`
2.  **Product Card Wrapper:**
    Bungkus map loop dengan container. Jika menggunakan layout swipe untuk mobile, tambahkan `snap-center min-w-[80vw] sm:min-w-[45vw] md:min-w-0 flex-none`.

### Langkah 5: Desain Kartu Produk (Product Card)
Kartu produk memiliki struktur khas: gambar dengan latar abu-abu, dan balok hitam berisi teks di bawahnya.
1.  **Card Container:** `className="flex flex-col relative w-full group overflow-hidden"`
2.  **Area Gambar:**
    *   Latar belakang: `bg-[#dfdede] rounded-t-[2px]`
    *   Aspek rasio WAJIB seragam: `aspect-[3/4] md:aspect-[4/5] relative w-full flex items-center justify-center p-6`
    *   Image tag: `object-contain w-full h-full mix-blend-multiply transition-transform duration-500 group-hover:scale-105`
3.  **Balok Label Hitam (Bagian Bawah):**
    *   Wadah: `bg-[#1f1f1f] text-[#fbfbfb] flex flex-col sm:flex-row items-center justify-between px-4 lg:px-6 py-3 rounded-b-[2px] min-h-[48px] lg:h-[54px]`
    *   Tipografi Nama: `font-sans font-semibold text-[16px] lg:text-[20px] tracking-[1.5px] lg:tracking-[2.4px] uppercase truncate w-full sm:w-auto text-left`
    *   Tipografi Harga: `font-sans font-semibold text-[14px] lg:text-[18px] lg:tracking-[1.5px] uppercase mt-1 sm:mt-0 whitespace-nowrap`

### Langkah 6: Tombol "All Products"
Posisikan tombol ini di bagian bawah tengah layar.
1.  **Wadah Tombol:** `className="w-full flex justify-center lg:justify-start lg:absolute lg:left-[calc(45.83%-7px)] lg:bottom-[40px] mt-10 lg:mt-0"` (Atau letakkan di bawah grid dengan margin standar secara normal jika layout absolute terlalu kaku). *Rekomendasi:* Letakkan saja tepat di bawah grid menggunakan `flex justify-center mt-12` agar responsif.
2.  **Styling Tombol:**
    `className="inline-flex items-center justify-center gap-4 w-[200px] h-[50px] lg:w-[199px] lg:h-[59px] border border-[#1f1f1f] rounded-[2px] font-sans font-medium text-[18px] lg:text-[20px] text-[#1f1f1f] hover:bg-[#1f1f1f] hover:text-[#fbfbfb] transition-all group duration-300"`
3.  **Animasi Panah (Arrow Icon):**
    Gunakan asset SVG dari `ASSETS.newArrival.arrowRight` dengan animasi gerak horizontal saat di-hover.
    `className="w-[18px] h-[10px] object-contain rotate-90 group-hover:translate-x-1.5 transition-transform filter invert-[12%] sepia-[11%] saturate-[0%] hue-rotate-[180deg] brightness-[95%] contrast-[95%] group-hover:invert-0"`

### Langkah 7: Validasi dan Review (Final Check)
Setelah selesai menyusun kode:
1. Pastikan warna yang digunakan mengambil *project token* atau warna hex yang spesifik di Figma (seperti `#fbfbfb`, `#1f1f1f`, `#dfdede`).
2. Uji di layar HP (`390px`). Tombol filter harus bisa terbaca, dan produk bisa di-scroll secara horizontal (swipe) atau turun ke bawah jika memakai 1 kolom.
3. Hover tiap kartu produk untuk memastikan animasi *zoom* ringan berjalan tanpa memecah layout.
4. Hover tombol "All Products" untuk memastikan panah maju ke arah kanan dan warna berbalik (hitam ke putih).

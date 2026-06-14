# Rencana Perbaikan: Solusi Modal Quick View Terhalang Header (React Portal) & Tombol Close Lebih Jelas

Dokumen ini berisi panduan teknis yang sangat mendetail untuk menyelesaikan masalah UI/UX pada modal Quick View:
1. **Modal terhalang oleh Header**: Masalah ini disebabkan oleh pembentukan *Stacking Context* lokal oleh elemen pembungkus `motion.div` di parent component (`NewArrival.tsx`, `BestSeller.tsx`), sehingga properti `z-[100]` pada modal kalah dibanding `z-50` milik Header yang berada di level root. Solusinya adalah memindahkan modal ke level root menggunakan **React Portal**.
2. **Tombol Close (X) Kurang Jelas & Terpotong**: Memperbaiki styling tombol agar lebih menonjol dan memastikan tidak terpotong setelah masalah stacking context selesai.

---

## 1. Analisis Teknis & Solusi

### Stacking Context & React Portal
Elemen pembungkus di `NewArrival.tsx` memiliki animasi framer-motion (`layout`, `opacity`, `y`). Properti-properti ini secara otomatis membuat *stacking context* baru di browser. Akibatnya, elemen `fixed z-[100]` di dalamnya tidak akan diukur relatif terhadap seluruh layar (viewport), melainkan relatif terhadap kontainer pembungkusnya yang berada di bawah Header.

Dengan **React Portal** (`createPortal`), kita merender JSX modal secara fisik langsung di bawah `<body>` (root dokumen), sehingga modal benar-benar lepas dari stacking context komponen induknya dan dapat tampil di atas Header secara sempurna.

---

## 2. Langkah-langkah Perbaikan Detail

Buka file **`src/components/ProductCard.tsx`** dan lakukan langkah-barang berikut:

### Langkah 1: Tambahkan Import `createPortal`
Tambahkan import `createPortal` dari `react-dom` di bagian atas file.
```tsx
import { useState, useEffect } from "react";
import { createPortal } from "react-dom"; // <-- Tambahkan ini
import { motion, AnimatePresence } from "motion/react";
import { X, Check } from "lucide-react";
```

### Langkah 2: Tambahkan State `mounted` untuk Menghindari Isu SSR (Hydration)
Karena aplikasi menggunakan TanStack Start (SSR), objek global `document` tidak tersedia di sisi server. Kita harus memastikan portal hanya dirender di sisi klien (*hydration safe*).

Di awal fungsi `ProductCard`, tambahkan state `mounted`:
```tsx
export default function ProductCard({
  image,
  title,
  price,
  delay = 0,
}: ProductCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState("M");
  const [isAdded, setIsAdded] = useState(false);
  const [mounted, setMounted] = useState(false); // <-- Tambahkan ini

  // Tambahkan useEffect untuk menandai ketika komponen sudah ter-mount di client
  useEffect(() => {
    setMounted(true);
  }, []);

  // Keyboard navigation & body scroll lock (yang sudah ada)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);
```

### Langkah 3: Bungkus Modal dengan `createPortal`
Bungkus bagian JSX modal `<AnimatePresence>` (atau elemen di dalamnya) dengan logika portal. Kita meletakkan `createPortal` di dalam `<AnimatePresence>` agar animasi keluar (*exit animation*) framer-motion tetap berjalan normal.

**Sebelumnya:**
```tsx
      {/* Quick View Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            ...
          >
            ...
          </motion.div>
        )}
      </AnimatePresence>
```

**Ubah menjadi:**
```tsx
      {/* Quick View Modal */}
      <AnimatePresence>
        {isOpen && mounted && typeof document !== "undefined"
          ? createPortal(
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/70 backdrop-blur-xs z-[100] flex items-center justify-center p-4 cursor-default"
                onClick={() => setIsOpen(false)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ type: "spring", duration: 0.5 }}
                  className="bg-[#1c1c1c] text-[#fbfbfb] border border-neutral-800 rounded-lg p-6 max-w-2xl w-full relative max-h-[95vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Close Button */}
                  <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 bg-neutral-800 text-[#fbfbfb] hover:bg-red-600 transition-colors duration-200 p-2 rounded-full shadow-lg z-25 flex items-center justify-center cursor-pointer border border-neutral-700/50"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Product Image */}
                  <div className="bg-[#dfdede] rounded-md overflow-hidden aspect-[3/4] flex items-center justify-center p-6">
                    <img src={image} alt={title} className="w-full h-full object-contain" />
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-col justify-between h-full py-2">
                    {/* ... sisa konten info produk yang sudah ada ... */}
                  </div>
                </motion.div>
              </motion.div>,
              document.body
            )
          : null}
      </AnimatePresence>
```

---

## 3. Verifikasi & Pengujian

1. **Jalankan Aplikasi**: Pastikan server lokal berjalan (`npm run dev`).
2. **Pemicu Modal**: Klik tombol "Quick View" pada salah satu produk di section mana saja (New Arrival / Best Seller).
3. **Verifikasi Posisi Layer**:
   - Modal harus menutupi Header navigasi hitam secara keseluruhan.
   - Scroll bar pada body utama harus terkunci (tidak bisa di-scroll saat modal aktif).
4. **Verifikasi Tombol Close**:
   - Tombol close X di pojok kanan atas modal harus memiliki warna latar belakang kontras abu-abu gelap solid (`bg-neutral-800`) dengan border tipis.
   - Saat diarahkan kursor (hover), tombol tersebut harus berubah menjadi merah (`hover:bg-red-600`) dengan halus.
   - Menekan tombol tersebut atau area luar modal harus menutup modal secara instan dengan animasi memudar (*fade-out*).

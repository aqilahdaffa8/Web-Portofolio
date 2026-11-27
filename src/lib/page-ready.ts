/**
 * Penanda "loader sudah selesai". Komponen yang punya animasi masuk (mis. Hero)
 * menunggu sinyal ini supaya animasinya tidak berjalan di balik loader.
 * Setelah load pertama, flag tetap true, jadi pindah halaman lewat link
 * langsung jalan tanpa menunggu.
 */
const EVENT = "page-loader:done";

declare global {
  interface Window {
    __pageReady?: boolean;
  }
}

export function markPageReady() {
  window.__pageReady = true;
  window.dispatchEvent(new Event(EVENT));
}

/** Jalankan cb begitu loader selesai (atau langsung kalau sudah). Mengembalikan fungsi cleanup. */
export function onPageReady(cb: () => void): () => void {
  if (window.__pageReady) {
    cb();
    return () => {};
  }
  window.addEventListener(EVENT, cb, { once: true });
  return () => window.removeEventListener(EVENT, cb);
}

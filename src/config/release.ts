/**
 * ============================================================================
 * KONFIGURASI RILIS, LINK DOWNLOAD, & KOMUNITAS SMOOTHCAM v5.0 (LIQUID GLASS)
 * ============================================================================
 * Ubah file ini saja saat aplikasi sudah resmi dirilis atau ketika link APK /
 * Telegram berubah. Tidak perlu mengedit file komponen lainnya.
 */

/**
 * Link download utama file APK SmoothCam v5.0.
 * Saat ini menggunakan dummy link untuk uji coba.
 *
 * Cara mengganti saat rilis nanti:
 * 1. Ganti nilai `DOWNLOAD_URL` di bawah ini dengan link langsung file APK Anda,
 *    contohnya:
 *    - GitHub Releases: "https://github.com/slayedkaito/smoothcam-web/releases/download/v5.0/SmoothCam-v5.0.apk"
 *    - Google Drive / Mirror: "https://drive.google.com/uc?export=download&id=..."
 *    - File lokal di folder `public/`: "/downloads/SmoothCam-v5.0.apk"
 * 2. Simpan file ini, lalu commit & push ke GitHub (Vercel akan otomatis
 *    rebuild & deploy dalam ~1 menit).
 */
export const DOWNLOAD_URL =
  "https://github.com/slayedkaito/smoothcam-web/releases/download/V6.0/SmoothCam_v6.0.Alpha_Elliowz.AmiaXf.1.apk";

export const DOWNLOAD_SHA256 =
  "bc77ae7fd343df7b40e8ce3544f9aa8663e9d2c41c543be6138f711c28a721ad";

/**
 * Link download opsional untuk versi uji coba / eksperimental (v5.2 Unstable).
 */
export const UNSTABLE_DOWNLOAD_URL =
  "https://github.com/slayedkaito/smoothcam-web/releases/download/V5.2/SmoothCam_v5.2.Unstable._Elliowz.AmiaXf.apk";

/**
 * Link donasi resmi developer SmoothCam (Saweria).
 */
export const DONATE_URL = "https://saweria.co/elliowz";

export const UNSTABLE_VERSION = {
  version: "5.2",
  apkSize: "115.6 MB",
} as const;

/**
 * Link Komunitas & Channel Update Telegram Resmi SmoothCam.
 */
export const TELEGRAM_GROUP_URL = "https://t.me/smoothcam1";
export const TELEGRAM_CHANNEL_URL = "https://t.me/smoothcam";

/**
 * Tanggal dan jam rilis resmi (menggunakan zona waktu WIB / UTC+7 / Asia/Jakarta).
 * Format ISO-8601 wajib menyertakan "+07:00" agar akurat di seluruh dunia.
 * Target: 4 Desember 2026 pukul 15:00 WIB.
 */
export const RELEASE_TIMESTAMP = "2026-12-04T15:00:00+07:00";

/**
 * Label teks tanggal rilis per bahasa.
 */
export const RELEASE_DISPLAY_DATE = {
  id: "4 Desember 2026 • 15:00 WIB",
  en: "Dec 4, 2026 • 15:00 WIB (UTC+7)",
} as const;

/**
 * Parameter URL untuk mode uji coba (preview state "Sudah Dirilis!" sebelum
 * tanggal rilis tiba). Akses website dengan `?unlock=1` di akhir URL.
 */
export const UNLOCK_QUERY_PARAM = "unlock";

/**
 * Ringkasan informasi aplikasi SmoothCam v5.0.
 */
export const APP_INFO = {
  name: "SmoothCam v6.0",
  edition: "Liquid Glass",
  fullName: "SmoothCam v6.0 (Liquid Glass)",
  version: "6.0",
  platform: {
    id: "Android 8.0 (Oreo) – Android 17 terbaru",
    en: "Android 8.0 (Oreo) – Latest Android 17",
  },
  apkSize: "140 MB",
} as const;

export const RELEASE_CHANGELOG_V60 = [
  "SmoothCam v6.0 Alpha release (latest build & updates)",
  "Includes v5.3 features (Gallery with Photo & Video Editor, Live Photo Adjust, Recycle Bin, UI 26 Mode)",
  "General stability & performance improvements",
] as const;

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
  "https://github.com/slayedkaito/smoothcam-web/releases/download/V6.0.1/app-release.apk";

export const DOWNLOAD_SHA256 =
  "6de352bfbe6833cf7b4f389836777ed90134b7e467cc6b44519b5def3d49031f";

/**
 * Link download opsional untuk versi uji coba / eksperimental (v5.2 Unstable).
 */
export const UNSTABLE_DOWNLOAD_URL =
  "https://github.com/slayedkaito/smoothcam-web/releases/download/V5.2/SmoothCam_v5.2.Unstable._Elliowz.AmiaXf.apk";

/**
 * Link donasi resmi developer SmoothCam (Saweria).
 */
export const DONATE_URL = "https://saweria.co/elliowz";

/**
 * Link web app pendamping resmi (LUT Studio).
 */
export const LUT_STUDIO_URL = "https://lutstudio.netlify.app/";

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
  name: "SmoothCam v6.0.1",
  edition: "V6.0 Next",
  fullName: "SmoothCam v6.0.1 (V6.0 Next)",
  version: "6.0.1",
  platform: {
    id: "Android 8.0 (Oreo) – Android 17 terbaru",
    en: "Android 8.0 (Oreo) – Latest Android 17",
  },
  apkSize: "155 MB",
} as const;

export const RELEASE_CHANGELOG_V601 = [
  "Customizable Flash Timing & Balanced EV: Separate sliders in Flash menu for Flash 1 (150–1500 ms) and Flash 2 (20–250 ms) across rear LED & front screen flash, plus raised 2nd-flash exposure (-2.0 EV → -1.30 EV, up to 1/60s).",
  "Low-Light Hot Pixel Detection & Camera2 Sharpening: Auto-enabled HOT_PIXEL_MODE_HIGH_QUALITY, STATISTICS_HOT_PIXEL_MAP_MODE, EDGE_MODE_HIGH_QUALITY, and NOISE_REDUCTION_MODE_HIGH_QUALITY on low-light/Night & bursts, paired with edge-safe software impulse hot-pixel suppressor in MediaProcessor.",
  "LCH Color & Hue Control (All Photo Modes): Perceptual Oklch grading with LCH tab (Hue -180°..+180° + presets) in live GPU preview and saved JPEGs across Photo, Portrait, Night, XPan, and Pro Photo.",
  "Cleaner & Faster MiDaS Cinematic Engine: MiDaS speckle/hole cleanup and smoother foreground/background depth separation.",
  "Known Bug: Soft EIS result still shaking; must increase EV in Live Photo mode because still broken.",
] as const;

export const ARCHIVE_RELEASES = [
  {
    label: "V6.0 Alpha 1",
    url: "https://github.com/slayedkaito/smoothcam-web/releases/download/V6.0/SmoothCam_v6.0.Alpha_Elliowz.AmiaXf.1.apk",
    note: { id: "Build Alpha v6.0 sebelumnya (140 MB)", en: "Previous v6.0 Alpha build (140 MB)" },
  },
  {
    label: "V5.3",
    url: "https://github.com/slayedkaito/smoothcam-web/releases/download/V5.3/SmoothCam_v5.3_Elliowz.AmiaXf.1.apk",
    note: { id: "Gallery Editor, Live Photo Adjust, UI 26 Mode (119 MB)", en: "Gallery Editor, Live Photo Adjust, UI 26 Mode (119 MB)" },
  },
  {
    label: "V5.2 Unstable",
    url: "https://github.com/slayedkaito/smoothcam-web/releases/download/V5.2/SmoothCam_v5.2.Unstable._Elliowz.AmiaXf.apk",
    note: { id: "Uji coba • Custom EIS Session ID • Bug: Live Photo", en: "Experimental • Custom EIS Session ID • Bug: Live Photo" },
  },
  {
    label: "V5.1",
    url: "https://github.com/slayedkaito/smoothcam-web/releases/download/V5.1/SmoothCam_v5.1_EllioWz.Amiaxf.apk",
    note: { id: "ARM64 + ARMv7 (32-bit), Soft Gyro 4x", en: "ARM64 + ARMv7 (32-bit), Soft Gyro 4x" },
  },
  {
    label: "V5 LTS",
    url: "https://github.com/slayedkaito/smoothcam-web/releases/download/V5.0/SmoothCam_v5_Elliowz.Amiaxf_arm64.apk",
    note: { id: "Rilis stabil perdana v5.0 (ARM64)", en: "Initial v5.0 stable release (ARM64)" },
  },
] as const;

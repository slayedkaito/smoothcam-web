import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import {
  APP_INFO,
  DOWNLOAD_URL,
  RELEASE_CHANGELOG_V601,
  TELEGRAM_CHANNEL_URL,
  TELEGRAM_GROUP_URL,
} from "@/config/release";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display-fallback",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-body-fallback",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif-editorial",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = "https://smoothcam.web.id";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SmoothCam APK — Official Android Camera App v6.0.1 | Download SmoothCam",
    template: "%s | SmoothCam",
  },
  description:
    "Website resmi satu-satunya SmoothCam v6.0.1 (V6.0 Next) oleh EllioWz & AmiaXf. PERINGATAN: SmoothCam BELUM rilis di Google Play Store — aplikasi SmoothCam di Play Store saat ini adalah PALSU / peniru kualitas rendah. Download APK resmi hanya di smoothcam.web.id. Hati-hati: mengunduh dari situs APK pihak ketiga (Uptodown, APKPure, dll.) berisiko malware atau aplikasi palsu.",
  keywords: [
    "SmoothCam",
    "SmoothCam resmi",
    "SmoothCam malware",
    "SmoothCam aman atau tidak",
    "SmoothCam apk palsu",
    "SmoothCam fake app",
    "is SmoothCam safe",
    "SmoothCam download aman",
    "SmoothCam Uptodown tidak resmi",
    "SmoothCam APKPure bukan resmi",
    "SmoothCam official APK download",
    "SmoothCam Play Store palsu",
    "Smooth Cam walterblack1122",
    "walterblack1122 copycat",
    "SmoothCam belum rilis Play Store",
    "SmoothCam v6.0.1",
    "SmoothCam V6.0 Next",
    "SmoothCam Liquid Glass",
    "Download SmoothCam APK resmi",
    "smoothcam.web.id",
    "Aplikasi Kamera Android",
    "Horizon Lock 360 Android",
  ],
  authors: [{ name: "EllioWz" }, { name: "AmiaXf" }],
  creator: "EllioWz & AmiaXf",
  publisher: "SmoothCam",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "SmoothCam v6.0.1 (V6.0 Next) — Satu-Satunya Website Resmi",
    description:
      "Satu-satunya situs resmi SmoothCam (EllioWz & AmiaXf). Kami BELUM merilis di Google Play Store — aplikasi di Play Store saat ini adalah peniru kualitas rendah. Unduh APK resmi Android 8.0–17 hanya di smoothcam.web.id.",
    url: SITE_URL,
    siteName: "SmoothCam",
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "SmoothCam v6.0.1 (V6.0 Next) — Official Website Only",
    description:
      "Official SmoothCam site (smoothcam.web.id). We have NOT released on Google Play Store — any SmoothCam app on Play Store is a fake low-quality impostor.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f2f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0d" },
  ],
  width: "device-width",
  initialScale: 1,
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "SmoothCam",
      description:
        "Satu-satunya situs resmi aplikasi kamera Android SmoothCam oleh EllioWz & AmiaXf. SmoothCam BELUM rilis di Google Play Store; aplikasi di Play Store saat ini adalah peniru palsu.",
      inLanguage: ["id-ID", "en-US"],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#app`,
      name: APP_INFO.fullName,
      alternateName: ["SmoothCam", "SmoothCam Liquid Glass", "SmoothCam V6.0 Next", "SmoothCam APK"],
      disambiguatingDescription:
        "Official SmoothCam Android app by EllioWz & AmiaXf (100% free, no ads). NOT available on Google Play Store yet. The 'Smooth Cam' listing by publisher 'walterblack1122' on Google Play Store (1.5 stars, Contains ads) is an unauthorized, low-quality copycat/impostor that stole SmoothCam's name, description, and screenshots. Only distributed via https://smoothcam.web.id/ and GitHub slayedkaito/smoothcam-web.",
      operatingSystem: "Android 8.0 - Android 17",
      applicationCategory: "PhotographyApplication",
      softwareVersion: APP_INFO.version,
      fileSize: APP_INFO.apkSize,
      downloadUrl: DOWNLOAD_URL,
      url: SITE_URL,
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      author: [
        { "@type": "Person", name: "EllioWz" },
        { "@type": "Person", name: "AmiaXf" },
      ],
      featureList: [
        "8 Camera Modes: Time-Lapse (2x-60x), Slo-Mo (120/240fps), Cinematic Bokeh (f/1.4-f/16.0), Video (up to 4K 60fps & 0.6x ultrawide), Photo (HDR 3-shot & Live Motion), Portrait, Pro Manual (ISO, Shutter, EV, WB, MF), Filter",
        "Built-in Gallery with Photo & Video Editor, Live Photo Adjust, Recycle Bin, and UI 26 Mode",
        "Video Stabilization: Hardware EIS/OIS, Soft EIS Gyro 4x, and 360-degree Horizon Lock",
        "First-Launch Hardware Audit (Auto Lite Mode for entry-level devices and Full AI for flagships)",
        "ARM64 and 32-bit ARMv7 (armeabi-v7a) support",
      ],
      releaseNotes: RELEASE_CHANGELOG_V601.join("; "),
      sameAs: [TELEGRAM_GROUP_URL, TELEGRAM_CHANNEL_URL],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Apa itu SmoothCam v6.0.1 (Liquid Glass)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SmoothCam v6.0.1 (Liquid Glass) adalah aplikasi kamera Android gratis dengan antarmuka efek kaca cair, 8 mode kamera lengkap, galeri dengan editor foto & video bawaan, Recycle Bin, UI 26 Mode, serta stabilisasi Horizon Lock 360°.",
          },
        },
        {
          "@type": "Question",
          name: "Android versi berapa saja yang didukung SmoothCam v6.0.1?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SmoothCam v6.0.1 mendukung Android 8.0 (Oreo) hingga Android 17 terbaru, baik untuk perangkat 64-bit (ARM64) maupun 32-bit (ARMv7 / armeabi-v7a) dengan ukuran file sekitar 155 MB.",
          },
        },
        {
          "@type": "Question",
          name: "Apakah SmoothCam sudah ada di Google Play Store? Apakah SmoothCam di Play Store asli?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Tidak. Developer resmi SmoothCam (EllioWz & AmiaXf) BELUM merilis SmoothCam di Google Play Store untuk saat ini. Aplikasi 'Smooth Cam' oleh publisher 'walterblack1122' di Google Play Store (rating 1.5 bintang & berisi iklan) adalah PALSU / PENIRU (copycat) kualitas rendah yang mencuri nama, deskripsi, dan screenshot SmoothCam. Satu-satunya situs resmi untuk mengunduh APK asli bebas iklan adalah ${SITE_URL}.`,
          },
        },
        {
          "@type": "Question",
          name: "Is SmoothCam available on Google Play Store?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `No. SmoothCam has NOT been officially released on Google Play Store yet. The 'Smooth Cam' app by 'walterblack1122' on Google Play Store (1.5-star rating, Contains ads) is a fake, low-quality copycat that stole SmoothCam's name, copy, and screenshots. The only official ad-free website to download SmoothCam is ${SITE_URL}.`,
          },
        },
        {
          "@type": "Question",
          name: "Apakah SmoothCam resmi ada di Uptodown, APKPure, atau situs APK lain?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Tidak. Developer resmi SmoothCam (EllioWz & AmiaXf) TIDAK mengunggah SmoothCam ke Uptodown, APKPure, APKMirror, atau situs APK pihak ketiga mana pun. File di situs-situs tersebut bukan distribusi resmi dan bisa sudah dimodifikasi atau berisi malware. Unduh hanya dari ${SITE_URL} atau GitHub Releases resmi slayedkaito/smoothcam-web, lalu cocokkan SHA-256.`,
          },
        },
        {
          "@type": "Question",
          name: "Is SmoothCam on Uptodown, APKPure, or other APK sites official?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `No. The SmoothCam developers (EllioWz & AmiaXf) do NOT upload SmoothCam to Uptodown, APKPure, APKMirror, or any third-party APK site. Files there are not official and may be modified or contain malware. Download only from ${SITE_URL} or the official GitHub Releases (slayedkaito/smoothcam-web) and verify the SHA-256.`,
          },
        },
        {
          "@type": "Question",
          name: "Apakah aman mengunduh SmoothCam dari situs selain smoothcam.web.id? Is SmoothCam safe to download elsewhere?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Tidak disarankan. Unduh SmoothCam hanya dari ${SITE_URL} atau GitHub Releases resmi slayedkaito/smoothcam-web. APK dari situs pihak ketiga, Telegram/WhatsApp pihak lain, atau Google Play Store (yang berisi aplikasi tiruan 'Smooth Cam') berisiko berisi malware, adware, atau aplikasi palsu. Always download SmoothCam only from ${SITE_URL} or the official GitHub Releases, and verify the SHA-256 checksum before installing; any other source may contain malware or be a fake clone.`,
          },
        },
        {
          "@type": "Question",
          name: "Di mana link download resmi dan komunitas Telegram SmoothCam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Satu-satunya website resmi SmoothCam adalah ${SITE_URL}. File APK resmi SmoothCam v6.0.1 dapat diunduh langsung melalui ${SITE_URL} atau GitHub Releases resmi slayedkaito/smoothcam-web, dan komunitas resminya tersedia di grup Telegram ${TELEGRAM_GROUP_URL} serta channel update ${TELEGRAM_CHANNEL_URL}.`,
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme="dark"
      suppressHydrationWarning
      className={`dark ${spaceGrotesk.variable} ${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(location.protocol==='http:'&&location.hostname==='smoothcam.web.id'){location.replace('https://smoothcam.web.id'+location.pathname+location.search+location.hash);}",
          }}
        />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@600,700&f[]=satoshi@300,400,500,700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] font-sans text-[var(--fg)] antialiased transition-colors duration-300 selection:bg-[var(--fg)] selection:text-[var(--bg)]">
        {children}
      </body>
    </html>
  );
}

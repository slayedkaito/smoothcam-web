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
    default: "SmoothCam v6.0.1 (Liquid Glass) — Aplikasi Kamera Android Pro & Stabil",
    template: "%s | SmoothCam",
  },
  description:
    "Download SmoothCam v6.0.1 (Liquid Glass) APK resmi untuk Android 8.0–17 (ARM64 & ARMv7, 155 MB). Dilengkapi 8 mode kamera, New Gallery dengan Photo & Video Editor, Recycle Bin, UI 26 Mode, serta stabilisasi Horizon Lock 360°.",
  keywords: [
    "SmoothCam",
    "SmoothCam v6.0.1",
    "SmoothCam Liquid Glass",
    "Download SmoothCam APK",
    "Aplikasi Kamera Android",
    "Kamera Stabil Android",
    "Horizon Lock 360 Android",
    "Cinematic Video Camera Android",
    "Pro Camera APK ARM64 ARMv7",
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
    title: "SmoothCam v6.0.1 (Liquid Glass) — Kamera Android Sinematik & Stabil",
    description:
      "Aplikasi kamera Android dengan antarmuka Liquid Glass, 8 mode kamera lengkap, Gallery & Editor bawaan, Horizon Lock 360°, dan kontrol manual Pro. Gratis untuk Android 8.0–17.",
    url: SITE_URL,
    siteName: "SmoothCam",
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "SmoothCam v6.0.1 (Liquid Glass) — Android Camera App",
    description:
      "8 mode kamera lengkap, Photo & Video Editor bawaan, bokeh sinematik real-time, Horizon Lock 360°, dan kontrol Pro manual untuk Android 8.0–17.",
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
        "Situs resmi aplikasi kamera Android SmoothCam v6.0.1 (Liquid Glass).",
      inLanguage: ["id-ID", "en-US"],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#app`,
      name: APP_INFO.fullName,
      alternateName: ["SmoothCam", "SmoothCam Liquid Glass", "SmoothCam APK"],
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
          name: "Di mana link download resmi dan komunitas Telegram SmoothCam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `File APK resmi SmoothCam v6.0.1 dapat diunduh melalui situs resmi ${SITE_URL}, dan komunitas resminya tersedia di grup Telegram ${TELEGRAM_GROUP_URL} serta channel update ${TELEGRAM_CHANNEL_URL}.`,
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

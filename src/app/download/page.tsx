import type { Metadata } from "next";
import Link from "next/link";
import { ThemeProvider } from "@/components/ThemeProvider";
import {
  APP_INFO,
  ARCHIVE_RELEASES,
  DOWNLOAD_SHA256,
  DOWNLOAD_URL,
  RELEASE_CHANGELOG_V601,
} from "@/config/release";

const SITE_URL = "https://smoothcam.web.id";

export const metadata: Metadata = {
  title: "Download SmoothCam APK for Android (Official) — Install Guide & Versions",
  description:
    "Download SmoothCam APK for Android from the official source only. Latest v6.0.1, SHA-256 checksum, step-by-step install guide, and older versions. Unduh APK SmoothCam resmi untuk Android: panduan instalasi, checksum, dan versi lama.",
  alternates: { canonical: "/download" },
  robots: { index: true, follow: true },
};

const STEPS_EN = [
  "Download the APK from the official button on this page (hosted on our GitHub Releases).",
  "Compare the file's SHA-256 with the checksum shown below.",
  "Open the downloaded file on your phone and allow installing apps from your browser or file manager if Android asks.",
  "Tap Install, then open SmoothCam and let the first-launch hardware check finish.",
];

const STEPS_ID = [
  "Unduh APK lewat tombol resmi di halaman ini (disimpan di GitHub Releases kami).",
  "Cocokkan SHA-256 file dengan checksum yang tertera di bawah.",
  "Buka file di HP Anda dan izinkan pemasangan dari browser atau pengelola file jika Android menanyakannya.",
  "Ketuk Pasang, lalu buka SmoothCam dan tunggu pemeriksaan perangkat saat pertama kali selesai.",
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HowTo",
      name: "How to download and install SmoothCam APK on Android",
      step: STEPS_EN.map((text, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        text,
      })),
    },
    {
      "@type": "SoftwareApplication",
      name: APP_INFO.fullName,
      operatingSystem: "Android 8.0 - Android 17",
      applicationCategory: "PhotographyApplication",
      softwareVersion: APP_INFO.version,
      downloadUrl: DOWNLOAD_URL,
      installUrl: `${SITE_URL}/download`,
      url: SITE_URL,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: [
        { "@type": "Person", name: "EllioWz" },
        { "@type": "Person", name: "AmiaXf" },
      ],
    },
  ],
};

export default function DownloadPage() {
  return (
    <ThemeProvider>
      <main className="min-h-screen bg-[var(--bg)] px-4 py-14 text-[var(--fg)] sm:px-8 sm:py-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            ← smoothcam.web.id
          </Link>

          <h1 className="mt-6 font-display text-3xl font-bold uppercase tracking-[-0.03em] sm:text-5xl">
            Download SmoothCam APK
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
            Official SmoothCam camera app for Android {APP_INFO.platform.en}.
            Version {APP_INFO.version}, {APP_INFO.apkSize}, free and ad-free,
            by EllioWz &amp; AmiaXf. / Aplikasi kamera SmoothCam resmi untuk
            Android, gratis dan bebas iklan.
          </p>

          <a
            href={DOWNLOAD_URL}
            className="mt-6 inline-flex items-center rounded-full bg-[var(--fg)] px-7 py-3.5 text-sm font-medium uppercase tracking-[0.08em] text-[var(--bg)]"
          >
            Download SmoothCam v{APP_INFO.version} (APK)
          </a>
          <div className="mt-3 break-all font-mono text-[10px] text-[var(--fg-muted)]">
            SHA-256: {DOWNLOAD_SHA256}
          </div>

          <h2 className="mt-12 font-display text-2xl font-bold uppercase tracking-[-0.03em]">
            How to install SmoothCam on Android
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
            {STEPS_EN.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>

          <h2 className="mt-10 font-display text-2xl font-bold uppercase tracking-[-0.03em]">
            Cara memasang SmoothCam di Android
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
            {STEPS_ID.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>

          <h2 className="mt-12 font-display text-2xl font-bold uppercase tracking-[-0.03em]">
            What&apos;s new in v{APP_INFO.version}
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--fg-secondary)]">
            {RELEASE_CHANGELOG_V601.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>

          <h2 className="mt-12 font-display text-2xl font-bold uppercase tracking-[-0.03em]">
            Older versions / Versi lama
          </h2>
          <ul className="mt-4 divide-y divide-[var(--border-hairline)] text-sm">
            {ARCHIVE_RELEASES.map((item) => (
              <li
                key={item.label}
                className="flex flex-wrap items-center justify-between gap-2 py-3"
              >
                <span>
                  <span className="font-semibold">{item.label}</span>{" "}
                  <span className="text-[var(--fg-muted)]">
                    — {item.note.en}
                  </span>
                </span>
                <a className="underline" href={item.url}>
                  APK
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-xs leading-relaxed text-[var(--fg-muted)]">
            Distribution notice:{" "}
            <Link className="underline" href="/klarifikasi">
              /klarifikasi
            </Link>
          </p>
        </div>
      </main>
    </ThemeProvider>
  );
}

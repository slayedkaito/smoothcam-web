import type { Metadata } from "next";
import Link from "next/link";
import { ThemeProvider } from "@/components/ThemeProvider";
import {
  DOWNLOAD_SHA256,
  TELEGRAM_CHANNEL_URL,
  TELEGRAM_GROUP_URL,
} from "@/config/release";

const SITE_URL = "https://smoothcam.web.id";
const RELEASES_URL = "https://github.com/slayedkaito/smoothcam-web/releases";

export const metadata: Metadata = {
  title: "Klarifikasi Resmi / Official Statement — SmoothCam",
  description:
    "Klarifikasi resmi dari EllioWz & AmiaXf: SmoothCam belum dirilis di Google Play Store dan hanya didistribusikan lewat smoothcam.web.id dan GitHub Releases. Aplikasi serupa di Play Store adalah peniru. Official statement: SmoothCam is not on Google Play Store; beware of copycats and third-party APK sites.",
  alternates: { canonical: "/klarifikasi" },
  robots: { index: true, follow: true },
};

const ID_POINTS = [
  "SmoothCam saat ini belum dirilis di Google Play Store. Kami belum pernah mengunggah SmoothCam ke Play Store.",
  "Aplikasi yang beredar di Play Store dengan nama, versi, dan deskripsi yang sangat mirip dengan SmoothCam bukan berasal dari kami. Aplikasi itu adalah peniru berkualitas rendah dan tidak berafiliasi dengan EllioWz maupun AmiaXf.",
  "SmoothCam hanya didistribusikan lewat website resmi ini dan GitHub Releases resmi kami.",
  "Berhati-hatilah saat mengunduh dari situs lain (termasuk situs kumpulan APK, tautan di grup pihak ketiga, atau file kiriman orang lain). File di sana bisa saja dimodifikasi dan berpotensi mengandung malware atau berupa aplikasi palsu.",
  "Setelah mengunduh, cocokkan SHA-256 file dengan nilai yang tercantum di halaman utama sebelum memasang.",
];

const EN_POINTS = [
  "SmoothCam has not been released on Google Play Store. We have never uploaded SmoothCam to the Play Store.",
  "Apps on the Play Store with a very similar name, version, and description are not from us. They are low-quality copycats and are not affiliated with EllioWz or AmiaXf.",
  "SmoothCam is distributed only through this official website and our official GitHub Releases.",
  "Be careful when downloading from other sites (including APK aggregator sites, links in third-party groups, or files sent by others). Those files may have been modified and could contain malware or be fake apps.",
  "After downloading, compare the file's SHA-256 with the value shown on the main page before installing.",
];

export default function KlarifikasiPage() {
  return (
    <ThemeProvider>
      <main className="min-h-screen bg-[var(--bg)] px-4 py-14 text-[var(--fg)] sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            ← smoothcam.web.id
          </Link>

          <h1 className="mt-6 font-display text-3xl font-bold uppercase tracking-[-0.03em] sm:text-5xl">
            Klarifikasi Resmi
          </h1>
          <p className="mt-3 text-sm text-[var(--fg-secondary)]">
            Disampaikan oleh EllioWz &amp; AmiaXf, developer SmoothCam.
          </p>

          <section lang="id" className="mt-8 space-y-3">
            <ul className="space-y-3 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
              {ID_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <hr className="my-10 border-[var(--border-hairline)]" />

          <h2 className="font-display text-2xl font-bold uppercase tracking-[-0.03em] sm:text-3xl">
            Official Statement
          </h2>
          <p className="mt-3 text-sm text-[var(--fg-secondary)]">
            From EllioWz &amp; AmiaXf, the developers of SmoothCam.
          </p>

          <section lang="en" className="mt-8 space-y-3">
            <ul className="space-y-3 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
              {EN_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-10 space-y-2 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 text-xs leading-relaxed text-[var(--fg-secondary)]">
            <div>
              <span className="font-semibold text-[var(--fg)]">Website:</span>{" "}
              <a className="underline" href={SITE_URL}>
                {SITE_URL}
              </a>
            </div>
            <div>
              <span className="font-semibold text-[var(--fg)]">GitHub Releases:</span>{" "}
              <a className="underline" href={RELEASES_URL}>
                {RELEASES_URL}
              </a>
            </div>
            <div>
              <span className="font-semibold text-[var(--fg)]">Telegram:</span>{" "}
              <a className="underline" href={TELEGRAM_GROUP_URL}>
                {TELEGRAM_GROUP_URL}
              </a>{" "}
              •{" "}
              <a className="underline" href={TELEGRAM_CHANNEL_URL}>
                {TELEGRAM_CHANNEL_URL}
              </a>
            </div>
            <div className="break-all font-mono text-[10px] text-[var(--fg-muted)]">
              SHA-256 (latest): {DOWNLOAD_SHA256}
            </div>
          </div>
        </div>
      </main>
    </ThemeProvider>
  );
}

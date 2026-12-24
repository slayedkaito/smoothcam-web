"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import {
  APP_INFO,
  TELEGRAM_CHANNEL_URL,
  TELEGRAM_GROUP_URL,
} from "@/config/release";

interface FaqItem {
  q: { id: string; en: string };
  a: { id: string; en: string };
  link?: { href: string; label: { id: string; en: string }; external?: boolean };
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: {
      id: `Apa itu ${APP_INFO.name} (Liquid Glass)?`,
      en: `What is ${APP_INFO.name} (Liquid Glass)?`,
    },
    a: {
      id: `${APP_INFO.name} adalah aplikasi kamera Android gratis dan bebas iklan oleh EllioWz & AmiaXf. Dilengkapi antarmuka efek kaca cair, 8 mode kamera lengkap, galeri dengan editor foto & video bawaan, serta stabilisasi Horizon Lock 360°.`,
      en: `${APP_INFO.name} is a free, ad-free Android camera app built by EllioWz & AmiaXf. It features a Liquid Glass interface, 8 camera modes, a built-in gallery with photo & video editor, and 360° Horizon Lock stabilization.`,
    },
  },
  {
    q: {
      id: "Apakah SmoothCam sudah ada di Google Play Store?",
      en: "Is SmoothCam available on Google Play Store?",
    },
    a: {
      id: "Belum. Developer resmi SmoothCam belum merilis aplikasi ini di Google Play Store. Aplikasi bernama “Smooth Cam” yang beredar di Play Store saat ini (oleh walterblack1122, berisi iklan) bukan dari kami dan merupakan tiruan tidak resmi.",
      en: "No. SmoothCam has not been officially released on Google Play Store yet. The “Smooth Cam” listing currently on Play Store (by walterblack1122, contains ads) is not from us and is an unauthorized copycat.",
    },
    link: {
      href: "/klarifikasi",
      label: { id: "Baca klarifikasi resmi", en: "Read official statement" },
    },
  },
  {
    q: {
      id: "Apakah SmoothCam di Uptodown, APKPure, atau situs APK lain resmi?",
      en: "Is SmoothCam on Uptodown, APKPure, or other APK sites official?",
    },
    a: {
      id: "Tidak. Kami tidak mengunggah SmoothCam ke Uptodown, APKPure, APKMirror, maupun situs APK pihak ketiga lainnya. File dari sumber tersebut tidak diverifikasi dan berisiko telah dimodifikasi atau mengandung malware.",
      en: "No. We do not upload SmoothCam to Uptodown, APKPure, APKMirror, or any other third-party APK site. Files from those sources are unverified and may be modified or contain malware.",
    },
  },
  {
    q: {
      id: "Bagaimana cara memastikan file APK yang diunduh asli dan aman?",
      en: "How can I verify that the APK I downloaded is genuine and safe?",
    },
    a: {
      id: "Unduh hanya melalui smoothcam.web.id atau GitHub Releases resmi (slayedkaito/smoothcam-web), lalu cocokkan nilai checksum SHA-256 file Anda dengan yang tertera di halaman download.",
      en: "Download only from smoothcam.web.id or our official GitHub Releases (slayedkaito/smoothcam-web), then compare the file's SHA-256 checksum with the value published on our download page.",
    },
    link: {
      href: "/download",
      label: { id: "Buka halaman download", en: "Open download page" },
    },
  },
  {
    q: {
      id: `Android versi berapa saja yang didukung ${APP_INFO.name}?`,
      en: `Which Android versions does ${APP_INFO.name} support?`,
    },
    a: {
      id: `Mendukung Android 8.0 (Oreo) hingga Android 17 terbaru untuk perangkat 64-bit (ARM64) maupun 32-bit (ARMv7 / armeabi-v7a) dengan ukuran file sekitar ${APP_INFO.apkSize}.`,
      en: `Supports Android 8.0 (Oreo) through the latest Android 17 on both 64-bit (ARM64) and 32-bit (ARMv7 / armeabi-v7a) devices, with an APK size of approximately ${APP_INFO.apkSize}.`,
    },
  },
  {
    q: {
      id: "Di mana komunitas dan channel update resmi SmoothCam?",
      en: "Where are the official SmoothCam community and update channels?",
    },
    a: {
      id: `Grup diskusi resmi tersedia di ${TELEGRAM_GROUP_URL} dan channel update resmi di ${TELEGRAM_CHANNEL_URL}.`,
      en: `Join the official discussion group at ${TELEGRAM_GROUP_URL} and follow the update channel at ${TELEGRAM_CHANNEL_URL}.`,
    },
    link: {
      href: TELEGRAM_CHANNEL_URL,
      label: { id: "Buka Telegram Update", en: "Open Telegram Updates" },
      external: true,
    },
  },
];

export default function FaqSection() {
  const { locale } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  return (
    <section
      id="faq"
      className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-8 sm:py-24"
    >
      <Reveal>
        <div className="mb-10 text-center sm:mb-12">
          <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--fg-muted)]">
            FAQ
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-[var(--fg)] sm:text-4xl">
            {locale === "id"
              ? "Pertanyaan Umum"
              : "Frequently Asked Questions"}
          </h2>
        </div>
      </Reveal>

      <Reveal delayMs={80}>
        <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q.en} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[var(--fg)] focus:outline-none sm:py-5"
                >
                  <span className="text-sm font-medium leading-snug text-[var(--fg)] sm:text-base">
                    {item.q[locale]}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--fg-muted)] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[var(--fg)]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 pr-8 text-xs leading-relaxed text-[var(--fg-secondary)] sm:text-sm">
                    <p>{item.a[locale]}</p>
                    {item.link && (
                      <div className="mt-2.5">
                        {item.link.external ? (
                          <a
                            href={item.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center font-medium text-[var(--fg)] underline-offset-4 hover:underline"
                          >
                            {item.link.label[locale]} →
                          </a>
                        ) : (
                          <Link
                            href={item.link.href}
                            className="inline-flex items-center font-medium text-[var(--fg)] underline-offset-4 hover:underline"
                          >
                            {item.link.label[locale]} →
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

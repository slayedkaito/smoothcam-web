"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Archive,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  FlaskConical,
  Heart,
  Megaphone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import {
  APP_INFO,
  ARCHIVE_RELEASES,
  DONATE_URL,
  DOWNLOAD_SHA256,
  DOWNLOAD_URL,
  LUT_STUDIO_URL,
  RELEASE_CHANGELOG_V601,
  RELEASE_DISPLAY_DATE,
  RELEASE_TIMESTAMP,
  TELEGRAM_CHANNEL_URL,
  TELEGRAM_GROUP_URL,
  UNLOCK_QUERY_PARAM,
} from "@/config/release";

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

const TARGET_EPOCH_MS = Date.parse(RELEASE_TIMESTAMP);

function computeCountdown(nowMs: number): CountdownParts {
  const diff = TARGET_EPOCH_MS - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, completed: false };
}

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

let cachedNowMs = 0;

function subscribeClock(callback: () => void) {
  cachedNowMs = Date.now();
  const id = window.setInterval(() => {
    cachedNowMs = Date.now();
    callback();
  }, 1000);
  return () => window.clearInterval(id);
}

function getClockSnapshot(): number | null {
  if (cachedNowMs === 0 && typeof window !== "undefined") {
    cachedNowMs = Date.now();
  }
  return cachedNowMs;
}

function getClockServerSnapshot(): number | null {
  return null;
}

const URL_CHANGE_EVENT = "smoothcam-url-change";

function subscribeUnlockParam(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(URL_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(URL_CHANGE_EVENT, callback);
  };
}

function getUnlockSnapshot(): boolean {
  const params = new URLSearchParams(window.location.search);
  const val = params.get(UNLOCK_QUERY_PARAM);
  return val === "1" || val === "true";
}

function getUnlockServerSnapshot(): boolean {
  return false;
}

export default function ReleaseAndNarrativeSection() {
  const { locale, t } = useLanguage();
  const nowMs = useSyncExternalStore(
    subscribeClock,
    getClockSnapshot,
    getClockServerSnapshot
  );
  const previewUnlocked = useSyncExternalStore(
    subscribeUnlockParam,
    getUnlockSnapshot,
    getUnlockServerSnapshot
  );
  const mounted = nowMs !== null;
  const [placeholderNotice, setPlaceholderNotice] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);

  const countdown = useMemo(
    () => computeCountdown(nowMs ?? TARGET_EPOCH_MS - 1),
    [nowMs]
  );
  const isReleased = mounted && (countdown.completed || previewUnlocked);
  const releaseLabel = RELEASE_DISPLAY_DATE[locale];

  const handleDownloadClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (DOWNLOAD_URL.startsWith("#")) {
      e.preventDefault();
      setPlaceholderNotice(true);
    }
  };

  const exitPreviewMode = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete(UNLOCK_QUERY_PARAM);
    window.history.replaceState({}, "", url.toString());
    window.dispatchEvent(new Event(URL_CHANGE_EVENT));
    setPlaceholderNotice(false);
  };

  return (
    <section
      id="rilis"
      className="cv-auto mx-auto w-full max-w-7xl px-4 pb-20 sm:px-8 sm:pb-28"
    >
      {/* Signature 1px vertical hairline divider leading into Philosophy + Release */}
      <div
        aria-hidden="true"
        className="mx-auto mb-12 h-16 w-px bg-[var(--border-hairline)] sm:mb-16 sm:h-20"
      />

      {/* Editorial Narrative Quote with contrasting serif italic keyword */}
      <Reveal className="mx-auto max-w-4xl text-center">
        <blockquote className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[var(--fg)] sm:text-5xl lg:text-6xl">
          {locale === "id" ? (
            <>
              &ldquo;Bukan sekadar kamera biasa, ini adalah pengalaman{" "}
              <span className="font-serif-editorial font-normal italic">
                sinematik
              </span>{" "}
              di genggaman.&rdquo;
            </>
          ) : (
            <>
              &ldquo;True mobile photography is not just pixels. It&apos;s the
              artistry of{" "}
              <span className="font-serif-editorial font-normal italic">
                cinema
              </span>{" "}
              in your pocket.&rdquo;
            </>
          )}
        </blockquote>
      </Reveal>

      {/* Countdown / Released Download Card (Appears cleanly on Scroll) */}
      <Reveal delayMs={100} className="mx-auto mt-14 max-w-4xl sm:mt-16">
        <div className="border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 transition-colors duration-300 sm:p-10">
          {!mounted ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                  <CalendarClock className="h-4 w-4" />
                  {t.hero.syncing}
                </span>
                <span className="font-mono text-xs text-[var(--fg-muted)]">
                  UTC+7
                </span>
              </div>
              <div className="grid grid-cols-4 gap-3 sm:gap-5">
                {[
                  t.hero.countdownUnits.days,
                  t.hero.countdownUnits.hours,
                  t.hero.countdownUnits.minutes,
                  t.hero.countdownUnits.seconds,
                ].map((unit) => (
                  <div
                    key={unit}
                    className="border border-[var(--border-hairline)] px-2 py-5 text-center"
                  >
                    <div className="font-display text-3xl font-bold text-[var(--fg)] sm:text-5xl">
                      --
                    </div>
                    <div className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                      {unit}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : isReleased ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-3.5 py-1 text-xs font-medium uppercase tracking-[0.12em] text-[var(--bg)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{t.hero.releasedBadge}</span>
                </span>

                {previewUnlocked && !countdown.completed && (
                  <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] px-3 py-1 font-mono text-[11px] text-[var(--fg-muted)]">
                    <FlaskConical className="h-3.5 w-3.5" />
                    <span>{t.hero.previewBadge}</span>
                    <button
                      type="button"
                      onClick={exitPreviewMode}
                      className="ml-1 font-semibold text-[var(--fg)] underline"
                    >
                      {t.hero.resetPreview}
                    </button>
                  </div>
                )}
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-3xl">
                  {t.hero.releasedHeadline}
                </h2>
                <p className="mt-2 text-sm text-[var(--fg-secondary)] sm:text-base">
                  {t.hero.releasedDesc}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={DOWNLOAD_URL}
                  target={DOWNLOAD_URL.startsWith("http") ? "_blank" : undefined}
                  rel={
                    DOWNLOAD_URL.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  onClick={handleDownloadClick}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--fg)] px-7 py-3.5 text-sm font-medium uppercase tracking-[0.08em] text-[var(--bg)] transition-transform duration-300 hover:scale-[1.03]"
                >
                  <Download className="h-4 w-4" />
                  <span>{t.hero.downloadCta}</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg-muted)]">
                  <ShieldCheck className="h-4 w-4 text-[var(--fg)]" />
                  {t.hero.trustLine}
                </span>
              </div>

              {/* Archive APK Dropdown for older versions */}
              <div className="pt-1">
                <button
                  type="button"
                  aria-expanded={archiveOpen}
                  onClick={() => setArchiveOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg)] px-4 py-2 text-xs font-medium uppercase tracking-[0.06em] text-[var(--fg-secondary)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                >
                  <Archive className="h-3.5 w-3.5" />
                  <span>{t.hero.archiveToggle}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      archiveOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {archiveOpen && (
                  <div className="mt-3 border border-[var(--border-hairline)] bg-[var(--bg)] p-3 sm:p-4">
                    <p className="mb-3 text-[11px] text-[var(--fg-muted)]">
                      {t.hero.archiveHint}
                    </p>
                    <ul className="divide-y divide-[var(--border-hairline)]">
                      {ARCHIVE_RELEASES.map((item) => (
                        <li
                          key={item.label}
                          className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[var(--fg)]">
                              {item.label}
                            </div>
                            <div className="text-[11px] text-[var(--fg-muted)]">
                              {item.note[locale]}
                            </div>
                          </div>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--fg)] transition-colors duration-200 hover:bg-[var(--fg)] hover:text-[var(--bg)]"
                          >
                            <Download className="h-3 w-3" />
                            <span>APK</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Developer Donation Box (Saweria) */}
              <div className="flex flex-col justify-between gap-4 border border-[var(--border-hairline)] bg-[var(--bg)] p-4 sm:flex-row sm:items-center sm:p-5">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--fg)]">
                    <Heart className="h-3.5 w-3.5 text-rose-500" />
                    <span>{t.hero.donateTitle}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--fg-secondary)]">
                    {t.hero.donateDesc}
                  </p>
                </div>
                <a
                  href={DONATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--fg)] transition-colors duration-200 hover:bg-[var(--fg)] hover:text-[var(--bg)]"
                >
                  <Heart className="h-3.5 w-3.5" />
                  <span>{t.hero.donateCta}</span>
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              </div>

              {placeholderNotice && (
                <div className="border border-[var(--border-hairline)] bg-[var(--bg)] px-4 py-3 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {t.hero.placeholderHintPrefix}{" "}
                  <code className="font-mono font-semibold text-[var(--fg)]">
                    {DOWNLOAD_URL}
                  </code>
                  . {t.hero.placeholderHintMiddle}{" "}
                  <code className="font-mono font-semibold text-[var(--fg)]">
                    DOWNLOAD_URL
                  </code>{" "}
                  {t.hero.placeholderHintIn}{" "}
                  <code className="font-mono font-semibold text-[var(--fg)]">
                    src/config/release.ts
                  </code>{" "}
                  {t.hero.placeholderHintSuffix}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[var(--fg)]">
                  <CalendarClock className="h-4 w-4" />
                  <span>{t.hero.countdownTitle}</span>
                </div>
                <span className="font-mono text-xs text-[var(--fg-muted)]">
                  {releaseLabel}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2.5 sm:gap-5">
                {[
                  {
                    label: t.hero.countdownUnits.days,
                    value: countdown.days,
                  },
                  {
                    label: t.hero.countdownUnits.hours,
                    value: countdown.hours,
                  },
                  {
                    label: t.hero.countdownUnits.minutes,
                    value: countdown.minutes,
                  },
                  {
                    label: t.hero.countdownUnits.seconds,
                    value: countdown.seconds,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="border border-[var(--border-hairline)] bg-[var(--bg)] px-2 py-4 text-center transition-colors duration-200 hover:border-[var(--border-strong)] sm:py-6"
                  >
                    <div className="font-display text-3xl font-bold tabular-nums tracking-[-0.04em] text-[var(--fg)] sm:text-5xl lg:text-6xl">
                      {pad2(item.value)}
                    </div>
                    <div className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--fg-muted)] sm:text-xs">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--fg-secondary)]">
                <span>{t.hero.countdownFoot}</span>
                <a
                  href="#mode-kamera"
                  className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.1em] text-[var(--fg)] transition-colors hover:text-[var(--fg-muted)]"
                >
                  <span>{t.hero.peekModes}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* Clean Editorial Distribution Notice */}
          <div className="mt-6 flex flex-col justify-between gap-2.5 border-l-2 border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-xs leading-relaxed sm:flex-row sm:items-center sm:gap-4">
            <div className="space-y-0.5">
              <div className="font-semibold text-[var(--fg)]">
                {t.hero.officialWarningTitle}
              </div>
              <p className="text-[var(--fg-secondary)]">
                {t.hero.officialWarningBody}
              </p>
            </div>
            <Link
              href="/klarifikasi"
              className="inline-flex shrink-0 items-center gap-1 font-medium text-[var(--fg)] underline-offset-4 hover:underline"
            >
              <span>{locale === "id" ? "Klarifikasi" : "Statement"}</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {/* Telegram Community & Channel Links */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--fg-muted)]">
              Telegram
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={TELEGRAM_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium uppercase tracking-[0.06em] text-[var(--fg)] transition-colors duration-200 hover:bg-[var(--fg)] hover:text-[var(--bg)]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{t.hero.telegramGroupCta}</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={TELEGRAM_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium uppercase tracking-[0.06em] text-[var(--fg-secondary)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              >
                <Megaphone className="h-3.5 w-3.5" />
                <span>{t.hero.telegramChannelCta}</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* v6.0.1 (V6.0 Next) Release Changelog */}
          <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--fg)]">
                {locale === "id"
                  ? "Changelog Rilis v6.0.1 (V6.0 Next)"
                  : "Release v6.0.1 (V6.0 Next) Changelog"}
              </span>
              <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                ARM64 + ARMv7 (32-bit) • {APP_INFO.apkSize}
              </span>
            </div>
            <ul className="grid gap-2 text-xs leading-relaxed text-[var(--fg-secondary)]">
              {RELEASE_CHANGELOG_V601.map((entry) => {
                const isKnownBug = entry.toLowerCase().startsWith("known bug");
                return (
                  <li key={entry} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                        isKnownBug ? "bg-[var(--fg-muted)]" : "bg-[var(--fg)]"
                      }`}
                    />
                    <span className={isKnownBug ? "text-[var(--fg-muted)]" : ""}>
                      {entry}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--fg-muted)]">
              <span className="break-all font-mono">
                SHA-256: <span className="select-all">{DOWNLOAD_SHA256}</span>
              </span>
              <Link
                href="/download"
                className="shrink-0 font-medium text-[var(--fg-secondary)] underline-offset-4 hover:text-[var(--fg)] hover:underline"
              >
                {locale === "id" ? "Panduan instalasi →" : "Install guide →"}
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Companion Web App Card (LUT Studio) */}
      <Reveal delayMs={120} className="mx-auto mt-5 max-w-4xl">
        <a
          href={LUT_STUDIO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between gap-4 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-6 py-5 transition-colors duration-200 hover:border-[var(--border-strong)] sm:flex-row sm:items-center sm:px-8"
        >
          <div className="space-y-1">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--fg-muted)]">
              {locale === "id" ? "Web App Lain dari Kami" : "Another Web App by Us"}
            </div>
            <div className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--fg)]">
              LUT Studio
            </div>
            <p className="text-xs leading-relaxed text-[var(--fg-secondary)]">
              {locale === "id"
                ? "Buat, atur, dan ekspor LUT warna langsung dari browser untuk hasil foto dan video SmoothCam."
                : "Create, tweak, and export color LUTs directly in your browser for SmoothCam photos and videos."}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--fg)] transition-colors duration-200 group-hover:bg-[var(--fg)] group-hover:text-[var(--bg)]">
            <span>{locale === "id" ? "Buka LUT Studio" : "Open LUT Studio"}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </a>
      </Reveal>

      {/* 3-Column Philosophy / App Summary Grid (32px gaps, bold H3 + light body) */}
      <Reveal
        delayMs={150}
        className="mx-auto mt-16 max-w-6xl border-t border-[var(--border-hairline)] pt-12 sm:mt-20 sm:pt-14"
      >
        <div id="ringkasan" className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-[-0.02em] text-[var(--fg)]">
              {APP_INFO.fullName}
            </h3>
            <p className="mt-2.5 text-sm font-light leading-relaxed text-[var(--fg-secondary)]">
              {t.summary.subtitle}
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-[-0.02em] text-[var(--fg)]">
              {APP_INFO.platform[locale]}
            </h3>
            <p className="mt-2.5 text-sm font-light leading-relaxed text-[var(--fg-secondary)]">
              {locale === "id"
                ? "Kompatibel luas mulai Android 8.0 Oreo hingga Android 17 terbaru dengan penyesuaian performa otomatis."
                : "Broad compatibility from Android 8.0 Oreo up to the latest Android 17 with automatic hardware tuning."}
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-[-0.02em] text-[var(--fg)]">
              {APP_INFO.apkSize} • 8 {locale === "id" ? "Mode Kamera" : "Modes"}
            </h3>
            <p className="mt-2.5 text-sm font-light leading-relaxed text-[var(--fg-secondary)]">
              {locale === "id"
                ? "Paket ringan siap pasang dengan perekaman video super stabil, bokeh sinematik real-time, dan kontrol Pro."
                : "Lightweight install featuring ultra-steady video, real-time cinematic bokeh, and full Pro manual controls."}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Monitor,
  PlusSquare,
  Share,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const PWA_URL = "https://biratbazaar.expo.app/";
const APK_URL =
  process.env.NEXT_PUBLIC_ANDROID_APK_URL ||
  "https://himalayancrm.sgp1.cdn.digitaloceanspaces.com/biratbazaar.apk";

type PlatformTarget =
  | "ios-safari"
  | "ios-chrome"
  | "android-chrome"
  | "other";

interface DetectedEnvironment {
  target: PlatformTarget;
  label: string;
}

function detectEnvironment(
  ua: string,
  maxTouchPoints: number
): DetectedEnvironment {
  const isIOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (/Macintosh/i.test(ua) && maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);

  if (isIOS) {
    const isNonSafari =
      /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|FBAN|FBAV|Instagram|WhatsApp|Line/i.test(
        ua
      );

    if (isNonSafari) {
      const label = /CriOS/i.test(ua)
        ? "iPhone · Chrome"
        : "iPhone · In-app / Other Browser";
      return { target: "ios-chrome", label };
    }
    return { target: "ios-safari", label: "iPhone · Safari" };
  }

  if (isAndroid) {
    const isChrome =
      /Chrome/i.test(ua) && !/EdgA|OPR|SamsungBrowser/i.test(ua);
    return {
      target: "android-chrome",
      label: isChrome ? "Android · Chrome" : "Android · Browser",
    };
  }

  return { target: "other", label: "Desktop / Other" };
}

const VIEW_OPTIONS: { id: PlatformTarget; label: string }[] = [
  { id: "other", label: "All" },
  { id: "android-chrome", label: "Android" },
  { id: "ios-safari", label: "iPhone (Safari)" },
  { id: "ios-chrome", label: "iPhone (Chrome)" },
];

export function SmartDownload() {
  const [detected, setDetected] = useState<DetectedEnvironment | null>(null);
  const [activeView, setActiveView] = useState<PlatformTarget>("other");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const env = detectEnvironment(
      navigator.userAgent || "",
      navigator.maxTouchPoints || 0
    );
    setDetected(env);
    setActiveView(env.target);
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(PWA_URL);
      setCopied(true);
      toast.success("Link copied");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Could not copy link");
    }
  };

  return (
    <div className="space-y-6">
      {/* Compact Device Bar + Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
        <div className="flex items-center gap-2.5 text-sm">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-50 text-[#164394]">
            {activeView === "other" ? (
              <Monitor className="h-4 w-4" />
            ) : (
              <Smartphone className="h-4 w-4" />
            )}
          </span>
          <span className="text-gray-500">Device:</span>
          <span className="font-medium text-gray-900">
            {detected ? detected.label : "Detecting..."}
          </span>
        </div>

        <div
          className="inline-flex rounded-lg bg-gray-100 p-1 self-start sm:self-auto"
          role="tablist"
          aria-label="Platform options"
        >
          {VIEW_OPTIONS.map((option) => {
            const isSelected = activeView === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveView(option.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                  isSelected
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards */}
      {activeView === "ios-safari" && (
        <div className="mx-auto max-w-xl">
          <IosSafariCard copied={copied} onCopy={handleCopyLink} />
        </div>
      )}

      {activeView === "ios-chrome" && (
        <div className="mx-auto max-w-xl">
          <IosChromeCard copied={copied} onCopy={handleCopyLink} />
        </div>
      )}

      {activeView === "android-chrome" && (
        <div className="mx-auto max-w-xl">
          <AndroidCard />
        </div>
      )}

      {activeView === "other" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <AndroidCard />
          <IosSafariCard copied={copied} onCopy={handleCopyLink} />
        </div>
      )}
    </div>
  );
}

function StepItem({
  number,
  children,
}: {
  number: number;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-700">
        {number}
      </span>
      <span className="text-sm text-gray-600 leading-relaxed">{children}</span>
    </li>
  );
}

function QrCodeBlock({
  src,
  alt,
  title,
  description,
}: {
  src: string;
  alt: string;
  title: string;
  description: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 rounded-xl border border-gray-100 bg-gray-50/70 p-4">
      <div className="shrink-0 rounded-xl border border-gray-200 bg-white p-2.5 shadow-xs">
        <img
          src={src}
          alt={alt}
          width={176}
          height={176}
          className="h-44 w-44 object-contain"
        />
      </div>
      <div className="space-y-1 text-center sm:text-left">
        <p className="text-sm font-semibold text-gray-900">{title}</p>
        <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function AndroidCard() {
  return (
    <section className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 space-y-6">
      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          Android · APK
        </p>
        <h2 className="text-xl font-bold text-gray-900">
          Download for Android
        </h2>
        <p className="text-sm text-gray-500">
          Install the official APK directly, or use the instant web app.
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <Button
          asChild
          className="bg-[#164394] hover:bg-[#103373] text-white gap-2 flex-1 min-w-[170px]"
        >
          <a href={APK_URL} download="BiratBazar.apk">
            <Download className="h-4 w-4" />
            Download APK
          </a>
        </Button>
        <Button asChild variant="outline" className="gap-2">
          <a href={PWA_URL} target="_blank" rel="noopener noreferrer">
            <Globe className="h-4 w-4" />
            Web App
          </a>
        </Button>
      </div>

      <QrCodeBlock
        src="/apkqr.png"
        alt="QR code to download BiratBazar Android APK"
        title="Scan to Download APK"
        description={
          <>
            Point your Android phone camera at this QR code to download{" "}
            <span className="font-medium text-gray-700">BiratBazar.apk</span>{" "}
            directly.
          </>
        }
      />

      <div className="space-y-3 pt-4 border-t border-gray-100">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Quick Install Steps
        </h3>
        <ol className="space-y-2.5">
          <StepItem number={1}>
            Tap <strong className="text-gray-900">Download APK</strong> above.
          </StepItem>
          <StepItem number={2}>
            Open <strong className="text-gray-900">BiratBazar.apk</strong> from
            your Downloads.
          </StepItem>
          <StepItem number={3}>
            Allow unknown apps if asked, then tap{" "}
            <strong className="text-gray-900">Install</strong>.
          </StepItem>
        </ol>
      </div>
    </section>
  );
}

function IosSafariCard({
  copied,
  onCopy,
}: {
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <section className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 space-y-6">
      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#164394]">
          iPhone · Web App (App Store Coming Soon)
        </p>
        <h2 className="text-xl font-bold text-gray-900">
          Download for iPhone
        </h2>
        <p className="text-sm text-gray-500">
          App Store release is coming soon. Use our Web App in Safari for now.
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <Button
          asChild
          className="bg-[#164394] hover:bg-[#103373] text-white gap-2 flex-1 min-w-[170px]"
        >
          <a href={PWA_URL} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4" />
            Open Web App
          </a>
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCopy}
          className="gap-2"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-green-600" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy Link
            </>
          )}
        </Button>
      </div>

      <QrCodeBlock
        src="/iosqr.png"
        alt="QR code to open BiratBazar Web App on iPhone"
        title="Scan to Open Web App"
        description={
          <>
            Point your iPhone camera at this QR code to open{" "}
            <span className="font-medium text-gray-700">
              biratbazaar.expo.app
            </span>{" "}
            in Safari.
          </>
        }
      />

      <div className="space-y-3 pt-4 border-t border-gray-100">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Add to Home Screen (Safari)
        </h3>
        <ol className="space-y-2.5">
          <StepItem number={1}>
            Tap <strong className="text-gray-900">Open Web App</strong> to load{" "}
            <span className="font-medium text-gray-800">
              biratbazaar.expo.app
            </span>
            .
          </StepItem>
          <StepItem number={2}>
            Tap <strong className="text-gray-900">Share</strong>{" "}
            <Share className="inline h-3.5 w-3.5 text-[#164394] -mt-0.5" /> at
            the bottom of Safari.
          </StepItem>
          <StepItem number={3}>
            Tap <strong className="text-gray-900">Add to Home Screen</strong>{" "}
            <PlusSquare className="inline h-3.5 w-3.5 text-[#164394] -mt-0.5" />{" "}
            and then <strong className="text-gray-900">Add</strong>.
          </StepItem>
        </ol>
      </div>
    </section>
  );
}

function IosChromeCard({
  copied,
  onCopy,
}: {
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <section className="flex flex-col rounded-2xl border border-amber-200 bg-white p-6 sm:p-7 space-y-6">
      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
          iPhone · Open in Safari (App Store Coming Soon)
        </p>
        <h2 className="text-xl font-bold text-gray-900">
          Switch to Safari to Install
        </h2>
        <p className="text-sm text-gray-500">
          App Store release is coming soon. To install the Web App on iPhone,
          open it in Safari.
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <Button
          type="button"
          onClick={onCopy}
          className="bg-[#164394] hover:bg-[#103373] text-white gap-2 flex-1 min-w-[170px]"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              Link Copied — Open Safari
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy Web App Link
            </>
          )}
        </Button>
        <Button asChild variant="outline" className="gap-2">
          <a href={PWA_URL} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4" />
            Open Link
          </a>
        </Button>
      </div>

      <QrCodeBlock
        src="/iosqr.png"
        alt="QR code to open BiratBazar Web App in Safari on iPhone"
        title="Scan to Open in Safari"
        description={
          <>
            Point your iPhone camera at this QR code to open{" "}
            <span className="font-medium text-gray-700">
              biratbazaar.expo.app
            </span>{" "}
            directly in Safari.
          </>
        }
      />

      <div className="space-y-3 pt-4 border-t border-gray-100">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Quick Steps
        </h3>
        <ol className="space-y-2.5">
          <StepItem number={1}>
            Tap <strong className="text-gray-900">Copy Web App Link</strong>{" "}
            above.
          </StepItem>
          <StepItem number={2}>
            Open <strong className="text-gray-900">Safari</strong> and paste{" "}
            <span className="font-medium text-gray-800">
              biratbazaar.expo.app
            </span>
            .
          </StepItem>
          <StepItem number={3}>
            Tap <strong className="text-gray-900">Share</strong>{" "}
            <Share className="inline h-3.5 w-3.5 text-[#164394] -mt-0.5" /> →{" "}
            <strong className="text-gray-900">Add to Home Screen</strong>{" "}
            <PlusSquare className="inline h-3.5 w-3.5 text-[#164394] -mt-0.5" />
            .
          </StepItem>
        </ol>
      </div>
    </section>
  );
}

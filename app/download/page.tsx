import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ChevronLeft } from "lucide-react";
import { SmartDownload } from "@/components/download/smart-download";

export const metadata: Metadata = {
  title: "Download App | BiratBazar",
  description:
    "Download the BiratBazar app for Android (APK) or install the web app on iPhone.",
  alternates: {
    canonical: "/download",
  },
};

export default function DownloadPage() {
  return (
    <main className="min-h-screen bg-gray-50/70">
      {/* Top Bar */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 sm:px-6 py-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to BiratBazar
          </Link>
          <Link href="/" className="flex items-center">
            <img
              src="/b2blogo.png"
              alt="BiratBazar"
              className="h-7 w-auto object-contain"
            />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-12 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Download BiratBazar
          </h1>
          <p className="text-sm sm:text-base text-gray-500">
            Get BiratBazar on your phone—automatically matched to your device.
          </p>
        </div>

        <SmartDownload />
      </section>
    </main>
  );
}

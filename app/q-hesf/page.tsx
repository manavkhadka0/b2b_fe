import { Metadata } from "next";
import { ResponsiveContainer } from "@/components/sections/common/responsive-container";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  FileCheck2,
  HardHat,
  Leaf,
  ShieldAlert,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Q-HESF | BiratBazar",
  description:
    "Access the Q-HESF platform for Quality, Health, Environment, Safety, and compliance management.",
};

const EXTERNAL_URL = "https://qhsef.cimbusinessclinic.com/";

const PILLARS = [
  {
    icon: Award,
    title: "Quality Assurance",
    description:
      "Standardize operational workflows, track quality benchmarks, and support continuous improvement.",
  },
  {
    icon: HardHat,
    title: "Health & Safety",
    description:
      "Identify workplace hazards, log safety observations, and maintain protective protocols for teams.",
  },
  {
    icon: Leaf,
    title: "Environmental Care",
    description:
      "Monitor resource efficiency, waste handling, and sustainable environmental practices.",
  },
  {
    icon: FileCheck2,
    title: "Compliance & Audits",
    description:
      "Keep checklists, inspection records, and regulatory documentation organized and audit-ready.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Launch the Q-HESF Platform",
    description:
      "Open the Q-HESF portal to access compliance checklists and assessment modules.",
  },
  {
    step: "02",
    title: "Evaluate Standards & Risks",
    description:
      "Review quality, health, safety, and environmental criteria relevant to your operations.",
  },
  {
    step: "03",
    title: "Track & Improve Compliance",
    description:
      "Document findings, close gaps, and maintain safer, higher-quality workplace standards.",
  },
];

export default function QHesfPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-50 border-b border-slate-200/80">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,1) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-emerald-100/40 blur-3xl" />

        <ResponsiveContainer className="relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 shadow-sm mb-5">
              <ShieldAlert className="h-4 w-4 text-blue-700" />
              <span className="text-xs sm:text-sm font-medium text-slate-700">
                Quality, Health, Environment & Safety
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
              <span className="text-blue-800">Q-HESF</span> Management Portal
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              A unified framework to help enterprises manage Quality, Health,
              Environment, Safety, and regulatory compliance with clarity and
              accountability.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={EXTERNAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-800 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                <span>Open Q-HESF Portal</span>
                <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <span className="text-xs sm:text-sm text-slate-500">
                Opens the Q-HESF application in a new tab
              </span>
            </div>
          </div>
        </ResponsiveContainer>
      </section>

      {/* Core Pillars */}
      <ResponsiveContainer className="py-12 sm:py-16 space-y-14">
        <section aria-labelledby="qhesf-pillars-heading">
          <div className="max-w-2xl mb-8">
            <h2
              id="qhesf-pillars-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900"
            >
              Core Q-HESF Pillars
            </h2>
            <p className="mt-2 text-slate-600">
              Essential focus areas to keep your workplace safe, compliant, and
              operationally sound.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-blue-200"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-800">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section
          aria-labelledby="qhesf-workflow-heading"
          className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10"
        >
          <div className="max-w-2xl mb-8">
            <h2
              id="qhesf-workflow-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900"
            >
              Getting Started
            </h2>
            <p className="mt-2 text-slate-600">
              Simple steps to begin using Q-HESF for your organization.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <article
                key={item.step}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <span className="inline-block text-xs font-bold tracking-wider text-blue-800 bg-blue-50 px-2.5 py-1 rounded-md">
                  STEP {item.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-blue-800">
              <CheckCircle2 className="h-4 w-4" />
              <span>Ready to get started?</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Access the Q-HESF Application
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Navigate directly to the Q-HESF portal to review standards,
              complete assessments, and manage compliance.
            </p>
          </div>

          <a
            href={EXTERNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-800 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            <span>Go to Q-HESF Portal</span>
            <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </a>
        </section>
      </ResponsiveContainer>
    </main>
  );
}

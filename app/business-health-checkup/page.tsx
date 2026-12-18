import { Metadata } from "next";
import { ResponsiveContainer } from "@/components/sections/common/responsive-container";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Business Health Check-up | BiratBazar",
  description:
    "Evaluate your enterprise's financial, operational, market, and compliance readiness with the CIM Business Health Check-up tool.",
};

const EXTERNAL_URL = "https://cim-v0-1.vercel.app/";

const ASSESSMENT_AREAS = [
  {
    icon: BarChart3,
    title: "Financial & Cash Flow Health",
    description:
      "Review liquidity, revenue stability, cost structure, and access to finance readiness.",
  },
  {
    icon: Activity,
    title: "Operations & Productivity",
    description:
      "Assess workflow efficiency, supply chain reliability, and resource utilization.",
  },
  {
    icon: TrendingUp,
    title: "Market & Growth Readiness",
    description:
      "Evaluate customer reach, digital adoption, competitiveness, and expansion potential.",
  },
  {
    icon: ShieldCheck,
    title: "Governance & Compliance",
    description:
      "Check statutory compliance, recordkeeping, and organizational risk management.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Open the Assessment Portal",
    description:
      "Launch the Business Health Check-up application to begin your guided diagnostic.",
  },
  {
    step: "02",
    title: "Complete Key Indicators",
    description:
      "Answer structured questions tailored to your business operations and performance.",
  },
  {
    step: "03",
    title: "Get Actionable Insights",
    description:
      "Identify strengths, spot operational gaps, and prioritize next steps for growth.",
  },
];

export default function BusinessHealthCheckupPage() {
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
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-indigo-100/40 blur-3xl" />

        <ResponsiveContainer className="relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 shadow-sm mb-5">
              <ClipboardCheck className="h-4 w-4 text-blue-700" />
              <span className="text-xs sm:text-sm font-medium text-slate-700">
                Enterprise Diagnostic Tool
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
              Business Health{" "}
              <span className="text-blue-800">Check-up</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Get a clear snapshot of your business performance across finance,
              operations, market readiness, and governance—and discover practical
              ways to strengthen your enterprise.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={EXTERNAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-800 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                <span>Start Health Check-up</span>
                <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <span className="text-xs sm:text-sm text-slate-500">
                Opens the CIM Business Health Check-up portal in a new tab
              </span>
            </div>
          </div>
        </ResponsiveContainer>
      </section>

      {/* Assessment Areas */}
      <ResponsiveContainer className="py-12 sm:py-16 space-y-14">
        <section aria-labelledby="assessment-areas-heading">
          <div className="max-w-2xl mb-8">
            <h2
              id="assessment-areas-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900"
            >
              What the Check-up Covers
            </h2>
            <p className="mt-2 text-slate-600">
              A structured evaluation across four core pillars of business
              sustainability and growth.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ASSESSMENT_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <article
                  key={area.title}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-blue-200"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-800">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {area.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section
          aria-labelledby="how-it-works-heading"
          className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10"
        >
          <div className="max-w-2xl mb-8">
            <h2
              id="how-it-works-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900"
            >
              How It Works
            </h2>
            <p className="mt-2 text-slate-600">
              Complete your assessment in three straightforward steps.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((item) => (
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
              <span>Ready to assess your business?</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Launch the Business Health Check-up Portal
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Proceed to the interactive diagnostic tool to evaluate your
              enterprise and view your results.
            </p>
          </div>

          <a
            href={EXTERNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-800 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            <span>Go to Business Health Check-up</span>
            <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </a>
        </section>
      </ResponsiveContainer>
    </main>
  );
}


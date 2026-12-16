import Link from "next/link";
import { ResponsiveContainer } from "../../common/responsive-container";
import HeroSection from "../hero-section";
import ObjectivesSection from "../objectives-section";
import PlatformFeatures from "../platform-features";
import WishOfferDescription from "../wish-offer-description";
import HowItWorks from "../how-it-works";
import WishOfferSection from "../wish-offer-section";
import StatsSection from "../stats-section";

export default function LandingView() {
  return (
    <>
      <WishOfferSection />
      <HeroSection />
      <StatsSection />
      <ObjectivesSection />
      <PlatformFeatures />
      {/* <WishOfferDescription />  */}
      <HowItWorks />
      <section className="pb-16 md:pb-24">
        <ResponsiveContainer>
          <Link
            href="/download"
            aria-label="Download BiratBazaar Mobile App"
            className="block overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164394] focus-visible:ring-offset-2"
          >
            <img
              src="/b2bappbanner.png"
              alt="BiratBazaar — Nepal's First B2B Marketplace. Download the mobile app."
              width={1024}
              height={500}
              className="w-full h-auto object-cover"
            />
          </Link>
        </ResponsiveContainer>
      </section>
    </>
  );
}

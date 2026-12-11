import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Birat Bazaar",
  description:
    "Learn how Birat Bazaar collects, uses, stores, and protects your personal and business information.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const sections = [
  { id: "introduction", title: "1. Introduction" },
  { id: "information", title: "2. Information We Collect" },
  { id: "usage", title: "3. How We Use Your Information" },
  { id: "sharing", title: "4. How We Share Your Information" },
  { id: "cookies", title: "5. Cookies and Tracking Technologies" },
  { id: "security", title: "6. Data Security" },
  { id: "retention", title: "7. Data Retention" },
  { id: "rights", title: "8. Your Privacy Rights" },
  { id: "third-party", title: "9. Third-Party Websites and Services" },
  { id: "children", title: "10. Children's Privacy" },
  { id: "transfers", title: "11. International Data Transfers" },
  { id: "changes", title: "12. Changes to This Privacy Policy" },
  { id: "contact", title: "13. Contact Us" },
];

const headingClass =
  "text-xl font-semibold tracking-tight text-gray-900 mt-10 mb-4";

const paragraphClass = "text-gray-600 leading-7 mb-4";

const listClass = "list-disc pl-6 space-y-2 text-gray-600 leading-7 mb-5";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Page Header */}
      <section className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
          <div className="max-w-3xl">
            <Link
              href="/"
              className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
              Home
            </Link>

            <div className="mt-8">
              <span className="text-sm font-semibold uppercase tracking-widest text-primary">
                Legal Information
              </span>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 tracking-tight">
                Privacy Policy
              </h1>

              <p className="mt-5 text-gray-600 text-base md:text-lg leading-8">
                Your privacy matters to us. Learn how Birat Bazaar collects,
                uses, and protects your personal and business information.
              </p>

              <p className="mt-6 text-sm text-gray-500">
                Effective Date: December 11, 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-12 lg:gap-20">
          {/* Table of Contents */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-gray-100 rounded-xl p-5 bg-gray-50/70">
              <h2 className="font-semibold text-gray-900 mb-4">On this page</h2>

              <nav aria-label="Privacy policy sections">
                <ul className="space-y-3">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-sm text-gray-500 hover:text-primary transition-colors leading-6"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <article className="max-w-3xl">
            <section id="introduction" className="scroll-mt-24">
              <h2 className={headingClass}>1. Introduction</h2>
              <p className={paragraphClass}>
                Welcome to <strong>Birat Bazaar</strong>, a digital B2B
                marketplace and business networking platform powered by the
                <strong> Chamber of Industries Morang (CIM)</strong>.
              </p>
              <p className={paragraphClass}>
                Birat Bazaar provides a digital ecosystem that helps businesses,
                entrepreneurs, industrialists, investors, job seekers, and
                organizations connect, collaborate, and grow.
              </p>
              <p className={paragraphClass}>
                This Privacy Policy explains how we collect, use, store,
                disclose, and protect your information when you visit or use our
                website and services.
              </p>
              <p className={paragraphClass}>
                By accessing or using Birat Bazaar, you acknowledge that you
                have read and understood this Privacy Policy.
              </p>
            </section>

            <section id="information" className="scroll-mt-24">
              <h2 className={headingClass}>2. Information We Collect</h2>
              <p className={paragraphClass}>
                We may collect the following categories of information when you
                use our platform.
              </p>

              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                2.1 Personal Information
              </h3>
              <ul className={listClass}>
                <li>Full name.</li>
                <li>Email address and phone number.</li>
                <li>Address, district, city, and location.</li>
                <li>Profile pictures and uploaded photographs.</li>
                <li>Account login credentials.</li>
                <li>Information voluntarily provided through forms.</li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                2.2 Business Information
              </h3>
              <ul className={listClass}>
                <li>Business or organization name.</li>
                <li>Business registration details.</li>
                <li>Industry and business category.</li>
                <li>Business address and operating location.</li>
                <li>Products and services offered.</li>
                <li>Company representatives and contact information.</li>
                <li>Business wishes, offers, and partnership requirements.</li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                2.3 Job-Related Information
              </h3>
              <ul className={listClass}>
                <li>Job seeker profiles and resumes.</li>
                <li>Educational qualifications and professional experience.</li>
                <li>Skills and employment preferences.</li>
                <li>Job applications and recruitment details.</li>
                <li>Employer and company information.</li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                2.4 Event and Booking Information
              </h3>
              <ul className={listClass}>
                <li>Participant and applicant information.</li>
                <li>Organization and booking details.</li>
                <li>Preferred dates and schedules.</li>
                <li>Contact information.</li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                2.5 Technical and Usage Information
              </h3>
              <ul className={listClass}>
                <li>IP address and browser information.</li>
                <li>Device and operating system information.</li>
                <li>Pages visited and browsing activity.</li>
                <li>Access dates and timestamps.</li>
                <li>Referring website addresses.</li>
                <li>Cookies and similar tracking technologies.</li>
              </ul>
            </section>

            <section id="usage" className="scroll-mt-24">
              <h2 className={headingClass}>3. How We Use Your Information</h2>
              <p className={paragraphClass}>
                We may use collected information for the following purposes:
              </p>
              <ul className={listClass}>
                <li>Create, manage, and maintain user accounts.</li>
                <li>Establish and maintain business profiles.</li>
                <li>
                  Connect businesses with relevant partners and opportunities.
                </li>
                <li>Facilitate matching between business wishes and offers.</li>
                <li>
                  Provide employment and recruitment services through Jobbriz.
                </li>
                <li>Manage B2B events, registrations, and bookings.</li>
                <li>Facilitate Display Zone and Co-working Space services.</li>
                <li>Respond to inquiries and support requests.</li>
                <li>Send newsletters and platform updates where permitted.</li>
                <li>Improve website functionality and performance.</li>
                <li>
                  Detect and prevent fraudulent or unauthorized activities.
                </li>
                <li>Comply with applicable legal obligations.</li>
              </ul>
            </section>

            <section id="sharing" className="scroll-mt-24">
              <h2 className={headingClass}>4. How We Share Your Information</h2>
              <p className={paragraphClass}>
                We do not sell your personal information to third parties.
                However, we may share relevant information in the following
                circumstances:
              </p>

              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                4.1 With Other Platform Users
              </h3>
              <p className={paragraphClass}>
                Information included in public business profiles, wishes,
                offers, job postings, and other published content may be visible
                to other platform users or website visitors.
              </p>

              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                4.2 With Service Providers
              </h3>
              <p className={paragraphClass}>
                We may share relevant information with trusted service providers
                who assist with website hosting, maintenance, technical
                infrastructure, email services, security, and platform support.
              </p>

              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                4.3 With Authorized Organizations
              </h3>
              <p className={paragraphClass}>
                Relevant information may be shared with authorized
                representatives or organizations involved in operating,
                administering, or supporting Birat Bazaar.
              </p>

              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                4.4 Legal Requirements
              </h3>
              <p className={paragraphClass}>
                We may disclose information when required by applicable laws,
                regulations, court orders, or lawful requests from authorized
                government authorities.
              </p>

              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                4.5 Business Transactions
              </h3>
              <p className={paragraphClass}>
                If the platform undergoes organizational restructuring or a
                change in ownership, information may be transferred where
                legally permitted and subject to appropriate privacy
                protections.
              </p>
            </section>

            <section id="cookies" className="scroll-mt-24">
              <h2 className={headingClass}>
                5. Cookies and Tracking Technologies
              </h2>
              <p className={paragraphClass}>
                Birat Bazaar may use cookies and similar technologies to improve
                website functionality and user experience.
              </p>
              <ul className={listClass}>
                <li>Maintain user sessions and login status.</li>
                <li>Remember user preferences.</li>
                <li>Understand website usage.</li>
                <li>Improve website performance.</li>
                <li>Identify technical issues.</li>
              </ul>
              <p className={paragraphClass}>
                You can manage or disable cookies through your browser settings.
                Disabling certain cookies may affect some website functionality.
                Where required, we will seek consent before using non-essential
                cookies.
              </p>
            </section>

            <section id="security" className="scroll-mt-24">
              <h2 className={headingClass}>6. Data Security</h2>
              <p className={paragraphClass}>
                We take reasonable technical and organizational measures to
                protect personal and business information against unauthorized
                access, loss, destruction, alteration, misuse, and disclosure.
              </p>
              <p className={paragraphClass}>
                These measures may include access controls, secure communication
                protocols, and appropriate technical safeguards. However, no
                internet-based platform or electronic storage system can
                guarantee absolute security.
              </p>
            </section>

            <section id="retention" className="scroll-mt-24">
              <h2 className={headingClass}>7. Data Retention</h2>
              <p className={paragraphClass}>
                We retain personal and business information only for as long as
                reasonably necessary to provide our services, maintain active
                accounts, fulfill the purposes described in this policy, resolve
                disputes, and meet applicable legal requirements.
              </p>
              <p className={paragraphClass}>
                When information is no longer required, we will take reasonable
                steps to delete, anonymize, or securely dispose of it, subject
                to applicable legal obligations.
              </p>
            </section>

            <section id="rights" className="scroll-mt-24">
              <h2 className={headingClass}>8. Your Privacy Rights</h2>
              <p className={paragraphClass}>
                Subject to applicable laws, users may have the right to:
              </p>
              <ul className={listClass}>
                <li>Request access to their personal information.</li>
                <li>Request correction of inaccurate information.</li>
                <li>
                  Request deletion of personal information where applicable.
                </li>
                <li>Update account and business profile details.</li>
                <li>Withdraw consent where processing is based on consent.</li>
                <li>Unsubscribe from marketing communications.</li>
                <li>Raise questions or concerns regarding data processing.</li>
              </ul>
              <p className={paragraphClass}>
                To exercise these rights, please contact us using the details
                provided below. We may need to verify your identity before
                processing certain requests.
              </p>
            </section>

            <section id="third-party" className="scroll-mt-24">
              <h2 className={headingClass}>
                9. Third-Party Websites and Services
              </h2>
              <p className={paragraphClass}>
                Our website may contain links to third-party websites,
                platforms, or services. These external websites operate
                independently and may have their own privacy policies and data
                practices.
              </p>
              <p className={paragraphClass}>
                Birat Bazaar is not responsible for the privacy practices,
                content, or security of third-party websites. We encourage users
                to review their privacy policies before sharing personal
                information.
              </p>
            </section>

            <section id="children" className="scroll-mt-24">
              <h2 className={headingClass}>10. Children's Privacy</h2>
              <p className={paragraphClass}>
                Birat Bazaar is primarily intended for businesses,
                professionals, entrepreneurs, employers, and individuals
                participating in business-related activities. Our platform is
                not designed to knowingly collect personal information from
                children.
              </p>
              <p className={paragraphClass}>
                If we become aware that personal information has been collected
                from a child in circumstances where consent is required, we will
                take appropriate steps in accordance with applicable laws.
              </p>
            </section>

            <section id="transfers" className="scroll-mt-24">
              <h2 className={headingClass}>11. International Data Transfers</h2>
              <p className={paragraphClass}>
                Depending on our hosting infrastructure and service providers,
                your information may be processed or stored on servers located
                outside Nepal. Where international data transfers occur, we will
                take reasonable steps to ensure appropriate safeguards are
                applied in accordance with applicable legal requirements.
              </p>
            </section>

            <section id="changes" className="scroll-mt-24">
              <h2 className={headingClass}>
                12. Changes to This Privacy Policy
              </h2>
              <p className={paragraphClass}>
                We reserve the right to update or modify this Privacy Policy
                when necessary to reflect changes in our services, technology,
                operational practices, or applicable laws.
              </p>
              <p className={paragraphClass}>
                Any updates will be published on this page along with the
                revised effective date. We encourage users to review this page
                periodically.
              </p>
            </section>

            <section id="contact" className="scroll-mt-24">
              <h2 className={headingClass}>13. Contact Us</h2>
              <p className={paragraphClass}>
                If you have questions, concerns, requests, or complaints
                regarding this Privacy Policy or the handling of your personal
                information, please contact us:
              </p>

              <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Chamber of Industries Morang (CIM)
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Platform: Birat Bazaar
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="text-gray-800">
                    Sahid Marga, Biratnagar-2, Koshi Province, Nepal
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 mt-1">
                    {[
                      "021-515712",
                      "021-574426",
                      "021-577646",
                      "021-511449",
                    ].map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className="text-primary hover:underline"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a
                    href="mailto:cim.biratnagar@gmail.com"
                    className="text-primary hover:underline"
                  >
                    cim.biratnagar@gmail.com
                  </a>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Website</p>
                  <a
                    href="https://biratbazaar.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    biratbazaar.com
                  </a>
                </div>
              </div>
            </section>

            {/* Footer Note */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                © {new Date().getFullYear()} Birat Bazaar. All Rights Reserved.
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Powered by Chamber of Industries Morang (CIM).
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

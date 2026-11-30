
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  ShieldCheck,
  Lock,
  Database,
  Globe,
  Mail,
  UserCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Dev Center",
  description:
    "Learn how Dev Center collects, uses, stores, and protects your personal information when you visit our website or contact us.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const sections = [
  {
    id: "information-we-collect",
    title: "1. Information We Collect",
    content: (
      <>
        <p>
          We may collect information that you voluntarily provide when you
          interact with our website, contact our team, or inquire about our
          services.
        </p>

        <h3>Personal information</h3>
        <ul>
          <li>Your name and email address.</li>
          <li>Company or organization name, if provided.</li>
          <li>Phone number, if you contact us by phone or WhatsApp.</li>
          <li>Project requirements, service preferences, and budget.</li>
          <li>Any additional information you include in your message.</li>
        </ul>

        <h3>Technical information</h3>
        <p>
          When you visit our website, certain technical information may be
          collected automatically by our hosting provider or other services,
          such as your IP address, browser type, device information, and
          pages visited, depending on the services and configurations we use.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "2. How We Use Your Information",
    content: (
      <>
        <p>We may use the information we collect to:</p>
        <ul>
          <li>Respond to your questions and project inquiries.</li>
          <li>Understand your business and software requirements.</li>
          <li>Prepare project proposals, estimates, and service information.</li>
          <li>Communicate with you about ongoing projects.</li>
          <li>Operate, maintain, and improve our website.</li>
          <li>Protect our website against spam, fraud, and unauthorized access.</li>
          <li>Meet applicable legal and regulatory obligations.</li>
        </ul>
        <p>
          We do not intend to use your contact information for unrelated
          marketing communications without an appropriate basis or consent
          where required.
        </p>
      </>
    ),
  },
  {
    id: "legal-basis",
    title: "3. Legal Basis for Processing",
    content: (
      <p>
        We process personal information where permitted by applicable law,
        including where it is necessary to respond to your request, provide
        services, perform an agreement, comply with legal obligations, or
        where you have provided consent when required.
      </p>
    ),
  },
  {
    id: "sharing-information",
    title: "4. Sharing Your Information",
    content: (
      <>
        <p>
          Dev Center does not sell your personal information. We may share
          information with trusted third-party providers when necessary to
          operate our website and deliver our services.
        </p>
        <p>These providers may include:</p>
        <ul>
          <li>
            <strong>Email services:</strong> For example, Resend, to process
            and deliver contact-form messages.
          </li>
          <li>
            <strong>Hosting and infrastructure providers:</strong> To host,
            maintain, and secure our website and applications.
          </li>
          <li>
            <strong>Communication providers:</strong> When you choose to
            contact us through services such as WhatsApp.
          </li>
          <li>
            <strong>Professional advisers or authorities:</strong> Where
            disclosure is required by law or necessary to protect our legal
            rights.
          </li>
        </ul>
        <p>
          Third-party providers process information according to their own
          privacy policies and applicable agreements.
        </p>
      </>
    ),
  },
  {
    id: "data-security",
    title: "5. Data Security",
    content: (
      <p>
        We take reasonable technical and organizational measures to protect
        personal information against unauthorized access, loss, misuse,
        alteration, or disclosure. However, no internet transmission or
        electronic storage system can be guaranteed to be completely secure.
      </p>
    ),
  },
  {
    id: "data-retention",
    title: "6. Data Retention",
    content: (
      <p>
        We retain personal information only for as long as reasonably
        necessary to respond to inquiries, provide requested services,
        maintain business records, resolve disputes, and meet applicable
        legal obligations. Retention periods may vary depending on the
        nature of the information and its purpose.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "7. Cookies and Similar Technologies",
    content: (
      <p>
        Our website or its service providers may use cookies and similar
        technologies to support website functionality, understand website
        usage, and improve user experience. You can manage cookies through
        your browser settings. If we introduce analytics or advertising
        cookies, we will provide any additional notices or consent controls
        required by applicable law.
      </p>
    ),
  },
  {
    id: "international-transfers",
    title: "8. International Data Transfers",
    content: (
      <p>
        Dev Center serves clients in different countries. Depending on the
        location of our hosting, email, and infrastructure providers, your
        information may be processed or stored outside your country of
        residence. Where applicable, we take steps to ensure such processing
        is handled in accordance with relevant data protection requirements.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "9. Your Privacy Rights",
    content: (
      <>
        <p>
          Depending on your location and applicable privacy laws, you may
          have the right to:
        </p>
        <ul>
          <li>Request access to your personal information.</li>
          <li>Request correction of inaccurate information.</li>
          <li>Request deletion of information where legally permitted.</li>
          <li>Withdraw consent where processing is based on consent.</li>
          <li>Raise a complaint with the relevant data protection authority.</li>
        </ul>
        <p>
          To exercise an applicable right, contact us using the details
          provided below. We may need to verify your identity before
          processing your request.
        </p>
      </>
    ),
  },
  {
    id: "third-party-links",
    title: "10. Third-Party Websites",
    content: (
      <p>
        Our website may contain links to external websites or services.
        We are not responsible for the privacy practices, content, or
        security of those third-party websites. We encourage you to review
        their privacy policies before sharing personal information.
      </p>
    ),
  },
  {
    id: "childrens-privacy",
    title: "11. Children's Privacy",
    content: (
      <p>
        Our website and professional services are intended for businesses
        and general audiences, not specifically for children. We do not
        knowingly collect personal information from children in violation
        of applicable law. If you believe a child has provided us with
        personal information, please contact us so we can review the matter.
      </p>
    ),
  },
  {
    id: "policy-changes",
    title: "12. Changes to This Privacy Policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time to reflect
        changes in our practices, services, or legal requirements. Any
        updated version will be published on this page with a revised
        effective date.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-neutral-200 bg-[#FAFAFA] px-6 py-20 sm:py-28">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary-100/60 blur-[100px]" />

          <div className="relative mx-auto max-w-7xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-100 bg-primary-50 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-primary-700">
              <ShieldCheck size={15} />
              Your privacy matters
            </div>

            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl md:text-6xl">
              Privacy Policy<span className="text-primary-600">.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-500 sm:text-lg">
              We believe trust starts with transparency. Here&apos;s how
              Dev Center handles and protects your personal information.
            </p>

            <p className="mt-8 text-sm text-neutral-400">
              Effective date: November 30, 2026
            </p>
          </div>
        </section>

        {/* Privacy highlights */}
        <section className="border-b border-neutral-100 px-6 py-10">
          <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Lock,
                title: "Data protection",
                description: "We take reasonable steps to safeguard information.",
              },
              {
                icon: Database,
                title: "Limited collection",
                description: "We collect information relevant to our services.",
              },
              {
                icon: Globe,
                title: "Transparency",
                description: "We explain how information may be processed.",
              },
              {
                icon: UserCheck,
                title: "Your rights",
                description: "You can contact us about your personal information.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-neutral-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-neutral-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Policy content */}
        <section className="px-6 py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-20">

            {/* Table of contents */}
            <aside className="h-fit lg:sticky lg:top-28">
              <p className="mb-5 text-xs font-bold uppercase tracking-widest text-neutral-400">
                On this page
              </p>

              <nav className="flex flex-col gap-3">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="text-sm text-neutral-500 transition hover:text-primary-600"
                  >
                    {section.title}
                  </a>
                ))}
                <a
                  href="#contact"
                  className="text-sm text-neutral-500 transition hover:text-primary-600"
                >
                  Contact us
                </a>
              </nav>
            </aside>

            {/* Main content */}
            <article className="max-w-3xl">
              <div className="mb-12 rounded-2xl border border-primary-100 bg-primary-50/50 p-6 sm:p-8">
                <div className="flex gap-3">
                  <ShieldCheck
                    size={22}
                    className="mt-1 shrink-0 text-primary-600"
                  />
                  <div>
                    <h2 className="text-base font-bold text-neutral-900">
                      Our commitment to your privacy
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-neutral-600">
                      This policy explains what information we may collect,
                      why we use it, and the choices available to you when
                      interacting with Dev Center.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-12">
                {sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28"
                  >
                    <h2 className="text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
                      {section.title}
                    </h2>

                    <div className="mt-5 space-y-4 text-[15px] leading-8 text-neutral-600 [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-neutral-900 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
                      {section.content}
                    </div>
                  </section>
                ))}
              </div>

              {/* Contact */}
              <section
                id="contact"
                className="mt-16 scroll-mt-28 rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-7 sm:p-9"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <Mail size={22} />
                </div>

                <h2 className="mt-6 text-2xl font-bold tracking-tight text-neutral-950">
                  Questions about your privacy?
                </h2>

                <p className="mt-3 text-sm leading-7 text-neutral-500">
                  If you have questions, concerns, or requests relating
                  to this Privacy Policy or your personal information,
                  please get in touch with our team.
                </p>

                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-600"
                >
                  Contact Dev Center
                  <Mail size={16} />
                </Link>
              </section>

              <p className="mt-10 text-xs leading-6 text-neutral-400">
                This Privacy Policy is intended to provide general
                information about our privacy practices. It should be
                reviewed and adapted to reflect our actual operations
                and applicable legal requirements.
              </p>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}


import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  FileText,
  ShieldCheck,
  CreditCard,
  Code2,
  Handshake,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions | Dev Center",
  description:
    "Read Dev Center's terms and conditions covering website usage, software development services, project agreements, payments, intellectual property, and responsibilities.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    content: (
      <>
        <p>
          Welcome to Dev Center. These Terms and Conditions govern your
          access to and use of our website, services, and related
          communications.
        </p>
        <p>
          By accessing our website, submitting an inquiry, or engaging
          Dev Center for a service, you acknowledge that you have read and
          understood these terms, subject to any separate written agreement
          applicable to your project.
        </p>
        <p>
          If you do not agree with these terms, please do not use our
          website or services.
        </p>
      </>
    ),
  },
  {
    id: "about-devcenter",
    title: "2. About Dev Center",
    content: (
      <p>
        Dev Center is an India-based proprietorship providing software
        development and technology services to individuals, startups,
        and businesses in India and internationally. Our services may
        include website development, mobile application development,
        custom software, AI integrations, backend development, and
        related technical consulting.
      </p>
    ),
  },
  {
    id: "services",
    title: "3. Our Services",
    content: (
      <>
        <p>
          The scope of each project will be determined through discussions,
          proposals, quotations, or a separate written agreement.
        </p>
        <p>Depending on the agreed scope, services may include:</p>
        <ul>
          <li>Website and web application development.</li>
          <li>Mobile application development.</li>
          <li>Custom software and SaaS development.</li>
          <li>AI-powered features and API integrations.</li>
          <li>Backend systems, databases, and API development.</li>
          <li>Maintenance, improvements, and technical support.</li>
        </ul>
        <p>
          We reserve the right to decline work that is unlawful, unsafe,
          technically infeasible, or outside our service capabilities.
        </p>
      </>
    ),
  },
  {
    id: "project-agreements",
    title: "4. Project Scope and Agreements",
    content: (
      <>
        <p>
          Before starting a project, both parties should agree on the
          relevant scope, deliverables, estimated timeline, fees, and
          payment milestones.
        </p>
        <ul>
          <li>
            Project requirements should be documented and approved by
            the client.
          </li>
          <li>
            Features or services outside the agreed scope may require
            additional fees and time.
          </li>
          <li>
            Project timelines depend on timely feedback, approvals,
            content, credentials, and other client dependencies.
          </li>
          <li>
            Any significant changes to the scope should be agreed upon
            in writing.
          </li>
        </ul>
        <p>
          A signed proposal, statement of work, or separate service
          agreement may supplement or override these general terms for
          a particular project.
        </p>
      </>
    ),
  },
  {
    id: "client-responsibilities",
    title: "5. Client Responsibilities",
    content: (
      <>
        <p>Clients agree to:</p>
        <ul>
          <li>Provide accurate project requirements and information.</li>
          <li>Supply required content, branding assets, and materials.</li>
          <li>Provide timely feedback and approvals.</li>
          <li>
            Ensure they have the necessary rights to materials they
            provide to Dev Center.
          </li>
          <li>
            Maintain the security of accounts, credentials, and access
            they control.
          </li>
          <li>
            Use delivered software and services in compliance with
            applicable laws.
          </li>
        </ul>
        <p>
          Delays caused by missing information, approvals, or client
          dependencies may affect project delivery schedules.
        </p>
      </>
    ),
  },
  {
    id: "pricing-payments",
    title: "6. Pricing and Payments",
    content: (
      <>
        <p>
          Project pricing, payment schedules, and applicable taxes will
          be communicated in the relevant proposal, quotation, invoice,
          or service agreement.
        </p>
        <ul>
          <li>
            An advance payment or initial deposit may be required before
            work begins.
          </li>
          <li>
            Payments may be structured around agreed project milestones.
          </li>
          <li>
            The client is responsible for paying invoices by their
            stated due dates.
          </li>
          <li>
            Applicable taxes, bank charges, currency conversion costs,
            and international transfer fees may be payable as agreed
            or required by law.
          </li>
          <li>
            Work may be paused where an undisputed payment remains
            overdue, subject to the applicable agreement and law.
          </li>
        </ul>
        <p>
          No pricing or payment arrangement is final until confirmed
          through an approved quotation, invoice, or written agreement.
        </p>
      </>
    ),
  },
  {
    id: "revisions",
    title: "7. Revisions and Additional Work",
    content: (
      <>
        <p>
          Any included revisions, review rounds, and acceptance criteria
          will be specified in the project proposal or agreement.
        </p>
        <p>
          Requests that introduce new functionality, materially change
          approved requirements, or exceed the included revision scope
          may be treated as additional work and quoted separately.
        </p>
      </>
    ),
  },
  {
    id: "delivery-acceptance",
    title: "8. Project Delivery and Acceptance",
    content: (
      <>
        <p>
          Deliverables and delivery milestones will be defined in the
          applicable project agreement.
        </p>
        <p>
          The client is responsible for reviewing delivered work and
          reporting material discrepancies against the agreed requirements
          within any review period specified in the agreement.
        </p>
        <p>
          Deployment, source-code handover, production credentials, and
          other transfer arrangements will be handled according to the
          agreed payment and delivery terms.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "9. Intellectual Property Rights",
    content: (
      <>
        <p>
          Ownership and licensing of project deliverables will be
          governed by the applicable project agreement.
        </p>
        <ul>
          <li>
            Client-provided content, trademarks, and materials remain
            subject to the client&apos;s or relevant owner&apos;s rights.
          </li>
          <li>
            Third-party libraries, frameworks, APIs, fonts, and other
            licensed materials remain subject to their respective
            licences and terms.
          </li>
          <li>
            Dev Center&apos;s pre-existing tools, reusable components,
            development methods, and general know-how are not
            automatically transferred to the client.
          </li>
          <li>
            Ownership or assignment of custom deliverables will take
            effect as specified in the relevant agreement, including
            any applicable payment conditions.
          </li>
        </ul>
        <p>
          Neither party may use the other party&apos;s confidential or
          proprietary materials beyond the permissions granted under
          the applicable agreement.
        </p>
      </>
    ),
  },
  {
    id: "third-party-services",
    title: "10. Third-Party Services and Software",
    content: (
      <>
        <p>
          Our projects may use third-party services and technologies,
          including hosting providers, payment gateways, cloud platforms,
          APIs, open-source packages, and communication tools.
        </p>
        <p>
          These services may be governed by separate third-party terms,
          pricing, availability policies, and privacy practices. Dev Center
          does not control independent third-party services and cannot
          guarantee their uninterrupted availability or future operation.
        </p>
        <p>
          Unless otherwise agreed, third-party subscription charges,
          infrastructure expenses, and usage fees are the client&apos;s
          responsibility.
        </p>
      </>
    ),
  },
  {
    id: "maintenance-support",
    title: "11. Maintenance and Support",
    content: (
      <p>
        Ongoing maintenance, technical support, updates, and bug fixes
        are not automatically included in every development project.
        Their scope, duration, response expectations, and fees must be
        agreed separately. Any warranty or post-delivery correction
        period will be governed by the applicable project agreement.
      </p>
    ),
  },
  {
    id: "confidentiality",
    title: "12. Confidentiality",
    content: (
      <p>
        Both parties should take reasonable steps to protect non-public
        business, technical, financial, and project information received
        during their engagement. Confidential information should not
        be disclosed to unauthorized parties except where required by
        law or permitted by the applicable agreement.
      </p>
    ),
  },
  {
    id: "cancellations",
    title: "13. Cancellation and Termination",
    content: (
      <>
        <p>
          Either party may request termination of a project in accordance
          with the applicable project agreement.
        </p>
        <p>
          If a project is cancelled or terminated:
        </p>
        <ul>
          <li>
            The client may be responsible for fees for work completed
            and approved expenses incurred up to the effective
            termination date.
          </li>
          <li>
            Any refund or outstanding payment will be handled under
            the agreed cancellation and refund terms.
          </li>
          <li>
            Handover of completed work and project materials will
            follow the applicable agreement.
          </li>
        </ul>
        <p>
          Please refer to our{" "}
          <Link
            href="/refund-policy"
            className="font-medium text-primary-600 underline underline-offset-4"
          >
            Refund Policy
          </Link>{" "}
          for further information.
        </p>
      </>
    ),
  },
  {
    id: "warranties",
    title: "14. Warranties and Disclaimers",
    content: (
      <p>
        We aim to deliver services with reasonable professional care
        and in accordance with agreed project requirements. However,
        unless expressly stated in a written agreement, the website
        and general service information are provided on an
        &quot;as available&quot; basis. We do not guarantee that websites,
        applications, third-party integrations, or services will
        operate without interruption or error. Nothing in these
        terms excludes any warranty or consumer right that cannot
        lawfully be excluded.
      </p>
    ),
  },
  {
    id: "limitation-liability",
    title: "15. Limitation of Liability",
    content: (
      <p>
        To the extent permitted by applicable law, Dev Center will not
        be responsible for indirect, incidental, special, or
        consequential losses arising from the use of our website or
        services. Any liability directly arising from a particular
        project will be subject to the applicable agreement and
        mandatory legal requirements. Nothing in these terms limits
        liability where such limitation is prohibited by law.
      </p>
    ),
  },
  {
    id: "indemnification",
    title: "16. Indemnification",
    content: (
      <p>
        To the extent permitted by applicable law, clients are
        responsible for claims or losses arising from materials they
        provide, unlawful use of deliverables, or their breach of
        applicable agreements or third-party rights. Any indemnity
        obligations will be subject to the relevant project agreement
        and applicable law.
      </p>
    ),
  },
  {
    id: "website-usage",
    title: "17. Website Usage",
    content: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>Use our website for unlawful or fraudulent activities.</li>
          <li>Attempt unauthorized access to our systems or servers.</li>
          <li>Distribute malware or harmful code.</li>
          <li>Copy or misuse website content without permission.</li>
          <li>Interfere with the security or operation of our website.</li>
        </ul>
        <p>
          We reserve the right to restrict access to our website where
          necessary to protect its security and proper operation.
        </p>
      </>
    ),
  },
  {
    id: "international-clients",
    title: "18. International Clients",
    content: (
      <p>
        Dev Center may provide services to clients located outside India.
        International projects may involve different currencies,
        payment methods, tax requirements, time zones, data protection
        rules, and contractual requirements. These matters should be
        clarified in the applicable project agreement. Clients are
        responsible for complying with laws applicable to their own
        businesses and use of delivered services.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "19. Governing Law and Disputes",
    content: (
      <p>
        These general terms are intended to be governed by the laws
        of India, subject to mandatory laws that apply to a client
        or transaction. Any dispute resolution process, jurisdiction,
        or venue for a specific project should be set out in the
        applicable written agreement. Nothing in this section removes
        rights or protections that cannot lawfully be waived.
      </p>
    ),
  },
  {
    id: "changes",
    title: "20. Changes to These Terms",
    content: (
      <p>
        We may update these Terms and Conditions from time to time.
        Updated terms will be published on this page with a revised
        effective date. Changes to an existing project agreement
        will be handled according to that agreement and applicable law.
      </p>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-neutral-200 bg-[#FAFAFA] px-6 py-20 sm:py-28">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary-100/60 blur-[100px]" />

          <div className="relative mx-auto max-w-7xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-100 bg-primary-50 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-primary-700">
              <FileText size={15} />
              Legal information
            </div>

            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl md:text-6xl">
              Terms & Conditions<span className="text-primary-600">.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-500 sm:text-lg">
              Clear expectations create better partnerships.
              Please review the terms that govern your use of
              Dev Center&apos;s website and services.
            </p>

            <p className="mt-8 text-sm text-neutral-400">
              Effective date: November 30, 2026
            </p>
          </div>
        </section>

        {/* Highlights */}
        <section className="border-b border-neutral-100 px-6 py-10">
          <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Handshake,
                title: "Clear agreements",
                description: "Project scope and expectations are agreed upfront.",
              },
              {
                icon: CreditCard,
                title: "Transparent payments",
                description: "Pricing and payment milestones are documented.",
              },
              {
                icon: Code2,
                title: "Ownership clarity",
                description: "Deliverable ownership follows project agreements.",
              },
              {
                icon: ShieldCheck,
                title: "Fair practices",
                description: "We aim for responsible and transparent service.",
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

        {/* Terms content */}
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
                      Working together with clarity
                    </h2>

                    <p className="mt-2 text-sm leading-7 text-neutral-600">
                      These terms describe the general conditions for
                      using Dev Center&apos;s website and services. Individual
                      projects may have additional written agreements
                      that define their specific requirements.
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

                    <div className="mt-5 space-y-4 text-[15px] leading-8 text-neutral-600 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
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
                  Need clarification?
                </h2>

                <p className="mt-3 text-sm leading-7 text-neutral-500">
                  If you have questions about these Terms and Conditions
                  or our services, please contact our team.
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
                These terms are a general starting point and should be
                reviewed by a qualified legal professional before
                publication. Individual client agreements should
                address project-specific commercial and legal terms.
              </p>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

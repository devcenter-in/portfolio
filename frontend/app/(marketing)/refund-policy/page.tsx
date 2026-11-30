
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  RefreshCcw,
  CreditCard,
  CalendarClock,
  ShieldCheck,
  FileCheck,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Dev Center",
  description:
    "Understand Dev Center's refund, cancellation, advance payment, milestone payment, and project termination policies for software development services.",
  alternates: {
    canonical: "/refund-policy",
  },
};

const sections = [
  {
    id: "overview",
    title: "1. Overview",
    content: (
      <p>
        At Dev Center, we aim to provide transparent and reliable software
        development services. This Refund & Cancellation Policy explains
        how payments, refunds, and cancellations are handled when you
        engage us for a project or service.
        <br /><br />
        The specific payment and refund conditions for a project may
        also be defined in its approved quotation, invoice, proposal,
        or separate written agreement.
      </p>
    ),
  },
  {
    id: "advance-payments",
    title: "2. Advance Payments",
    content: (
      <>
        <p>
          Some projects require an advance payment or initial deposit
          before development work begins.
        </p>
        <ul>
          <li>
            The advance amount will be communicated in the project
            quotation or agreement.
          </li>
          <li>
            The advance may be allocated towards project planning,
            resource allocation, initial design, development, and
            other agreed work.
          </li>
          <li>
            If a project is cancelled, the refundable amount, if any,
            will be assessed based on work completed, expenses incurred,
            and applicable contractual and legal requirements.
          </li>
        </ul>
        <p>
          An advance payment is not automatically non-refundable.
          Refund eligibility will be determined according to the
          agreed project terms and applicable law.
        </p>
      </>
    ),
  },
  {
    id: "milestone-payments",
    title: "3. Milestone Payments",
    content: (
      <>
        <p>
          For projects divided into milestones, payments are generally
          linked to agreed development stages or deliverables.
        </p>
        <ul>
          <li>
            Each milestone and its payment amount should be documented
            before work begins.
          </li>
          <li>
            Payments made for completed and accepted work are generally
            not refundable, except where required by the agreement
            or applicable law.
          </li>
          <li>
            Payments for work that has not started may be eligible
            for a refund, subject to outstanding commitments and
            agreed expenses.
          </li>
          <li>
            Partially completed milestones will be assessed based
            on the work performed and relevant project terms.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cancellation-by-client",
    title: "4. Cancellation by the Client",
    content: (
      <>
        <p>
          A client may request cancellation of a project by sending
          a written cancellation request to Dev Center.
        </p>
        <p>When a cancellation request is received:</p>
        <ul>
          <li>
            We will review the current project status and work completed.
          </li>
          <li>
            Fees for completed work and approved expenses may remain payable.
          </li>
          <li>
            Any unused payment balance will be assessed for a refund
            according to the project agreement.
          </li>
          <li>
            Any agreed handover of completed work will follow the
            applicable payment and intellectual-property terms.
          </li>
        </ul>
        <p>
          We recommend discussing concerns with our team before
          cancelling a project so that reasonable alternatives
          can be considered.
        </p>
      </>
    ),
  },
  {
    id: "cancellation-by-devcenter",
    title: "5. Cancellation by Dev Center",
    content: (
      <>
        <p>
          In certain circumstances, Dev Center may need to decline,
          suspend, or terminate a project, including where:
        </p>
        <ul>
          <li>The project requirements are unlawful or prohibited.</li>
          <li>The client materially breaches the project agreement.</li>
          <li>Required client cooperation or information is not provided.</li>
          <li>
            Circumstances beyond our reasonable control prevent
            continued performance.
          </li>
        </ul>
        <p>
          Where Dev Center terminates a project, we will assess the
          payments received, completed work, and outstanding obligations.
          Any refund due will be handled in accordance with the project
          agreement and applicable law.
        </p>
      </>
    ),
  },
  {
    id: "refund-eligibility",
    title: "6. Refund Eligibility",
    content: (
      <>
        <p>
          Refund requests are considered individually, taking into
          account the project agreement, payment status, work completed,
          and applicable law.
        </p>
        <p>Examples of circumstances that may be considered include:</p>
        <ul>
          <li>Duplicate payments made for the same invoice.</li>
          <li>Payments made in error and not already applied to work.</li>
          <li>
            Payments for services that have not started, where no
            applicable commitment or expense prevents a refund.
          </li>
          <li>
            Situations where a refund is required under the applicable
            agreement or law.
          </li>
        </ul>
        <p>
          A refund is not guaranteed merely because a client changes
          their mind, changes business priorities, or no longer wishes
          to proceed with an agreed project.
        </p>
      </>
    ),
  },
  {
    id: "non-refundable",
    title: "7. Non-Refundable Charges and Expenses",
    content: (
      <>
        <p>
          Subject to applicable law and the relevant agreement,
          certain costs may not be refundable once incurred.
        </p>
        <ul>
          <li>Work already completed and delivered.</li>
          <li>Approved third-party purchases or subscriptions.</li>
          <li>Domain registration and renewal charges.</li>
          <li>Hosting, cloud infrastructure, and API usage charges.</li>
          <li>Third-party licences or services purchased for a project.</li>
          <li>
            Other approved project expenses that cannot reasonably
            be recovered.
          </li>
        </ul>
        <p>
          Any such charges should be disclosed or approved as part
          of the relevant project arrangement wherever reasonably
          possible.
        </p>
      </>
    ),
  },
  {
    id: "digital-services",
    title: "8. Custom Software and Digital Services",
    content: (
      <p>
        Custom software development involves time, expertise,
        design, engineering, and project-specific resources.
        Refund assessments therefore take into account the actual
        work performed, approved deliverables, and project milestones.
        A completed service cannot automatically be treated as
        refundable simply because the client later decides not to
        use the delivered software.
      </p>
    ),
  },
  {
    id: "refund-process",
    title: "9. How to Request a Refund",
    content: (
      <>
        <p>
          To request a refund, please contact Dev Center with the
          following information:
        </p>
        <ul>
          <li>Your full name and contact email address.</li>
          <li>Project name or invoice/reference number.</li>
          <li>Payment date and amount.</li>
          <li>Payment transaction reference, if available.</li>
          <li>Reason for requesting the refund.</li>
        </ul>
        <p>
          We may request additional information to verify the payment
          and assess your request.
        </p>
      </>
    ),
  },
  {
    id: "processing-time",
    title: "10. Refund Processing Time",
    content: (
      <p>
        Once a refund is approved, we will normally initiate the
        refund through the original payment method where practical.
        The time taken for the funds to appear in your account may
        depend on the payment provider, bank, card issuer, or
        international payment network. Any processing timeframe
        communicated by us will be an estimate rather than a
        guarantee of when your bank will credit the funds.
      </p>
    ),
  },
  {
    id: "international-payments",
    title: "11. International Payments",
    content: (
      <p>
        For international clients, refunds may be affected by
        currency conversion, payment-provider fees, bank charges,
        and international transfer procedures. Any exchange-rate
        differences or non-recoverable transaction charges will
        be handled according to the payment provider&apos;s rules,
        applicable law, and the relevant project agreement.
      </p>
    ),
  },
  {
    id: "disputes",
    title: "12. Payment Disputes",
    content: (
      <p>
        If you believe a payment was processed incorrectly or
        disagree with a refund assessment, please contact us
        with the relevant invoice and transaction details.
        We will review the matter and try to resolve it through
        direct communication. Nothing in this policy limits
        any dispute-resolution or consumer rights available
        under applicable law.
      </p>
    ),
  },
  {
    id: "policy-changes",
    title: "13. Changes to This Policy",
    content: (
      <p>
        Dev Center may update this Refund & Cancellation Policy
        from time to time to reflect changes in our services,
        payment practices, or legal requirements. The latest
        version will be published on this page with its
        updated effective date.
      </p>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-neutral-200 bg-[#FAFAFA] px-6 py-20 sm:py-28">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary-100/60 blur-[100px]" />

          <div className="relative mx-auto max-w-7xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-100 bg-primary-50 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-primary-700">
              <RefreshCcw size={15} />
              Payments & cancellations
            </div>

            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl md:text-6xl">
              Refund Policy<span className="text-primary-600">.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-500 sm:text-lg">
              We believe in transparent payment practices and
              fair project agreements. Here&apos;s how cancellations
              and refunds are handled at Dev Center.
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
                icon: CreditCard,
                title: "Payment clarity",
                description: "Payment terms are shared before work begins.",
              },
              {
                icon: FileCheck,
                title: "Fair assessment",
                description: "Refunds consider actual work and expenses.",
              },
              {
                icon: CalendarClock,
                title: "Clear process",
                description: "We review refund requests individually.",
              },
              {
                icon: ShieldCheck,
                title: "Transparency",
                description: "We aim for fair and responsible practices.",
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
                      Fair and transparent project handling
                    </h2>

                    <p className="mt-2 text-sm leading-7 text-neutral-600">
                      Every project is different. Refund decisions
                      take into account the agreed scope, work completed,
                      approved expenses, and applicable legal obligations.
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
                  Need help with a payment?
                </h2>

                <p className="mt-3 text-sm leading-7 text-neutral-500">
                  Contact our team with your project or payment
                  details. We&apos;ll review your request and get back
                  to you.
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
                This policy is a general starting point and should
                be reviewed by a qualified legal professional before
                publication. Specific project agreements and mandatory
                consumer protections may apply.
              </p>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

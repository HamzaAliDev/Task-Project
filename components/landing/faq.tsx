"use client";

import { useId, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { Reveal, Eyebrow } from "@/components/ui/primitives";

const FAQS = [
  {
    q: "Is there a free plan or trial?",
    a: "Yes. Hobby is free forever and includes everything you need to ship a weekend project. Studio starts with a 14-day trial, and no credit card is required to begin.",
  },
  {
    q: "How does Studio billing work?",
    a: "Studio is $24 per seat per month. Add or remove seats at any time and changes are prorated, so you only pay for what you actually use.",
  },
  {
    q: "Can I switch plans or cancel whenever I want?",
    a: "Absolutely. Upgrade, downgrade, or cancel from your billing settings at any moment. There are no contracts on Hobby or Studio and no cancellation fees.",
  },
  {
    q: "How is my data secured?",
    a: "Aurora is SOC 2 Type II compliant. Data is encrypted in transit and at rest, access is protected with SSO and audit logs, and Enterprise teams can use customer-managed encryption keys with residency in 14 regions.",
  },
  {
    q: "How fast is it for users around the world?",
    a: "Your code runs across 340 edge locations, so p95 response times stay under 40ms on every populated continent. There are no cold starts to plan around.",
  },
  {
    q: "Does it work with the tools my team already uses?",
    a: "Yes. Connect payments, chat, and CI through webhooks and automations, or go deeper with the TypeScript SDK and CLI. If something emits an event, Aurora can react to it.",
  },
  {
    q: "What kind of support do I get?",
    a: "Hobby includes community support. Studio adds priority support with replies in minutes, and Enterprise comes with a dedicated technical account manager and a 99.99% SLA.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section
      id="faq"
      className="relative px-6 lg:px-10 py-28 lg:py-32 bg-[oklch(0.04_0.004_240)] aurora-glow"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left rail */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 self-start">
            <Reveal>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="mt-5 text-4xl lg:text-5xl font-medium tracking-tight leading-[1.05]">
                Questions,
                <br />
                answered.
              </h2>
              <p className="mt-5 text-white/60 text-base leading-relaxed max-w-md">
                Everything you need to know before you ship with Aurora. Can&apos;t
                find your answer? We reply in minutes.
              </p>
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-8 max-w-sm rounded-2xl border border-white/[0.06] bg-[oklch(0.1_0.005_240)] p-5">
                <p className="text-sm font-medium tracking-tight">
                  Still have questions?
                </p>
                <p className="mt-1 text-sm text-white/50">
                  Talk to a real person on our team.
                </p>
                <a
                  href="#cta"
                  className="mt-4 inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-white/[0.06] border border-white/10 text-white text-sm font-medium hover:bg-white/[0.1] hover:-translate-y-px active:scale-[0.98] transition-all"
                >
                  Talk to our team <ArrowUpRight size={14} />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right rail */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {FAQS.map((item, i) => {
              const isOpen = openIndex === i;
              const triggerId = `${baseId}-trigger-${i}`;
              const panelId = `${baseId}-panel-${i}`;

              return (
                <Reveal key={item.q} delay={i * 60}>
                  <div
                    className={`rounded-2xl transition-colors duration-300 ${
                      isOpen
                        ? "aurora-tab-active-bg"
                        : "border border-white/[0.06] bg-[oklch(0.1_0.005_240)] aurora-card-accent"
                    }`}
                  >
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : i)}
                        className="group flex w-full cursor-pointer items-center gap-4 rounded-2xl px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]/50"
                      >
                        <span
                          className={`hidden sm:block w-6 flex-shrink-0 text-[11px] tabular-nums transition-colors duration-200 ${
                            isOpen ? "text-[#a78bfa]" : "text-white/20"
                          }`}
                        >
                          0{i + 1}
                        </span>
                        <span
                          className={`flex-1 text-base lg:text-lg font-medium tracking-tight transition-colors duration-200 ${
                            isOpen
                              ? "text-white"
                              : "text-white/75 group-hover:text-white"
                          }`}
                        >
                          {item.q}
                        </span>
                        <span
                          className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${
                            isOpen
                              ? "bg-[rgba(124,58,237,0.15)] text-white border-[rgba(124,58,237,0.3)]"
                              : "bg-white/[0.04] border-white/10 text-white/40 group-hover:text-white/70"
                          }`}
                        >
                          <Plus
                            size={15}
                            className={`transition-transform duration-300 motion-reduce:transition-none ${
                              isOpen ? "rotate-45" : ""
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 sm:pl-16 max-w-2xl text-sm text-white/55 leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
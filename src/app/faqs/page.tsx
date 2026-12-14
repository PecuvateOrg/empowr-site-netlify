import type { Metadata } from "next";
import FaqsAccordion, { FAQ_SECTIONS, faqText } from "./FaqsAccordion";

export const metadata: Metadata = {
  title: "FAQs | Empowr CIC",
  description:
    "Answers to common questions about Empowr CIC, our programmes, and how we work.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_SECTIONS.flatMap((section) =>
    section.items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faqText(faq.answer) },
    })),
  ),
};

export default function FaqsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Page Header */}
      <section className="bg-blue text-white">
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-20 lg:py-28">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight max-w-2xl mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-blue-light max-w-2xl leading-relaxed">
            Answers to common questions about Empowr CIC, our programmes, and
            how we work.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-cream py-12 md:py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <FaqsAccordion />
        </div>
      </section>
    </>
  );
}
